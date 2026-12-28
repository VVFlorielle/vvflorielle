import React, { useMemo } from 'react';
import { CustomerUser, PromotionItem, UserVoucher } from '../../types';
import { Gift, ShieldAlert, Sparkles, Truck, Tag, Ticket, Lock } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { isVoucherCurrentlyActive } from '../../utils/orderLifecycle';

interface CustomerRewardsTabProps {
  customer: CustomerUser;
  redeemVoucherWithPoints: (promoId: string) => void;
  onRequestHighValueOtp?: (promoId: string) => void;
  formatPrice: (price: number) => string;
}

interface StackedWalletVoucher {
  code: string;
  sample: UserVoucher;
  count: number;
}

export const CustomerRewardsTab: React.FC<CustomerRewardsTabProps> = ({
  customer,
  redeemVoucherWithPoints,
  onRequestHighValueOtp,
  formatPrice
}) => {
  const {
    promotions,
    lockedVoucherCodes,
    isDoubleDaySimulated,
    isFlashSaleSimulated,
    isHolidaySimulated,
    setPendingVoucherToApply,
    setIsCartOpen
  } = useStore();

  const simConfig = { isDoubleDaySimulated, isFlashSaleSimulated, isHolidaySimulated };

  // Gom nhóm voucher chưa dùng trong ví theo mã để hiển thị đếm x1, x2 góc trên bên trái
  const walletStacks = useMemo<StackedWalletVoucher[]>(() => {
    const map = new Map<string, StackedWalletVoucher>();
    (customer.userVouchers || []).forEach((uv) => {
      if (uv.isUsed) return;
      if (!isVoucherCurrentlyActive(uv, simConfig)) return;
      const code = uv.code.toUpperCase();
      const existing = map.get(code);
      if (existing) {
        existing.count += 1;
      } else {
        map.set(code, { code, sample: uv, count: 1 });
      }
    });
    return Array.from(map.values());
  }, [customer.userVouchers, isDoubleDaySimulated, isFlashSaleSimulated, isHolidaySimulated]);

  // Filter all promotions configured for points redemption & active now
  const loyaltyPromos = promotions.filter(
    (p) => p.pointsToRedeem && p.pointsToRedeem > 0 && p.isActive !== false && isVoucherCurrentlyActive(p, simConfig)
  );

  const shippingRewards = loyaltyPromos.filter(
    (p) => p.voucherScope === 'SHIPPING' || p.discountType === 'FREESHIP'
  );

  const flowerRewards = loyaltyPromos.filter(
    (p) => p.voucherScope === 'FLOWER' || (!p.voucherScope && p.discountType !== 'FREESHIP')
  );

  const handleRedeemClick = (item: PromotionItem) => {
    const requiredPoints = item.pointsToRedeem || 0;
    if (customer.points < requiredPoints) return;

    if (requiredPoints >= 5000 && onRequestHighValueOtp) {
      onRequestHighValueOtp(item.id);
    } else {
      redeemVoucherWithPoints(item.id);
    }
  };

  const renderRewardCard = (item: PromotionItem) => {
    const requiredPoints = item.pointsToRedeem || 0;
    const canAfford = customer.points >= requiredPoints;
    const isHighValue = requiredPoints >= 5000;
    const ownedCount = (customer.userVouchers || []).filter(
      (uv) => uv.code.toUpperCase() === item.code.toUpperCase() && !uv.isUsed
    ).length;

    return (
      <div
        key={item.id}
        className={`relative p-4 rounded-2xl border transition-all flex flex-col justify-between ${
          canAfford
            ? isHighValue
              ? 'bg-gradient-to-br from-amber-50/90 via-white to-amber-100/50 border-amber-300 shadow-md ring-1 ring-amber-400/30'
              : 'bg-gradient-to-br from-emerald-50/80 to-white border-emerald-300 shadow-sm'
            : 'bg-slate-50/70 border-slate-200/60 opacity-80'
        }`}
      >
        {ownedCount > 0 && (
          <span
            className="absolute -top-2 -left-2 z-10 px-2 py-0.5 rounded-full bg-rose-600 text-white text-[10px] font-black shadow-md border-2 border-white"
            title={`Bạn đang có ${ownedCount} lượt mã này trong ví`}
          >
            x{ownedCount}
          </span>
        )}
        <div>
          <div className="flex items-center justify-between mb-1.5 flex-wrap gap-1">
            <span
              className={`font-mono font-bold text-xs px-2 py-0.5 rounded-md border ${
                isHighValue
                  ? 'bg-amber-100 text-amber-900 border-amber-300'
                  : 'text-emerald-800 bg-emerald-100/90 border-emerald-200'
              }`}
            >
              {item.code}
            </span>
            <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
              <img src="/icons/clay/icon-sparkles-3d.webp" alt="" className="w-3.5 h-3.5 object-contain" />
              {requiredPoints.toLocaleString('vi-VN')} điểm
            </span>
          </div>

          <h4 className="font-bold text-sm text-slate-900 mt-1">{item.title}</h4>

          <p className="text-[11px] text-slate-500 mt-0.5">
            Áp dụng cho đơn hoa từ {formatPrice(item.minOrder)} tại Hà Nội.
          </p>

          {isHighValue && (
            <div className="mt-2 text-[10px] text-amber-800 bg-amber-100/80 px-2 py-1 rounded-lg border border-amber-200 flex items-center gap-1">
              <img src="/icons/clay/icon-alert-3d.webp" alt="" className="w-3.5 h-3.5 object-contain shrink-0" />
              <span>Yêu cầu OTP xác thực bảo mật tài khoản khi đổi</span>
            </div>
          )}
        </div>

        <button
          onClick={() => handleRedeemClick(item)}
          disabled={!canAfford}
          className={`mt-4 py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            canAfford
              ? isHighValue
                ? 'bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white shadow-md active:scale-95'
                : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm active:scale-95'
              : 'bg-slate-200 text-slate-400 cursor-not-allowed'
          }`}
        >
          {canAfford
            ? isHighValue
              ? 'Xác thực OTP & Đổi'
              : 'Đổi Mã Ngay'
            : `Cần thêm ${(requiredPoints - customer.points).toLocaleString('vi-VN')} điểm`}
        </button>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Kho Voucher Hiện Có Trong Ví (Gộp mã x1, x2 ở góc trên bên trái) */}
      <div className="glass-panel p-5 sm:p-6 rounded-3xl space-y-4 border border-rose-200/80 shadow-sm bg-gradient-to-br from-white/95 to-rose-50/30">
        <div className="flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-rose-100">
          <div className="flex items-center gap-2">
            <img src="/icons/clay/icon-ticket-3d.webp" alt="Voucher" className="w-6 h-6 object-contain drop-shadow-xs" />
            <h3 className="font-bold text-base text-slate-900">
              Kho Mã Giảm Giá Trong Ví Của Bạn ({walletStacks.reduce((s, w) => s + w.count, 0)} lượt khả dụng)
            </h3>
          </div>
          <span className="text-[11px] text-slate-500">
            Dùng 1 mã trừ 1 lượt • Hủy đơn chưa hoàn thành sẽ được hoàn mã nếu còn hạn
          </span>
        </div>

        {walletStacks.length === 0 ? (
          <div className="text-center py-6 bg-white/70 rounded-2xl border border-dashed border-slate-200 text-xs text-slate-500">
            Ví của bạn hiện chưa có mã khả dụng nào. Hãy lưu ưu đãi ở trang chủ hoặc đổi Hoa Xu bên dưới!
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-1 mob-odd-center mob-cols-1-sm-2">
            {walletStacks.map(({ code, sample, count }) => {
              const isShip = sample.voucherScope === 'SHIPPING' || sample.discountType === 'FREESHIP';
              return (
                <div
                  key={code}
                  className={`relative p-4 rounded-2xl border shadow-xs flex flex-col justify-between gap-2.5 ${
                    isShip
                      ? 'bg-gradient-to-br from-emerald-50/80 to-white border-emerald-200'
                      : 'bg-gradient-to-br from-rose-50/80 to-white border-rose-200'
                  }`}
                >
                  {/* Huy hiệu đếm số lượng x1, x2 ở góc trên bên trái */}
                  <span
                    className="absolute -top-2 -left-2 z-10 px-2.5 py-0.5 rounded-full bg-slate-900 text-amber-300 text-[11px] font-black shadow-md border-2 border-white"
                    title={`Bạn có ${count} lượt mã ${code}`}
                  >
                    x{count}
                  </span>

                  <div className="space-y-1 pt-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono font-black text-xs px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-800">
                        {code}
                      </span>
                      <span className="text-[10px] text-slate-400 font-semibold">
                        HSD: {sample.validUntil}
                      </span>
                    </div>
                    <h4 className="font-bold text-sm text-slate-900 line-clamp-1">{sample.title}</h4>
                    <p className="text-[11px] text-slate-500">
                      Đơn tối thiểu {formatPrice(sample.minOrder)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setPendingVoucherToApply(code);
                      setIsCartOpen(true);
                    }}
                    className={`w-full py-1.5 px-3 rounded-xl text-xs font-bold text-white transition-all cursor-pointer active:scale-95 ${
                      isShip ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-rose-600 hover:bg-rose-700'
                    }`}
                  >
                    Áp Dụng Vào Giỏ Hàng
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {lockedVoucherCodes.size > 0 && (
          <div className="p-3 rounded-2xl bg-amber-50/90 border border-amber-200 flex items-start gap-2 text-xs text-amber-900">
            <img src="/icons/clay/icon-lock-3d.webp" alt="" className="w-4 h-4 object-contain shrink-0 mt-0.5" />
            <div>
              <span className="font-bold">Mã đang tạm giữ trong đơn chưa hoàn tất: </span>
              {Array.from(lockedVoucherCodes.entries()).map(([c, ordId], idx) => (
                <span key={c} className="font-mono font-semibold">
                  {idx > 0 ? ', ' : ''}
                  {c} (đơn #{ordId})
                </span>
              ))}
              <span className="block text-[11px] text-amber-700 mt-0.5">
                Không thể dùng cho đơn khác lúc này. Hủy đơn tương ứng nếu muốn hoàn lại mã.
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Kho Đổi Điểm Thưởng */}
      <div className="glass-panel p-6 rounded-3xl space-y-6 border border-emerald-200/80 shadow-sm bg-gradient-to-br from-white/95 to-emerald-50/30">
        <div className="flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <img src="/icons/clay/icon-gift-3d.webp" alt="Đổi thưởng" className="w-6 h-6 object-contain drop-shadow-xs" />
            <h3 className="font-bold text-base text-slate-900">
              Kho Đổi Điểm Thưởng Lấy Voucher Đặc Quyền (Tối Đa 1.000.000₫)
            </h3>
          </div>
          <span className="text-xs text-slate-600">
            Số dư điểm: <strong className="text-emerald-700 font-bold">{customer.points.toLocaleString('vi-VN')} điểm</strong>
          </span>
        </div>

        {/* Group 1: Voucher Vận Chuyển */}
        {shippingRewards.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center gap-1.5 text-xs font-bold text-sky-800">
              <img src="/icons/clay/icon-delivery-moto-3d.webp" alt="" className="w-4 h-4 object-contain" />
              <span>Voucher Vận Chuyển (Freeship 10K - 30K)</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mob-odd-center mob-cols-1-sm-3">
              {shippingRewards.map(renderRewardCard)}
            </div>
          </div>
        )}

        {/* Group 2: Voucher Hoa Tươi */}
        {flowerRewards.length > 0 && (
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800">
              <img src="/icons/clay/icon-ticket-3d.webp" alt="" className="w-4 h-4 object-contain" />
              <span>Voucher Giảm Trực Tiếp Tiền Hoa (50K - 1.000.000₫)</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mob-odd-center mob-cols-1-sm-2">
              {flowerRewards.map(renderRewardCard)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
