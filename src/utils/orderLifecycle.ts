import {
  CampaignType,
  CustomerCancelledOrderSummary,
  CustomerUser,
  Order,
  PromotionItem,
  StoreCode,
  UserVoucher
} from '../types';
import {
  getFlashSaleState,
  isDoubleDayToday,
  isSpecialCalendarVoucherActive,
  VoucherVisibilityConfig
} from './voucherVisibility';
import { CURRENT_STORE_CODE } from '../services/neonService';

export const CUSTOMER_CANCEL_MINUTES: Record<StoreCode, number> = {
  florielle: 30,
  anvat: 10
};

export const DAY_MS = 24 * 60 * 60 * 1000;
export const SEVEN_DAYS_MS = 7 * DAY_MS;
export const THIRTY_DAYS_MS = 30 * DAY_MS;
export const SIXTY_DAYS_MS = 60 * DAY_MS;
export const MAX_CANCELLED_HISTORY_ITEMS = 50;

export const CUSTOMER_CANCELLED_HISTORY_KEY =
  CURRENT_STORE_CODE === 'anvat'
    ? 'vv_anvat_customer_cancelled_history'
    : 'vvf_customer_cancelled_history';

export function parseOrderCreatedAtMs(order: Pick<Order, 'createdAt' | 'createdAtMs'>): number {
  if (typeof order.createdAtMs === 'number' && Number.isFinite(order.createdAtMs) && order.createdAtMs > 0) {
    return order.createdAtMs;
  }
  const raw = String(order.createdAt || '').trim();
  if (!raw) return Date.now();
  if (/^\d{4}-\d{2}-\d{2}T/.test(raw)) {
    const t = Date.parse(raw);
    if (!Number.isNaN(t)) return t;
  }
  // Match DD/MM/YYYY HH:mm(:ss) or YYYY-MM-DD HH:mm(:ss) or HH:mm DD/MM/YYYY
  const dmyMatch = raw.match(/(\d{1,2})[/-](\d{1,2})[/-](\d{4})(?:.*?(\d{1,2}):(\d{2})(?::(\d{2}))?)?/);
  if (dmyMatch) {
    const first = parseInt(dmyMatch[1], 10);
    const second = parseInt(dmyMatch[2], 10);
    const year = parseInt(dmyMatch[3], 10);
    const hh = dmyMatch[4] ? parseInt(dmyMatch[4], 10) : 0;
    const mm = dmyMatch[5] ? parseInt(dmyMatch[5], 10) : 0;
    const ss = dmyMatch[6] ? parseInt(dmyMatch[6], 10) : 0;
    if (year > 1900) {
      const dt = new Date(year, second - 1, first, hh, mm, ss, 0);
      if (!Number.isNaN(dt.getTime())) return dt.getTime();
    }
  }
  const t = Date.parse(raw);
  return Number.isNaN(t) ? Date.now() : t;
}

export function formatCountdownClock(msLeft: number): string {
  const totalSec = Math.max(0, Math.floor(msLeft / 1000));
  const hrs = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function formatRemainingDurationVi(msLeft: number): string {
  const safe = Math.max(0, Math.floor(msLeft / 1000));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  if (hrs > 0) return `${hrs} giờ ${mins} phút`;
  return `${Math.max(1, mins)} phút`;
}

export interface SelfCancelPolicyState {
  canCancel: boolean;
  isDraft: boolean;
  remainingCancelMs: number;
  deadlineMinutes: number;
  reasonBlocked?: string;
}

export function getSelfCancelPolicyState(
  order: Order,
  storeCode: StoreCode = CURRENT_STORE_CODE,
  nowMs: number = Date.now()
): SelfCancelPolicyState {
  const deadlineMinutes = CUSTOMER_CANCEL_MINUTES[storeCode] || 30;
  const isDraft = Boolean(order.isUnpaidFullDraft) || order.status === 'DRAFT';

  if (order.status === 'CANCELLED') {
    return { canCancel: false, isDraft, remainingCancelMs: 0, deadlineMinutes, reasonBlocked: 'Đơn hàng đã được hủy.' };
  }
  if (order.status === 'COMPLETED' || order.status === 'SHIPPING' || order.status === 'ARRANGING') {
    return {
      canCancel: false,
      isDraft: false,
      remainingCancelMs: 0,
      deadlineMinutes,
      reasonBlocked:
        storeCode === 'florielle'
          ? 'Đơn đã qua bước cắm hoa/giao hàng, không thể tự hủy trực tiếp. Vui lòng liên hệ Hotline theo chính sách của tiệm.'
          : 'Món ăn đang được chế biến hoặc đang giao, không thể tự hủy trực tiếp. Vui lòng liên hệ Hotline của quán.'
    };
  }

  const hasSubmittedPayment =
    Boolean(order.isDepositPaid) ||
    order.depositStatus === 'APPROVED' ||
    Boolean(order.paymentBillImage) ||
    Boolean(order.billImageDataUrl);

  if (hasSubmittedPayment) {
    return {
      canCancel: false,
      isDraft: false,
      remainingCancelMs: 0,
      deadlineMinutes,
      reasonBlocked: 'Đơn đã gửi biên lai hoặc đã xác nhận cọc/thanh toán. Vui lòng liên hệ Hotline để được hỗ trợ hoàn cọc theo quy định.'
    };
  }

  const createdMs = parseOrderCreatedAtMs(order);
  if (isDraft) {
    const expiresAt = Number(order.draftExpiresAtMs) || createdMs + DAY_MS;
    const left = Math.max(0, expiresAt - nowMs);
    return {
      canCancel: left > 0,
      isDraft: true,
      remainingCancelMs: left,
      deadlineMinutes: 24 * 60,
      reasonBlocked: left <= 0 ? 'Đơn nháp đã hết thời hạn giữ chỗ thanh toán.' : undefined
    };
  }

  const deadlineMs = createdMs + deadlineMinutes * 60 * 1000;
  const remainingCancelMs = Math.max(0, deadlineMs - nowMs);
  if (remainingCancelMs > 0) {
    return { canCancel: true, isDraft: false, remainingCancelMs, deadlineMinutes };
  }

  return {
    canCancel: false,
    isDraft: false,
    remainingCancelMs: 0,
    deadlineMinutes,
    reasonBlocked: `Đã quá ${deadlineMinutes} phút cho phép tự hủy kể từ lúc đặt. Vui lòng liên hệ Hotline của quán để được hỗ trợ theo chính sách mua hàng.`
  };
}

function parseExplicitValidUntilEndMs(validUntil?: string): number | null {
  const raw = String(validUntil || '').trim();
  if (!raw) return null;
  const ymd = raw.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (ymd) {
    return new Date(parseInt(ymd[1], 10), parseInt(ymd[2], 10) - 1, parseInt(ymd[3], 10), 23, 59, 59, 999).getTime();
  }
  const dmy = raw.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (dmy) {
    return new Date(parseInt(dmy[3], 10), parseInt(dmy[2], 10) - 1, parseInt(dmy[1], 10), 23, 59, 59, 999).getTime();
  }
  return null;
}

export function isVoucherCurrentlyActive(
  item: {
    code: string;
    isActive?: boolean;
    validUntil?: string;
    campaignType?: CampaignType;
    hourlyDealStart?: string;
    hourlyDealEnd?: string;
  },
  config: VoucherVisibilityConfig = {},
  nowMs: number = Date.now()
): boolean {
  if (item.isActive === false) return false;
  const now = new Date(nowMs);
  const day = now.getDate();

  const explicitEndMs = parseExplicitValidUntilEndMs(item.validUntil);
  if (explicitEndMs !== null && nowMs > explicitEndMs) {
    return false;
  }

  if (item.campaignType === 'DOUBLE_DAY' && !isDoubleDayToday(config.isDoubleDaySimulated)) {
    return false;
  }

  if (item.campaignType === 'FLASH_DEAL' || item.code.toUpperCase().includes('FLASH')) {
    if (!config.isFlashSaleSimulated && !getFlashSaleState(false).isLive) {
      return false;
    }
  }

  if (item.code === 'VVF-MUNG1' || item.code === 'VVF-RAM15' || item.code === 'VVF-PAYDAY') {
    if (!isSpecialCalendarVoucherActive(item.code, config.isHolidaySimulated)) {
      return false;
    }
  }

  if (item.campaignType === 'MONTHLY' && String(item.validUntil || '').includes('10 Hàng Tháng')) {
    if (!config.isHolidaySimulated && day > 10) return false;
  }

  if (item.hourlyDealStart && item.hourlyDealEnd) {
    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    const [sH, sM] = item.hourlyDealStart.split(':').map(Number);
    const [eH, eM] = item.hourlyDealEnd.split(':').map(Number);
    const startMin = (sH || 0) * 60 + (sM || 0);
    const endMin = (eH || 0) * 60 + (eM || 0);
    if (currentMinutes < startMin || currentMinutes > endMin) {
      return false;
    }
  }

  return true;
}

export function getSpecialCampaignEndMs(
  promo: PromotionItem | UserVoucher,
  createdAtMs: number,
  config: VoucherVisibilityConfig = {}
): { endMs: number | null; reasonLabel?: string } {
  const now = new Date(createdAtMs);
  const endOfDayMs = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999).getTime();

  if (promo.campaignType === 'FLASH_DEAL' || promo.code.toUpperCase().includes('FLASH')) {
    const flashTarget = getFlashSaleState(config.isFlashSaleSimulated).targetDate.getTime();
    return {
      endMs: Math.min(endOfDayMs, flashTarget),
      reasonLabel: 'Kết thúc theo khung Giờ Vàng Flash Sale'
    };
  }

  if ('hourlyDealEnd' in promo && promo.hourlyDealEnd) {
    const [eH, eM] = promo.hourlyDealEnd.split(':').map(Number);
    const endSlot = new Date(now.getFullYear(), now.getMonth(), now.getDate(), eH || 23, eM || 59, 59, 999).getTime();
    return {
      endMs: Math.min(endOfDayMs, endSlot),
      reasonLabel: `Kết thúc lúc ${promo.hourlyDealEnd} hôm nay`
    };
  }

  if (
    promo.campaignType === 'DOUBLE_DAY' ||
    promo.campaignType === 'HOLIDAY' ||
    promo.campaignType === 'WEEKLY' ||
    promo.campaignType === 'MONTHLY'
  ) {
    if (promo.campaignType === 'WEEKLY') {
      const daysUntilSun = (7 - now.getDay()) % 7;
      const sunEnd = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate() + daysUntilSun,
        23,
        59,
        59,
        999
      ).getTime();
      return { endMs: sunEnd, reasonLabel: 'Hết hạn cuối ngày Chủ Nhật (23:59)' };
    }
    if (promo.campaignType === 'MONTHLY' && String(promo.validUntil || '').includes('10 Hàng Tháng')) {
      const end10 = new Date(now.getFullYear(), now.getMonth(), 10, 23, 59, 59, 999).getTime();
      return { endMs: Math.max(createdAtMs, end10), reasonLabel: 'Hết hạn 23:59 ngày 10' };
    }
    return { endMs: endOfDayMs, reasonLabel: 'Hết hạn sau 23:59 hôm nay (Mã ngày đặc biệt)' };
  }

  const explicitEndMs = parseExplicitValidUntilEndMs(promo.validUntil);
  if (explicitEndMs !== null && explicitEndMs < createdAtMs + DAY_MS) {
    return { endMs: explicitEndMs, reasonLabel: `Hết hạn lúc 23:59 ngày ${promo.validUntil}` };
  }

  return { endMs: null };
}

export function computeDraftExpiryForOrder(params: {
  createdAtMs: number;
  appliedPromos: Array<PromotionItem | UserVoucher>;
  hasFlashDealItem?: boolean;
  config?: VoucherVisibilityConfig;
}): {
  expiresAtMs: number;
  expiryLabel: string;
  isCampaignBound: boolean;
  expiredReason: string;
} {
  const { createdAtMs, appliedPromos, hasFlashDealItem, config } = params;
  const default24h = createdAtMs + DAY_MS;
  let earliestEndMs = default24h;
  let matchedLabel: string | undefined;

  if (hasFlashDealItem) {
    const now = new Date(createdAtMs);
    const endOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999).getTime();
    if (endOfDay < earliestEndMs) {
      earliestEndMs = endOfDay;
      matchedLabel = 'Hết hạn sau 23:59 hôm nay (Đơn sản phẩm Sale)';
    }
  }

  for (const promo of appliedPromos) {
    const info = getSpecialCampaignEndMs(promo, createdAtMs, config);
    if (info.endMs !== null && info.endMs < earliestEndMs) {
      earliestEndMs = Math.max(createdAtMs + 60 * 1000, info.endMs);
      matchedLabel = info.reasonLabel || 'Hết hạn theo điều kiện mã đặc biệt';
    }
  }

  const isCampaignBound = earliestEndMs < default24h;
  return {
    expiresAtMs: earliestEndMs,
    expiryLabel: matchedLabel || 'Giữ đơn tối đa 24 giờ kể từ lúc đặt',
    isCampaignBound,
    expiredReason: isCampaignBound
      ? `Quá hạn thanh toán (${matchedLabel || 'đã hết giờ ưu đãi/cuối ngày 23:59'})`
      : 'Quá hạn 24 giờ chưa hoàn tất thanh toán 100%'
  };
}

export function compactOrderForCustomerHistory(
  order: Order,
  cancelledBy: Order['cancelledBy'] = order.cancelledBy || 'CUSTOMER',
  cancellationReason?: string
): CustomerCancelledOrderSummary {
  return {
    id: order.id,
    createdAt: order.createdAt,
    createdAtMs: parseOrderCreatedAtMs(order),
    cancelledAtMs: order.cancelledAtMs || Date.now(),
    cancelledBy,
    cancellationReason: cancellationReason || order.cancellationReason,
    totalAmount: order.totalAmount,
    items: (order.items || []).map((it) => ({
      productId: it.productId,
      productName: it.productName,
      price: it.price,
      quantity: it.quantity,
      ribbonColor: it.ribbonColor,
      cardMessage: it.cardMessage
    })),
    cardMessage: order.cardMessage
  };
}

export function pruneCustomerCancelledHistory(
  items: CustomerCancelledOrderSummary[],
  nowMs: number = Date.now()
): CustomerCancelledOrderSummary[] {
  const seen = new Set<string>();
  const valid: CustomerCancelledOrderSummary[] = [];
  for (const item of items) {
    if (!item?.id || seen.has(item.id)) continue;
    const age = nowMs - (item.cancelledAtMs || item.createdAtMs || nowMs);
    if (age <= SIXTY_DAYS_MS) {
      seen.add(item.id);
      valid.push(item);
    }
  }
  valid.sort((a, b) => (b.cancelledAtMs || 0) - (a.cancelledAtMs || 0));
  return valid.slice(0, MAX_CANCELLED_HISTORY_ITEMS);
}

export function readCustomerCancelledHistory(): CustomerCancelledOrderSummary[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(CUSTOMER_CANCELLED_HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return pruneCustomerCancelledHistory(parsed);
  } catch {
    return [];
  }
}

export function saveCustomerCancelledHistory(items: CustomerCancelledOrderSummary[]): CustomerCancelledOrderSummary[] {
  const pruned = pruneCustomerCancelledHistory(items);
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(CUSTOMER_CANCELLED_HISTORY_KEY, JSON.stringify(pruned));
    } catch {
      // Safe fallback
    }
  }
  return pruned;
}

export function normalizePhoneKey(phone?: string): string {
  if (!phone) return '';
  let digits = String(phone).trim().replace(/[^\d+]/g, '');
  if (digits.startsWith('+84')) digits = '0' + digits.slice(3);
  else if (digits.startsWith('84') && digits.length >= 10) digits = '0' + digits.slice(2);
  return digits.toLowerCase();
}

export function isOrderOwnedByCustomer(order: Order, customer: CustomerUser | null): boolean {
  if (!customer) return false;
  if (order.customerId && order.customerId === customer.id) return true;
  const custPhone = normalizePhoneKey(customer.phone);
  const custEmail = (customer.email || '').trim().toLowerCase();
  const sPhone = normalizePhoneKey(order.senderPhone);
  const rPhone = normalizePhoneKey(order.recipientPhone);
  return (
    Boolean(custPhone && (sPhone === custPhone || rPhone === custPhone)) ||
    Boolean(custEmail && ((order.customerEmail || '').toLowerCase() === custEmail || (order.senderPhone || '').toLowerCase() === custEmail))
  );
}

export function getCustomerLockedVoucherCodes(
  orders: Order[],
  customer: CustomerUser | null
): Map<string, string> {
  const locked = new Map<string, string>();
  if (!customer) return locked;

  for (const order of orders) {
    if (order.status === 'CANCELLED') continue;
    if (!isOrderOwnedByCustomer(order, customer)) continue;

    // Incomplete orders lock any applied voucher; COMPLETED orders also mark public vouchers consumed
    const codes = [order.flowerVoucherCode, order.shippingVoucherCode, order.voucherCode].filter(Boolean) as string[];
    for (const c of codes) {
      const upper = c.trim().toUpperCase();
      if (upper && !locked.has(upper)) {
        locked.set(upper, order.id);
      }
    }
  }
  return locked;
}
