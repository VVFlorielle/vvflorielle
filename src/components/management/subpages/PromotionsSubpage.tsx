import React, { useState, useMemo, useEffect } from 'react';
import { Gift, Plus, Trash2, ArrowLeft, Pencil, Send, Tag, Navigation, Flame, Clock, Users, Zap, Eye, EyeOff, Sparkles } from 'lucide-react';
import { PromotionItem } from '../../../types';
import { ActionConfirmModal } from '../ManagementModals';
import { PrivilegeVoucherModal } from '../PrivilegeVoucherModal';
import { useStore } from '../../../context/StoreContext';

interface PromotionsSubpageProps {
  promotions: PromotionItem[];
  onBackToDashboard: () => void;
  onOpenAddVoucher: () => void;
  onOpenEditVoucher?: (promo: PromotionItem) => void;
  updatePromotions: (promos: PromotionItem[]) => void;
  formatPrice: (p: number) => string;
  title?: string;
}

export const PromotionsSubpage: React.FC<PromotionsSubpageProps> = ({
  promotions,
  onBackToDashboard,
  onOpenAddVoucher,
  onOpenEditVoucher,
  updatePromotions,
  formatPrice,
  title = 'Quản Lý Voucher & Mã Ưu Đãi'
}) => {
  const {
    airdropVoucherToAllCustomers,
    showToast,
    isDoubleDaySimulated,
    toggleDoubleDaySimulation,
    isFlashSaleSimulated,
    toggleFlashSaleSimulation,
    isHolidaySimulated,
    toggleHolidaySimulation
  } = useStore();
  const [voucherToDelete, setVoucherToDelete] = useState<PromotionItem | null>(null);
  const [voucherToAirdrop, setVoucherToAirdrop] = useState<PromotionItem | null>(null);
  const [isPrivilegeModalOpen, setIsPrivilegeModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'ALL' | 'PUBLIC' | 'PRIVATE' | 'FLOWER' | 'SHIPPING'>('ALL');
  const [promoPage, setPromoPage] = useState<number>(1);
  const [promoPageSize, setPromoPageSize] = useState<number | 'ALL'>(8);

  useEffect(() => {
    setPromoPage(1);
  }, [activeTab]);

  const filteredPromotions = useMemo(() => {
    return promotions.filter((p) => {
      if (activeTab === 'PUBLIC') return p.showOnPublicWeb !== false;
      if (activeTab === 'PRIVATE') return p.showOnPublicWeb === false;
      if (activeTab === 'FLOWER') return p.voucherScope === 'FLOWER' || (!p.voucherScope && p.discountType !== 'FREESHIP');
      if (activeTab === 'SHIPPING') return p.voucherScope === 'SHIPPING' || p.discountType === 'FREESHIP';
      return true;
    });
  }, [promotions, activeTab]);

  const totalPromoPages =
    promoPageSize === 'ALL'
      ? 1
      : Math.max(1, Math.ceil(filteredPromotions.length / Number(promoPageSize)));

  const displayedPromotions =
    promoPageSize === 'ALL'
      ? filteredPromotions
      : filteredPromotions.slice(
          (promoPage - 1) * Number(promoPageSize),
          promoPage * Number(promoPageSize)
        );

  const counts = useMemo(() => {
    return {
      all: promotions.length,
      public: promotions.filter((p) => p.showOnPublicWeb !== false).length,
      private: promotions.filter((p) => p.showOnPublicWeb === false).length,
      flower: promotions.filter((p) => p.voucherScope === 'FLOWER' || (!p.voucherScope && p.discountType !== 'FREESHIP')).length,
      shipping: promotions.filter((p) => p.voucherScope === 'SHIPPING' || p.discountType === 'FREESHIP').length
    };
  }, [promotions]);

  return (
    <div className="glass-panel p-5 sm:p-6 space-y-5 rounded-[28px] animate-in fade-in duration-200">
      {/* 1. Header căn giữa chuẩn Phototiinlove kèm nút Trở về Bàn Làm Việc (Icon gọn gàng) */}
      <div className="relative flex items-center justify-between min-h-[44px] pb-3 border-b border-slate-200/80">
        <button
          type="button"
          onClick={onBackToDashboard}
          className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-700 flex items-center justify-center border border-slate-200/80 transition-all cursor-pointer shrink-0 shadow-2xs"
          title="Trở về Bàn làm việc"
          aria-label="Trở về Bàn làm việc"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div className="text-center mx-auto px-2">
          <small className="block text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-rose-700">
            HỆ THỐNG VOUCHER &amp; ĐẶC QUYỀN HỘI VIÊN
          </small>
          <h2 className="font-extrabold text-sm sm:text-lg text-slate-900 tracking-tight">
            {title}
          </h2>
        </div>
        <div className="w-8 h-8 shrink-0" />
      </div>

      {/* 2. Tiêu đề phụ & Action Bar */}
      <div className="flex flex-col gap-3 border-b border-slate-200 pb-3">
        <div className="text-center space-y-0.5">
          <h3 className="font-bold text-base text-slate-800 flex items-center justify-center gap-2">
            <img src="/icons/clay/icon-ticket-3d.webp" alt="Voucher" className="w-6 h-6 object-contain" />
            <span>Quản Lý Voucher &amp; Mã Khuyến Mại ({promotions.length})</span>
          </h3>
          <p className="text-xs text-slate-500">
            Cấu hình voucher kép (Hoa &amp; Vận chuyển), Flash Deal khung giờ vàng, Ngày Đôi, Sinh Nhật &amp; Airdrop toàn dân.
          </p>
        </div>

        <div className="flex items-center justify-center sm:justify-end gap-2 flex-wrap shrink-0 pt-1">
          <button
            type="button"
            onClick={() => setIsPrivilegeModalOpen(true)}
            className="btn-primary text-xs py-2 px-3.5 rounded-xl bg-purple-700 hover:bg-purple-800 shadow-md flex items-center gap-1.5 cursor-pointer shrink-0 font-bold"
            title="Tạo voucher bí mật, quà sinh nhật hoặc đặc quyền cấp riêng vào ví"
          >
            <img src="/icons/clay/icon-sparkles-3d.webp" alt="" className="w-4 h-4 object-contain" />
            <span>Tạo Voucher Ẩn &amp; Đặc Quyền</span>
          </button>

          <button
            type="button"
            onClick={onOpenAddVoucher}
            className="btn-primary text-xs py-2 px-3.5 rounded-xl bg-rose-600 hover:bg-rose-700 shadow-md flex items-center gap-1.5 cursor-pointer shrink-0 font-bold"
          >
            <Plus className="w-4 h-4" />
            <span>Tạo Voucher Mới</span>
          </button>
        </div>
      </div>

      {/* 2.1 Trung Tâm Điều Khiển Sự Kiện & Giả Lập Trực Tiếp Ngoài Web */}
      <div className="p-3.5 rounded-2xl bg-gradient-to-r from-amber-50/90 via-orange-50/70 to-rose-50/90 border border-orange-200/80 space-y-2">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
            <img src="/icons/clay/icon-zap-3d.webp" alt="" className="w-4 h-4 object-contain shrink-0" />
            <span>Công Tắc Kích Hoạt Chiến Dịch (Chạy Thử / Bán Livestream Ngoài Web)</span>
          </span>
          <span className="text-[10.5px] text-slate-500 font-semibold">
            Bật để test hoặc mở bán sớm trước ngày/giờ
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
          {/* Nút Ngày Đôi */}
          <button
            type="button"
            onClick={() => toggleDoubleDaySimulation()}
            className={`p-2.5 rounded-xl border text-xs font-bold transition-all flex items-center justify-between cursor-pointer ${
              isDoubleDaySimulated
                ? 'bg-rose-600 text-white border-rose-700 shadow-sm'
                : 'bg-white text-slate-700 border-slate-200 hover:border-rose-300'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <span>🔥 Ngày Đôi (5 Tầng 15%-35%)</span>
            </span>
            <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-black/10">
              {isDoubleDaySimulated ? 'ĐANG BẬT' : 'Theo lịch'}
            </span>
          </button>

          {/* Nút Flash Deal Giờ Vàng */}
          <button
            type="button"
            onClick={() => toggleFlashSaleSimulation()}
            className={`p-2.5 rounded-xl border text-xs font-bold transition-all flex items-center justify-between cursor-pointer ${
              isFlashSaleSimulated
                ? 'bg-orange-600 text-white border-orange-700 shadow-sm'
                : 'bg-white text-slate-700 border-slate-200 hover:border-orange-300'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <span>⚡ Giờ Vàng (12h &amp; 20h)</span>
            </span>
            <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-black/10">
              {isFlashSaleSimulated ? 'ĐANG LIVE' : 'Theo giờ'}
            </span>
          </button>

          {/* Nút Mùng 1 / Rằm / Payday */}
          <button
            type="button"
            onClick={() => toggleHolidaySimulation()}
            className={`p-2.5 rounded-xl border text-xs font-bold transition-all flex items-center justify-between cursor-pointer ${
              isHolidaySimulated
                ? 'bg-emerald-700 text-white border-emerald-800 shadow-sm'
                : 'bg-white text-slate-700 border-slate-200 hover:border-emerald-300'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <span>🏮 Mùng 1 / Rằm / Payday</span>
            </span>
            <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-black/10">
              {isHolidaySimulated ? 'ĐANG BẬT' : 'Theo lịch'}
            </span>
          </button>
        </div>
      </div>

      {/* Filter Tabs (Responsive 2 hàng trên mobile/tablet, 0 scroll ngang) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-nowrap gap-1.5 pb-1 text-xs font-bold">
        <button
          type="button"
          onClick={() => setActiveTab('ALL')}
          className={`py-1.5 px-3 rounded-xl transition-all cursor-pointer justify-center flex items-center ${
            activeTab === 'ALL'
              ? 'bg-slate-900 text-white shadow-xs'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          Tất cả ({counts.all})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('PUBLIC')}
          className={`py-1.5 px-3 rounded-xl transition-all cursor-pointer justify-center flex items-center gap-1 ${
            activeTab === 'PUBLIC'
              ? 'bg-emerald-700 text-white shadow-xs'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          <img src="/icons/2d-clean/icon-eye-2d.webp" alt="" className="w-3.5 h-3.5 object-contain shrink-0" />
          <span className="truncate">Công khai ({counts.public})</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('PRIVATE')}
          className={`py-1.5 px-3 rounded-xl transition-all cursor-pointer justify-center flex items-center gap-1 ${
            activeTab === 'PRIVATE'
              ? 'bg-purple-700 text-white shadow-xs'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          <EyeOff className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">Mã ẩn / SN ({counts.private})</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('FLOWER')}
          className={`py-1.5 px-3 rounded-xl transition-all cursor-pointer justify-center flex items-center gap-1 ${
            activeTab === 'FLOWER'
              ? 'bg-rose-600 text-white shadow-xs'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          <Tag className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">🌸 Hoa Tươi ({counts.flower})</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('SHIPPING')}
          className={`py-1.5 px-3 rounded-xl transition-all cursor-pointer justify-center flex items-center gap-1 col-span-2 sm:col-span-1 ${
            activeTab === 'SHIPPING'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          <Navigation className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">🚚 Vận Chuyển ({counts.shipping})</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mob-odd-center mob-cols-1-md-2">
        {filteredPromotions.length === 0 ? (
          <div className="py-12 text-center text-slate-400 text-xs col-span-full">
            Không có voucher nào trong danh mục này.
          </div>
        ) : (
          displayedPromotions.map((promo) => {
            const isShipping = promo.voucherScope === 'SHIPPING' || promo.discountType === 'FREESHIP';

            return (
              <div
                key={promo.id}
                className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm space-y-3 flex flex-col justify-between hover:border-slate-300 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono font-black text-xs text-emerald-900 bg-emerald-100/90 px-2 py-0.5 rounded-lg border border-emerald-300">
                        {promo.code}
                      </span>
                      <span
                        className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded-md ${
                          isShipping
                            ? 'bg-blue-100 text-blue-800 border border-blue-200'
                            : 'bg-rose-100 text-rose-800 border border-rose-200'
                        }`}
                      >
                        {isShipping ? 'VẬN CHUYỂN' : 'GIẢM GIÁ HOA'}
                      </span>
                    </div>

                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        promo.isActive ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {promo.isActive ? 'Đang áp dụng' : 'Tạm dừng'}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 mt-2 flex-wrap">
                    {promo.badge && (
                      <span className="text-[10px] font-bold text-amber-900 bg-amber-100 px-2 py-0.5 rounded-full">
                        {promo.badge}
                      </span>
                    )}
                    {promo.hourlyDealStart && (
                      <span className="text-[10px] font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded-full flex items-center gap-0.5 border border-rose-200">
                        <img src="/icons/2d-clean/icon-flame-2d.webp" alt="" className="w-3.5 h-3.5 object-contain shrink-0" />
                        <span>{promo.hourlyDealStart}-{promo.hourlyDealEnd}</span>
                      </span>
                    )}
                    {promo.showOnPublicWeb === false ? (
                      <span className="text-[10px] text-purple-700 bg-purple-50 px-2 py-0.5 rounded-full border border-purple-200">
                        Mã ẩn / Ví hội viên
                      </span>
                    ) : (
                      <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                        Công khai
                      </span>
                    )}
                  </div>

                  <h4 className="font-bold text-xs text-slate-900 mt-2">{promo.title}</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">{promo.description}</p>

                  <div className="mt-2.5 pt-2 border-t border-slate-100 space-y-1 text-xs text-slate-600">
                    <div className="flex justify-between">
                      <span>Mức giảm:</span>
                      <strong className="text-rose-700 font-extrabold">
                        {promo.discountType === 'PERCENT' ? `${promo.discountAmount}%` : formatPrice(promo.discountAmount)}
                      </strong>
                    </div>
                    <div className="flex justify-between">
                      <span>Đơn tối thiểu:</span>
                      <strong className="text-slate-800">{formatPrice(promo.minOrder)}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>Lượt đã dùng:</span>
                      <strong className="text-slate-700">
                        {promo.usedCount || 0} / {promo.usageLimit ? `${promo.usageLimit} lượt` : 'Không giới hạn'}
                      </strong>
                    </div>
                    {promo.maxShippingRadiusKm && (
                      <div className="flex justify-between text-blue-700">
                        <span>Bán kính ship tối đa:</span>
                        <strong>{promo.maxShippingRadiusKm} km</strong>
                      </div>
                    )}
                    {promo.pointsToRedeem && (
                      <div className="flex justify-between text-emerald-700 font-semibold">
                        <span>Điểm đổi:</span>
                        <strong>{promo.pointsToRedeem} điểm</strong>
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs gap-1">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const updated = promotions.map((p) => (p.id === promo.id ? { ...p, isActive: !p.isActive } : p));
                        updatePromotions(updated);
                      }}
                      className="text-purple-700 hover:text-purple-900 text-[11px] font-semibold cursor-pointer"
                    >
                      {promo.isActive ? 'Tạm dừng' : 'Kích hoạt'}
                    </button>

                    <button
                      type="button"
                      onClick={() => setVoucherToAirdrop(promo)}
                      className="text-emerald-700 hover:text-emerald-900 text-[11px] font-bold flex items-center gap-0.5 bg-emerald-50 hover:bg-emerald-100 px-2 py-0.5 rounded-lg border border-emerald-200 cursor-pointer"
                      title="Phát trực tiếp vào ví tất cả khách hàng"
                    >
                      <Send className="w-3 h-3 text-emerald-600" />
                      <span>Airdrop</span>
                    </button>
                  </div>

                  <div className="flex items-center gap-1">
                    {onOpenEditVoucher && (
                      <button
                        type="button"
                        onClick={() => onOpenEditVoucher(promo)}
                        className="p-1 rounded-lg text-slate-500 hover:text-purple-700 hover:bg-purple-50 cursor-pointer flex items-center gap-1 font-semibold text-[11px]"
                        title="Chỉnh sửa voucher"
                      >
                        <img src="/icons/2d-clean/icon-pencil-2d.webp" alt="" className="w-3.5 h-3.5 object-contain" />
                        <span>Sửa</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => setVoucherToDelete(promo)}
                      className="p-1 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                      title="Xóa voucher"
                    >
                      <img src="/icons/2d-clean/icon-trash-2d.webp" alt="" className="w-3.5 h-3.5 object-contain" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Phân trang danh sách voucher */}
      {filteredPromotions.length > 0 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-slate-200/80 text-xs font-medium text-slate-600">
          <div className="flex items-center gap-2">
            <span>Hiển thị</span>
            <select
              value={promoPageSize}
              onChange={(e) => {
                const val = e.target.value === 'ALL' ? 'ALL' : Number(e.target.value);
                setPromoPageSize(val);
                setPromoPage(1);
              }}
              className="px-2.5 py-1 rounded-xl bg-white border border-slate-300 font-bold text-slate-800 focus:outline-none focus:ring-1 focus:ring-rose-500 cursor-pointer"
            >
              <option value={6}>6 voucher / trang</option>
              <option value={8}>8 voucher / trang</option>
              <option value={12}>12 voucher / trang</option>
              <option value="ALL">Tất cả ({filteredPromotions.length})</option>
            </select>
            <span>trong tổng số <strong>{filteredPromotions.length}</strong> voucher</span>
          </div>

          {promoPageSize !== 'ALL' && totalPromoPages > 1 && (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={promoPage <= 1}
                onClick={() => setPromoPage((p) => Math.max(1, p - 1))}
                className="px-3 py-1.5 rounded-xl border border-slate-200 bg-white font-bold text-slate-700 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 transition-all cursor-pointer"
              >
                Trước
              </button>
              <div className="px-3 py-1 font-bold text-rose-900 bg-rose-50 rounded-xl border border-rose-200/60">
                {promoPage} / {totalPromoPages}
              </div>
              <button
                type="button"
                disabled={promoPage >= totalPromoPages}
                onClick={() => setPromoPage((p) => Math.min(totalPromoPages, p + 1))}
                className="px-3 py-1.5 rounded-xl border border-slate-200 bg-white font-bold text-slate-700 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 transition-all cursor-pointer"
              >
                Sau
              </button>
            </div>
          )}
        </div>
      )}

      {/* Modal xác nhận xóa */}
      <ActionConfirmModal
        isOpen={Boolean(voucherToDelete)}
        onClose={() => setVoucherToDelete(null)}
        onConfirm={() => {
          if (voucherToDelete) {
            const updated = promotions.filter((p) => p.id !== voucherToDelete.id);
            updatePromotions(updated);
            setVoucherToDelete(null);
          }
        }}
        title="Xóa Mã Giảm Giá / Voucher"
        message={`Bạn có chắc muốn xóa mã voucher "${voucherToDelete?.code}" (${voucherToDelete?.title}) khỏi hệ thống? Khách hàng sẽ không thể nhập hoặc đổi mã này nữa.`}
        confirmText="Xóa Voucher"
        type="danger"
      />

      {/* Modal xác nhận Airdrop toàn dân */}
      <ActionConfirmModal
        isOpen={Boolean(voucherToAirdrop)}
        onClose={() => setVoucherToAirdrop(null)}
        onConfirm={() => {
          if (voucherToAirdrop) {
            const count = airdropVoucherToAllCustomers(voucherToAirdrop);
            setVoucherToAirdrop(null);
          }
        }}
        title="Phát Hành Sự Kiện Toàn Dân (Airdrop)"
        message={`Bạn có chắc muốn phát hành voucher "${voucherToAirdrop?.code}" (${voucherToAirdrop?.title}) vào ví voucher cá nhân của TOÀN BỘ khách hàng đang hoạt động trong hệ thống? Khách hàng sẽ thấy mã này ngay trong giỏ hàng và trang cá nhân.`}
        confirmText="Phát Hành Airdrop"
        type="info"
      />

      {/* Modal Tạo Voucher Ẩn & Đặc Quyền */}
      <PrivilegeVoucherModal
        isOpen={isPrivilegeModalOpen}
        onClose={() => setIsPrivilegeModalOpen(false)}
      />
    </div>
  );
};
