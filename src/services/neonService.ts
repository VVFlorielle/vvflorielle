import { Order, FlowerProduct, StoreCode, AdminAlertItem } from '../types';
import { resolveAppAssetUrl } from '../utils/basePath';

export const NEON_API_BASE =
  ((import.meta as any).env?.VITE_NEON_API_BASE as string | undefined) ||
  'https://tiemnhovv-hoa-api.onrender.com/api';
export const CURRENT_STORE_CODE: StoreCode = 'florielle';

const SNACK_CATEGORY_IDS = new Set([
  'my-cay',
  'my-tron',
  'lau-mini',
  'an-vat-chien',
  'tra-tra-sua',
  'combo-nhom'
]);
const SNACK_ID_PREFIX_REGEX = /^(mc|mt|lm|av|du|cb|snack)-/i;
const SNACK_ORDER_PREFIX_REGEX = /^(BM|AV)-?/i;

function normalizeExplicitStore(raw: unknown): StoreCode | null {
  if (raw === 'anvat' || raw === 'florielle') return raw;
  return null;
}

/**
 * Determine which storefront owns a raw product payload (defaults legacy rows to florielle).
 */
export function classifyProductStore(item: any): StoreCode {
  if (!item || typeof item !== 'object') return 'florielle';
  const explicit =
    normalizeExplicitStore(item.storeCode) ||
    normalizeExplicitStore(item.storeId) ||
    normalizeExplicitStore(item.components?.storeCode);
  if (explicit) return explicit;

  const id = String(item.id || '').trim();
  const cat = String(item.categoryId || item.category || '').trim();
  if (SNACK_ID_PREFIX_REGEX.test(id) || SNACK_CATEGORY_IDS.has(cat)) {
    return 'anvat';
  }
  return 'florielle';
}

/**
 * Determine which storefront owns a raw order payload (defaults legacy rows to florielle).
 */
export function classifyOrderStore(item: any): StoreCode {
  if (!item || typeof item !== 'object') return 'florielle';
  const explicit =
    normalizeExplicitStore(item.storeCode) ||
    normalizeExplicitStore(item.storeId) ||
    normalizeExplicitStore(item.card?.storeCode) ||
    normalizeExplicitStore(item.customer?.storeCode);
  if (explicit) return explicit;

  const id = String(item.id || '').trim();
  if (SNACK_ORDER_PREFIX_REGEX.test(id)) return 'anvat';

  if (Array.isArray(item.items) && item.items.length > 0) {
    const allSnackItems = item.items.every((it: any) =>
      SNACK_ID_PREFIX_REGEX.test(String(it?.productId || '').trim())
    );
    if (allSnackItems) return 'anvat';
  }

  const singleProdId = String(item.productId || '').trim();
  if (SNACK_ID_PREFIX_REGEX.test(singleProdId)) return 'anvat';

  const note = String(item.note || '');
  if (note.includes('[ANVAT]') || note.includes('khẩu vị riêng')) return 'anvat';

  return 'florielle';
}

export function isProductForCurrentStore(item: any): boolean {
  return classifyProductStore(item) === CURRENT_STORE_CODE;
}

export function isOrderForCurrentStore(item: any): boolean {
  return classifyOrderStore(item) === CURRENT_STORE_CODE;
}

/**
 * Kiểm tra xem hiện tại có nằm trong Khung Giờ Mở Cửa của Tiệm Hoa hay không
 * (Theo giờ Hà Nội / Việt Nam UTC+7):
 * - Giờ mở cửa hoạt động: 07:00 - 22:30 hàng ngày.
 * - Giờ đóng cửa ban đêm: 22:30 - 07:00 sáng hôm sau.
 */
export function isStoreOperatingHours(): boolean {
  try {
    const now = new Date();
    const vnTimeStr = now.toLocaleTimeString('en-US', { timeZone: 'Asia/Ho_Chi_Minh', hour12: false });
    const [h, m] = vnTimeStr.split(':').map((v) => parseInt(v, 10));
    const currentMinutes = h * 60 + (m || 0);

    const openMinutes = 7 * 60;          // 07:00 sáng
    const closeMinutes = 22 * 60 + 30;   // 22:30 tối

    return currentMinutes >= openMinutes && currentMinutes <= closeMinutes;
  } catch {
    const h = new Date().getHours();
    return h >= 7 && h <= 22;
  }
}

/**
 * Smart Auto-Wakeup Engine for Render
 * NGUYÊN TẮC VẬN HÀNH THÔNG MINH:
 * - BẤT KỲ KHI NÀO CÓ KHÁCH VÀO WEB (Dù ban ngày hay nửa đêm):
 *   Ngay giây đầu tiên khách mở trang, hệ thống lập tức gửi tín hiệu ngầm đánh thức máy chủ Render
 *   thức dậy ngay từ đầu.
 * - Trong suốt thời gian khách ngắm hoa, chọn mẫu, ghi thiệp (1 - 2 phút), máy chủ đã hoàn toàn thức dậy
 *   và sẵn sàng tiếp nhận đơn mượt mà mà khách không hề phải chờ đợi.
 * - KHI KHÔNG CÓ AI TRUY CẬP (như ban đêm không có khách):
 *   Hệ thống không spam ping vô ích, máy chủ Render sẽ tự động ngủ để bảo tồn 100% tài nguyên miễn phí.
 */
let lastWakeupPing = 0;
export function triggerSmartWakeup(action = 'page_visit'): void {
  const now = Date.now();
  // Giới hạn tần suất ping tối thiểu cách nhau 20 giây để tối ưu tài nguyên mạng
  if (now - lastWakeupPing < 20000) return;
  lastWakeupPing = now;

  console.log(`[Smart Wakeup (${action})] Có lượt truy cập web -> Kích hoạt đánh thức Render dậy ngay từ đầu!`);

  try {
    fetch(`${NEON_API_BASE}/health`, { method: 'GET', keepalive: true })
      .then((res) => {
        if (res.ok) {
          console.log(`[Smart Wakeup] Máy chủ Render đã thức và sẵn sàng 100%!`);
        }
      })
      .catch(() => {
        // Tín hiệu ngầm không gây ảnh hưởng tới UI
      });
  } catch {
    // Tránh ngoại lệ môi trường mạng
  }
}

/**
 * Health check for Neon PostgreSQL backend on Render
 */
export async function checkNeonHealth(): Promise<boolean> {
  try {
    const res = await fetch(`${NEON_API_BASE}/health`, { method: 'GET' });
    if (!res.ok) return false;
    const data = await res.json();
    return data.status === 'online' && Boolean(data.database?.includes('Neon'));
  } catch (err) {
    console.warn('[Neon API] Health check failed, falling back to local storage:', err);
    return false;
  }
}

/**
 * Push a newly placed order to Neon PostgreSQL via Render API
 */
export async function pushOrderToNeon(order: Order): Promise<{ success: boolean; error?: string }> {
  try {
    const payload = {
      ...order,
      storeCode: CURRENT_STORE_CODE,
      storeId: CURRENT_STORE_CODE,
      // Ensure compatibility with backend schema
      customer: {
        name: order.senderName,
        phone: order.senderPhone,
        storeCode: CURRENT_STORE_CODE
      },
      card: {
        message: order.cardMessage,
        storeCode: CURRENT_STORE_CODE
      },
      delivery: {
        receiverName: order.recipientName,
        receiverPhone: order.recipientPhone,
        address: order.recipientAddress,
        timeSlot: order.deliveryTimeSlot || `${order.deliveryDate} ${order.deliveryTimeSlot}`
      },
      totalPrice: order.totalAmount
    };

    const res = await fetch(`${NEON_API_BASE}/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    if (res.ok) {
      const data = await res.json();
      console.log('[Neon API] Order pushed successfully to Neon PostgreSQL:', data.orderId || order.id);
      return { success: true };
    } else {
      const errorText = await res.text();
      console.warn('[Neon API] Push order returned non-OK status:', res.status, errorText);
      return { success: false, error: errorText };
    }
  } catch (err: any) {
    console.warn('[Neon API] Failed to push order to Neon PostgreSQL (will persist locally):', err.message);
    return { success: false, error: err.message };
  }
}

/**
 * Fetch all orders from Neon PostgreSQL via Render API
 */
export async function fetchNeonOrders(): Promise<Order[]> {
  try {
    const res = await fetch(`${NEON_API_BASE}/orders`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json'
      }
    });

    if (!res.ok) {
      console.warn('[Neon API] fetchNeonOrders returned status:', res.status);
      return [];
    }

    const rawList = await res.json();
    if (!Array.isArray(rawList)) return [];

    // Filter orders strictly for V&V Florielle (tách biệt doanh thu với Quán Ăn Vặt VV)
    return rawList
      .filter((item: any) => isOrderForCurrentStore(item))
      .map((item: any): Order => {
      // Extract from item or nested delivery/customer
      const senderName = item.senderName || item.customer?.name || 'Khách đặt hoa';
      const senderPhone = item.senderPhone || item.customer?.phone || '0900000000';
      const recipientName = item.recipientName || item.delivery?.receiverName || senderName;
      const recipientPhone = item.recipientPhone || item.delivery?.receiverPhone || senderPhone;
      const recipientAddress = item.recipientAddress || item.delivery?.address || '105 Doãn Kế Thiện, Mai Dịch, Cầu Giấy, Hà Nội';
      const deliveryTimeSlot = item.deliveryTimeSlot || item.delivery?.timeSlot || 'Trong ngày';
      const totalAmount = Number(item.totalAmount || item.totalPrice || 0);

      const rawStatus = String(item.status || 'PENDING').toUpperCase().trim();
      const normalizedStatus =
        rawStatus === 'PREPARING' || rawStatus === 'IN_PROGRESS' || rawStatus === 'PROCESSING'
          ? 'ARRANGING'
          : rawStatus === 'DELIVERING'
          ? 'SHIPPING'
          : rawStatus === 'DONE'
          ? 'COMPLETED'
          : rawStatus;

      return {
        id: item.id || `DH-VV${Math.floor(1000 + Math.random() * 9000)}`,
        customerId: item.customerId,
        senderName,
        senderPhone,
        recipientName,
        recipientPhone,
        recipientAddress,
        deliveryDate: item.deliveryDate || new Date(item.createdAt || Date.now()).toLocaleDateString('vi-VN'),
        deliveryTimeSlot,
        cardMessage: item.cardMessage || item.card?.message || '',
        items: Array.isArray(item.items) && item.items.length > 0 ? item.items : [
          {
            productId: item.productId || 'VV-108',
            productName: item.productName || 'Bó Hoa Tươi V&V Florielle',
            price: totalAmount,
            quantity: 1,
            ribbonColor: item.recipe?.ribbon || 'Satin Champagne',
            cardMessage: item.card?.message || ''
          }
        ],
        totalAmount,
        flowerPrice: Number(item.flowerPrice || totalAmount),
        shippingDistanceKm: Number(item.shippingDistanceKm || 0),
        shippingFee: Number(item.shippingFee || 0),
        discountAmount: Number(item.discountAmount || 0),
        paymentMethod: item.paymentMethod || 'BANK_TRANSFER',
        paymentType: item.paymentType || 'VIETQR_FULL',
        depositAmount: Number(item.depositAmount || totalAmount),
        remainingAmount: Number(item.remainingAmount || 0),
        status: normalizedStatus as any,
        depositStatus: item.depositStatus || (item.payment?.status === 'paid' ? 'APPROVED' : 'PENDING'),
        isDepositPaid: Boolean(item.isDepositPaid || item.payment?.status === 'paid'),
        paymentStatus: item.paymentStatus || (item.payment?.status === 'paid' ? 'PAID' : 'UNPAID'),
        createdAt: item.createdAt || new Date().toLocaleString('vi-VN'),
        storeCode: CURRENT_STORE_CODE
      };
    });
  } catch (err: any) {
    console.warn('[Neon API] fetchNeonOrders failed:', err.message);
    return [];
  }
}

/**
 * Fetch all products from Neon PostgreSQL via Render API
 */
export async function fetchNeonProducts(): Promise<FlowerProduct[]> {
  try {
    const res = await fetch(`${NEON_API_BASE}/products`, {
      method: 'GET',
      headers: { 'Accept': 'application/json' }
    });

    if (!res.ok) return [];
    const list = await res.json();
    if (!Array.isArray(list)) return [];

    return list
      .filter((item: any) => isProductForCurrentStore(item) && !item?.isArchived && !item?.is_archived)
      .map((item: any): FlowerProduct => ({
      id: item.id,
      name: item.name,
      categoryId: item.categoryId || item.category || 'sinh-nhat',
      price: Number(item.price || item.basePrice || 0),
      originalPrice: item.originalPrice ? Number(item.originalPrice) : undefined,
      tag: item.tag || item.badge,
      imageUrl: resolveAppAssetUrl(item.imageUrl || (Array.isArray(item.images) && item.images[0]) || '/products/fl-01.webp'),
      flowerTypes: Array.isArray(item.flowerTypes) ? item.flowerTypes : [item.components?.mainFlowers || 'Hoa tươi chọn lọc'].filter(Boolean),
      description: item.description || '',
      meaning: item.meaning || item.description || '',
      gradientTheme: item.gradientTheme || {
        bg: 'from-amber-50 to-orange-50/40',
        accent: 'text-amber-700',
        tagBg: 'bg-amber-100 text-amber-800'
      },
      isAvailable: item.isAvailable !== false,
      rating: Number(item.rating || 5.0),
      reviewCount: Number(item.reviewCount || item.reviewsCount || 10),
      storeCode: CURRENT_STORE_CODE
    }));
  } catch (err: any) {
    console.warn('[Neon API] fetchNeonProducts failed:', err.message);
    return [];
  }
}

/**
 * Push an edited or new flower product to Neon PostgreSQL via Render API
 */
export async function pushProductToNeon(product: FlowerProduct): Promise<{ success: boolean; error?: string }> {
  try {
    const payload = {
      id: product.id,
      storeCode: CURRENT_STORE_CODE,
      storeId: CURRENT_STORE_CODE,
      name: product.name,
      category: product.categoryId,
      basePrice: product.price,
      originalPrice: product.originalPrice,
      badge: product.tag,
      description: product.description,
      imageUrl: product.imageUrl,
      images: [product.imageUrl],
      isAvailable: product.isAvailable,
      rating: product.rating,
      reviewsCount: product.reviewCount,
      components: {
        mainFlowers: product.flowerTypes.join(', '),
        storeCode: CURRENT_STORE_CODE
      }
    };

    const res = await fetch(`${NEON_API_BASE}/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (res.ok) {
      console.log('[Neon API] Product synced successfully to Neon PostgreSQL:', product.id);
      return { success: true };
    }
    return { success: false, error: await res.text() };
  } catch (err: any) {
    console.warn('[Neon API] Failed to sync product to Neon PostgreSQL:', err.message);
    return { success: false, error: err.message };
  }
}

/**
 * Permanently delete a single order from Neon PostgreSQL via Render API
 */
export async function deleteOrderFromNeon(orderId: string): Promise<{ success: boolean; error?: string }> {
  try {
    const cleanId = encodeURIComponent(orderId.trim());
    const res = await fetch(`${NEON_API_BASE}/orders/${cleanId}?storeCode=${CURRENT_STORE_CODE}`, {
      method: 'DELETE',
      headers: { Accept: 'application/json' }
    });
    if (res.ok) {
      return { success: true };
    }
    return { success: false, error: await res.text() };
  } catch (err: any) {
    console.warn('[Neon API] deleteOrderFromNeon failed:', err.message);
    return { success: false, error: err.message };
  }
}

/**
 * Permanently delete multiple orders in bulk from Neon PostgreSQL via Render API
 */
export async function deleteOrdersBulkFromNeon(orderIds: string[]): Promise<{ success: boolean; error?: string }> {
  if (!orderIds || orderIds.length === 0) return { success: true };
  try {
    const res = await fetch(`${NEON_API_BASE}/orders/bulk-delete`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ids: orderIds, storeCode: CURRENT_STORE_CODE })
    });
    if (res.ok) {
      return { success: true };
    }
    return { success: false, error: await res.text() };
  } catch (err: any) {
    console.warn('[Neon API] deleteOrdersBulkFromNeon failed:', err.message);
    return { success: false, error: err.message };
  }
}

/**
 * Mark a product archived or permanently deleted on Neon PostgreSQL
 */
export async function deleteProductFromNeon(productId: string, hardDelete = false): Promise<{ success: boolean; error?: string }> {
  try {
    const cleanId = encodeURIComponent(productId.trim());
    const res = await fetch(
      `${NEON_API_BASE}/products/${cleanId}?storeCode=${CURRENT_STORE_CODE}${hardDelete ? '&hard=true' : ''}`,
      {
        method: 'DELETE',
        headers: { Accept: 'application/json' }
      }
    );
    if (res.ok) {
      return { success: true };
    }
    return { success: false, error: await res.text() };
  } catch (err: any) {
    console.warn('[Neon API] deleteProductFromNeon failed:', err.message);
    return { success: false, error: err.message };
  }
}

export async function postAdminAlertToNeon(alert: {
  id?: string;
  orderId: string;
  title: string;
  message: string;
  type?: 'WARNING' | 'INFO' | 'SUCCESS';
}): Promise<boolean> {
  try {
    const res = await fetch(`${NEON_API_BASE}/admin-alerts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...alert, storeCode: CURRENT_STORE_CODE })
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function fetchAdminAlertsFromNeon(): Promise<AdminAlertItem[]> {
  try {
    const res = await fetch(`${NEON_API_BASE}/admin-alerts?storeCode=${CURRENT_STORE_CODE}`, {
      method: 'GET',
      headers: { Accept: 'application/json' }
    });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export async function fetchStoreFeatureFlagsFromNeon(): Promise<Record<string, any> | null> {
  try {
    const res = await fetch(`${NEON_API_BASE}/store-config?storeCode=${CURRENT_STORE_CODE}`, {
      method: 'GET',
      headers: { Accept: 'application/json' }
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data?.config && typeof data.config === 'object' ? data.config : null;
  } catch {
    return null;
  }
}

export async function pushStoreFeatureFlagsToNeon(config: Record<string, any>): Promise<boolean> {
  try {
    const res = await fetch(`${NEON_API_BASE}/store-config`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ storeCode: CURRENT_STORE_CODE, config })
    });
    return res.ok;
  } catch {
    return false;
  }
}
