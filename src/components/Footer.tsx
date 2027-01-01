import React from 'react';
import { useStore } from '../context/StoreContext';
import { ShieldCheck } from 'lucide-react';
import { PopupType } from './InfoPopups';

interface FooterProps {
  onOpenPopup?: (type: PopupType) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPopup }) => {
  const {
    settings,
    setSelectedCategory,
    setCurrentView,
    featureFlags,
    openPrivateCollection
  } = useStore();

  const hotlineDisplay = settings.hotline || '0973.973.161';
  const cleanPhone = hotlineDisplay.replace(/[^0-9]/g, '') || '0973973161';
  const cleanZalo = (settings.zalo || hotlineDisplay).replace(/[^0-9]/g, '') || '0973973161';
  const addressDisplay = settings.address || '105 Doãn Kế Thiện, Phú Diễn, Hà Nội';
  const openingHoursDisplay = settings.openingHours || '07:30 - 22:00';
  const zaloHref = `https://zalo.me/${cleanZalo}`;
  const mapsHref = `https://maps.google.com/?q=${encodeURIComponent(addressDisplay)}`;

  return (
    <footer className="mt-4 pb-24 md:pb-10 text-slate-600 dark:text-slate-300 select-none">
      <div className="w-full max-w-7xl mx-auto px-2 sm:px-6 space-y-3 sm:space-y-5">
        {/* 1. TOP 4 COMMITMENT FEATURE CARDS — Độc lập phía trên khung Footer (2x2 Mobile/Tablet, 4x1 Desktop) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3.5 md:gap-4">
            {/* Card 1: Khu Vực / Giao Hỏa Tốc */}
            <div
              onClick={() => onOpenPopup && onOpenPopup('locations')}
              className="flex items-center sm:items-start gap-1.5 min-[375px]:gap-2 sm:gap-3 p-1.5 min-[375px]:p-2 sm:p-3.5 rounded-xl sm:rounded-2xl bg-white/75 dark:bg-[#262e38]/80 hover:bg-white/95 dark:hover:bg-[#2f3946]/90 backdrop-blur-md border border-white/90 dark:border-white/15 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_8px_20px_rgba(0,0,0,0.35)] shadow-2xs transition-all cursor-pointer hover:-translate-y-0.5 active:scale-98"
            >
              <div className="w-8 h-8 min-[375px]:w-9 min-[375px]:h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-sky-50/75 dark:bg-sky-950/60 flex items-center justify-center shrink-0">
                <img src="/icons/clay/icon-delivery-moto-3d.webp" alt="Khu vực phục vụ" className="w-6 h-6 sm:w-8 sm:h-8 object-contain" />
              </div>
              <div className="min-w-0">
                <h4 className="font-bold text-slate-800 dark:text-white text-[11px] sm:text-sm leading-snug">
                  {featureFlags.canUseCart ? 'Giao Hoả Tốc 15P' : 'Khu Vực Hà Nội'}
                </h4>
                <p className="text-[10px] sm:text-xs text-slate-500 dark:text-slate-300 mt-0.5 leading-snug">
                  {featureFlags.canUseCart ? '15P nội & 60P ngoại thành HN.' : addressDisplay}
                </p>
              </div>
            </div>

            {/* Card 2: Hoa Tuyển Chọn (Dùng luôn icon Danh Mục Hoa) */}
            <div
              onClick={() => onOpenPopup && onOpenPopup('guarantee')}
              className="flex items-center sm:items-start gap-1.5 min-[375px]:gap-2 sm:gap-3 p-1.5 min-[375px]:p-2 sm:p-3.5 rounded-xl sm:rounded-2xl bg-white/75 dark:bg-[#262e38]/80 hover:bg-white/95 dark:hover:bg-[#2f3946]/90 backdrop-blur-md border border-white/90 dark:border-white/15 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_8px_20px_rgba(0,0,0,0.35)] shadow-2xs transition-all cursor-pointer hover:-translate-y-0.5 active:scale-98"
            >
              <div className="w-8 h-8 min-[375px]:w-9 min-[375px]:h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-rose-50/75 dark:bg-rose-950/60 flex items-center justify-center shrink-0">
                <img src="/icons/clay/icon-catalog-flower-3d.webp" alt="Hoa tuyển chọn cao cấp" className="w-6 h-6 sm:w-8 sm:h-8 object-contain" />
              </div>
              <div className="min-w-0">
                <h4 className="font-bold text-slate-800 dark:text-white text-[11px] sm:text-sm leading-snug">
                  Hoa Tuyển Chọn Cao Cấp
                </h4>
                <p className="text-[10px] sm:text-xs text-slate-500 dark:text-slate-300 mt-0.5 leading-snug">
                  {featureFlags.canUseCart ? 'Hoa tươi, sáp & lụa đổi trả 2h.' : 'Hoa tươi, sáp thơm & lụa cao cấp.'}
                </p>
              </div>
            </div>

            {/* Card 3: Chụp Ảnh Trước Khi Giao */}
            <div
              onClick={() => onOpenPopup && onOpenPopup('guarantee')}
              className="flex items-center sm:items-start gap-1.5 min-[375px]:gap-2 sm:gap-3 p-1.5 min-[375px]:p-2 sm:p-3.5 rounded-xl sm:rounded-2xl bg-white/75 dark:bg-[#262e38]/80 hover:bg-white/95 dark:hover:bg-[#2f3946]/90 backdrop-blur-md border border-white/90 dark:border-white/15 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_8px_20px_rgba(0,0,0,0.35)] shadow-2xs transition-all cursor-pointer hover:-translate-y-0.5 active:scale-98"
            >
              <div className="w-8 h-8 min-[375px]:w-9 min-[375px]:h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-emerald-50/75 dark:bg-emerald-950/60 flex items-center justify-center shrink-0">
                <img src="/icons/clay/icon-shield-3d.webp" alt="Chụp ảnh Zalo" className="w-6 h-6 sm:w-8 sm:h-8 object-contain" />
              </div>
              <div className="min-w-0">
                <h4 className="font-bold text-slate-800 dark:text-white text-[11px] sm:text-sm leading-snug">
                  Chụp Ảnh Zalo
                </h4>
                <p className="text-[10px] sm:text-xs text-slate-500 dark:text-slate-300 mt-0.5 leading-snug">
                  Duyệt ảnh thật trước khi giao.
                </p>
              </div>
            </div>

            {/* Card 4: Chế độ Bán hàng = Voucher 30K | Chế độ Trưng bày = Bộ sưu tập riêng */}
            {featureFlags.canUseVouchers ? (
              <div
                onClick={() => onOpenPopup && onOpenPopup('voucher')}
                className="flex items-center sm:items-start gap-1.5 min-[375px]:gap-2 sm:gap-3 p-1.5 min-[375px]:p-2 sm:p-3.5 rounded-xl sm:rounded-2xl bg-white/75 dark:bg-[#262e38]/80 hover:bg-white/95 dark:hover:bg-[#2f3946]/90 backdrop-blur-md border border-white/90 dark:border-white/15 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_8px_20px_rgba(0,0,0,0.35)] shadow-2xs transition-all cursor-pointer hover:-translate-y-0.5 active:scale-98"
              >
                <div className="w-8 h-8 min-[375px]:w-9 min-[375px]:h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-rose-50/75 dark:bg-rose-950/60 flex items-center justify-center shrink-0">
                  <img src="/icons/clay/icon-gift-3d.webp" alt="Voucher 30K" className="w-6 h-6 sm:w-8 sm:h-8 object-contain" />
                </div>
                <div className="min-w-0">
                  <h4 className="font-bold text-slate-800 dark:text-white text-[11px] sm:text-sm leading-snug">
                    Voucher 30K
                  </h4>
                  <p className="text-[10px] sm:text-xs text-slate-500 dark:text-slate-300 mt-0.5 leading-snug">
                    Dùng mã VVFLORIE.
                  </p>
                </div>
              </div>
            ) : (
              <div
                onClick={() => {
                  if (featureFlags.canUseCollection) {
                    openPrivateCollection();
                  } else if (onOpenPopup) {
                    onOpenPopup('guarantee');
                  }
                }}
                className="flex items-center sm:items-start gap-1.5 min-[375px]:gap-2 sm:gap-3 p-1.5 min-[375px]:p-2 sm:p-3.5 rounded-xl sm:rounded-2xl bg-white/75 dark:bg-[#262e38]/80 hover:bg-white/95 dark:hover:bg-[#2f3946]/90 backdrop-blur-md border border-white/90 dark:border-white/15 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_8px_20px_rgba(0,0,0,0.35)] shadow-2xs transition-all cursor-pointer hover:-translate-y-0.5 active:scale-98"
              >
                <div className="w-7 h-7 min-[375px]:w-8 min-[375px]:h-8 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-rose-50/90 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 flex items-center justify-center shrink-0 border border-rose-200/80 dark:border-rose-400/25 shadow-2xs">
                  <img src="/icons/icon-heart-3d.png" alt="Bộ sưu tập" className="w-4 h-4 sm:w-6 sm:h-6 object-contain drop-shadow-xs" />
                </div>
                <div className="min-w-0">
                  <h4 className="font-bold text-slate-800 dark:text-white text-[11px] sm:text-sm leading-snug">
                    Bộ Sưu Tập Riêng
                  </h4>
                  <p className="text-[10px] sm:text-xs text-slate-500 dark:text-slate-300 mt-0.5 leading-snug">
                    Lưu mẫu yêu thích trên web.
                  </p>
                </div>
              </div>
            )}
          </div>

        {/* 2. MAIN UNIFIED FOOTER PANEL */}
        <div className="rounded-[22px] sm:rounded-[36px] glass-panel bg-gradient-to-br from-emerald-50/75 via-white/85 to-teal-50/65 dark:from-[#161b22]/65 dark:via-[#1a2029]/60 dark:to-[#13181f]/70 p-2.5 sm:p-6 md:p-8 space-y-3 sm:space-y-6 shadow-[0_20px_50px_rgba(0,0,0,0.06),inset_0_1.5px_1px_rgba(255,255,255,1)] dark:shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.20)] border border-emerald-100/90 dark:border-white/15">
          {(() => {
            const logoContent = (
              <>
                <img
                  src="/logo-vvflorielle-square.webp"
                  alt={settings.name || 'V&V Florielle'}
                  className="w-[114px] h-[114px] sm:w-[144px] sm:h-[144px] lg:w-[156px] lg:h-[156px] xl:w-[204px] xl:h-[204px] object-contain rounded-full mx-auto select-none drop-shadow-xs"
                />
                <p className="text-[9px] min-[375px]:text-[9.5px] sm:text-xs font-semibold text-slate-600 text-center leading-tight whitespace-nowrap">
                  Hoa Tươi • Hoa Sáp • Hoa Lụa
                </p>
              </>
            );

            const categoriesBlock = (
              <div className="flex flex-col justify-between h-full space-y-2.5 min-w-0">
                <div>
                  <div className="font-bold text-[11px] min-[375px]:text-xs sm:text-sm text-slate-900 flex items-center gap-1.5 mb-2 sm:mb-3">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                    <span>Danh Mục Hoa</span>
                  </div>
                  <ul className="space-y-1.5 sm:space-y-2 text-[10px] min-[375px]:text-[11px] sm:text-xs text-slate-600">
                    <li
                      onClick={() => {
                        setSelectedCategory('sinh-nhat');
                        setCurrentView('store');
                      }}
                      className="hover:text-emerald-700 cursor-pointer transition-colors flex items-center gap-1 min-[375px]:gap-1.5"
                    >
                      <span className="text-emerald-600 shrink-0">❖</span>
                      <span>Hoa Sinh Nhật</span>
                    </li>
                    <li
                      onClick={() => {
                        setSelectedCategory('tinh-yeu');
                        setCurrentView('store');
                      }}
                      className="hover:text-emerald-700 cursor-pointer transition-colors flex items-center gap-1 min-[375px]:gap-1.5"
                    >
                      <span className="text-emerald-600 shrink-0">❖</span>
                      <span>Hoa Tình Yêu</span>
                    </li>
                    <li
                      onClick={() => {
                        setSelectedCategory('chuc-mung');
                        setCurrentView('store');
                      }}
                      className="hover:text-emerald-700 cursor-pointer transition-colors flex items-center gap-1 min-[375px]:gap-1.5"
                    >
                      <span className="text-emerald-600 shrink-0">❖</span>
                      <span>Hoa Chúc Mừng</span>
                    </li>
                    <li
                      onClick={() => {
                        setSelectedCategory('all');
                        setCurrentView('catalog');
                      }}
                      className="hover:text-emerald-700 cursor-pointer transition-colors flex items-center gap-1 min-[375px]:gap-1.5 font-semibold text-emerald-800"
                    >
                      <span className="text-emerald-600 shrink-0">❖</span>
                      <span>Xem Tất Cả Mẫu Hoa</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-2 border-t border-slate-100/80 flex flex-wrap items-center gap-x-2.5 sm:gap-x-3 gap-y-1.5">
                  <button
                    type="button"
                    onClick={() => onOpenPopup && onOpenPopup('care')}
                    className="hover:text-emerald-700 cursor-pointer transition-colors text-emerald-700 font-semibold flex items-center gap-1 min-[375px]:gap-1.5 text-[10px] min-[375px]:text-[11px] sm:text-xs text-left"
                  >
                    <img src="/icons/clay/icon-book-open-3d.webp" alt="Cẩm nang" className="w-3.5 h-3.5 sm:w-4 sm:h-4 object-contain shrink-0" />
                    <span>Cẩm nang chăm hoa</span>
                  </button>
                  {featureFlags.canUseCollection && (
                    <button
                      type="button"
                      onClick={openPrivateCollection}
                      className="hover:text-rose-700 cursor-pointer transition-colors text-rose-600 font-semibold flex items-center gap-1 min-[375px]:gap-1.5 text-[10px] min-[375px]:text-[11px] sm:text-xs text-left"
                    >
                      <img src="/icons/icon-heart-3d.png" alt="Bộ sưu tập" className="w-3.5 h-3.5 sm:w-4 sm:h-4 object-contain shrink-0" />
                      <span>Bộ Sưu Tập</span>
                    </button>
                  )}
                </div>
              </div>
            );

            const contactBlock = (
              <div className={`flex flex-col justify-between h-full space-y-2.5 min-w-0 ${featureFlags.canUseCart ? 'text-center sm:text-left items-center sm:items-stretch' : 'text-left items-start'}`}>
                <div className="w-full">
                  <div className={`font-bold text-[11px] min-[375px]:text-xs sm:text-sm text-slate-900 flex items-center gap-1.5 mb-2 sm:mb-3 ${featureFlags.canUseCart ? 'justify-center sm:justify-start' : 'justify-start'}`}>
                    <span className="w-2 h-2 rounded-full bg-teal-500 shrink-0" />
                    <span>Thông Tin &amp; Liên Hệ</span>
                  </div>
                  <div className={`space-y-1.5 sm:space-y-2 text-[10px] min-[375px]:text-[10.5px] sm:text-xs text-slate-600 flex flex-col ${featureFlags.canUseCart ? 'items-center sm:items-start' : 'items-start'}`}>
                    <a
                      href={mapsHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-start gap-1.5 sm:gap-2 hover:text-emerald-700 transition-colors group ${featureFlags.canUseCart ? 'justify-center sm:justify-start' : 'justify-start'}`}
                      title="Mở chỉ đường trên Google Maps"
                    >
                      <img src="/icons/2d-clean/icon-map-pin-2d.webp" alt="Địa chỉ" className="w-3.5 h-3.5 sm:w-4 sm:h-4 object-contain shrink-0 mt-0.5" />
                      <span className="font-medium group-hover:underline leading-snug">{addressDisplay}</span>
                    </a>

                    <a
                      href={`tel:${cleanPhone}`}
                      className={`flex items-center gap-1.5 sm:gap-2 hover:text-emerald-700 transition-colors group ${featureFlags.canUseCart ? 'justify-center sm:justify-start' : 'justify-start'}`}
                      title="Nhấn để gọi Hotline"
                    >
                      <img src="/icons/2d-clean/icon-phone-2d.webp" alt="Hotline" className="w-3.5 h-3.5 sm:w-4 sm:h-4 object-contain shrink-0" />
                      <span className="leading-snug">
                        Hotline: <strong className="text-slate-900 font-mono whitespace-nowrap group-hover:text-emerald-700 group-hover:underline">{hotlineDisplay}</strong>
                      </span>
                    </a>

                    <a
                      href={zaloHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center gap-1.5 sm:gap-2 hover:text-sky-700 transition-colors group ${featureFlags.canUseCart ? 'justify-center sm:justify-start' : 'justify-start'}`}
                      title="Nhấn để nhắn Zalo"
                    >
                      <img src="/icons/social/zalo.svg" alt="Zalo" className="w-3.5 h-3.5 sm:w-4 sm:h-4 object-contain shrink-0" />
                      <span className="leading-snug">
                        Zalo: <strong className="text-sky-700 font-mono whitespace-nowrap group-hover:underline">{hotlineDisplay}</strong>
                      </span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setCurrentView('contact')}
                      className={`flex items-center gap-1.5 sm:gap-2 hover:text-emerald-700 transition-colors cursor-pointer ${featureFlags.canUseCart ? 'justify-center sm:justify-start text-center sm:text-left' : 'justify-start text-left'}`}
                      title="Xem trang Liên Hệ"
                    >
                      <img src="/icons/2d-clean/icon-clock-2d.webp" alt="Giờ mở cửa" className="w-3.5 h-3.5 sm:w-4 sm:h-4 object-contain shrink-0" />
                      <span className="leading-snug">
                        Giờ mở: <strong className="text-slate-800 whitespace-nowrap">{openingHoursDisplay}</strong>
                      </span>
                    </button>
                  </div>
                </div>

                {!featureFlags.canUseCart && (
                  <div className="w-full pt-2 border-t border-slate-100/80 text-[10px] min-[375px]:text-[11px] text-slate-500 text-left leading-snug">
                    Xem mẫu &amp; lưu vào Bộ sưu tập cá nhân
                  </div>
                )}
              </div>
            );

            const vietQrBlock = (
              <div className="space-y-2.5 flex flex-col justify-between h-full">
                <div>
                  <div className="font-bold text-xs sm:text-sm text-slate-900 flex items-center justify-between gap-1">
                    <span className="flex items-center gap-1.5 truncate">
                      <img src="/icons/clay/icon-qr-3d.webp" alt="VietQR" className="w-5 h-5 object-contain shrink-0" />
                      <span className="truncate">Quét VietQR</span>
                    </span>
                    <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full shrink-0">
                      {settings.depositRate || 50}% Cọc
                    </span>
                  </div>
                  <div className="space-y-1 text-[11px] sm:text-xs mt-2.5">
                    <div className="truncate">
                      Ngân hàng: <strong className="text-slate-800">{settings.bankName}</strong>
                    </div>
                    <div className="truncate">
                      STK:{' '}
                      <strong className="text-emerald-700 font-mono text-xs sm:text-sm font-black">
                        {settings.bankAccount}
                      </strong>
                    </div>
                    <div className="truncate">
                      Chủ TK: <strong className="text-slate-800">{settings.bankHolder}</strong>
                    </div>
                  </div>
                </div>

                <div className="text-[11px] text-slate-500 pt-2 border-t border-slate-100/80 flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-1">
                    <span>Cú pháp:</span>
                    <span className="font-mono bg-white px-2 py-0.5 rounded border border-slate-200 text-emerald-800 font-bold truncate">
                      VVF [Mã]
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenPopup && onOpenPopup('policy')}
                    className="text-left text-[11px] text-emerald-700 hover:text-emerald-900 font-bold flex items-center gap-1 cursor-pointer hover:underline transition-colors"
                  >
                    <img src="/icons/clay/icon-book-open-3d.webp" alt="Quy định" className="w-4 h-4 object-contain shrink-0" />
                    <span>Quy định cọc &amp; hoàn hủy ↗</span>
                  </button>
                </div>
              </div>
            );

            return (
              <>
                {/* MOBILE & TABLET (< lg) */}
                {featureFlags.canUseCart ? (
                  /* Chế độ Bán hàng (4 khối): Hàng 1 = Logo vuông + Danh mục | Hàng 2 = Thông Tin & Liên Hệ + VietQR */
                  <div className="lg:hidden space-y-2.5 sm:space-y-4 text-xs sm:text-sm">
                    <div className="flex items-center sm:items-stretch gap-2.5 sm:gap-4">
                      <div className="w-[154px] h-[154px] sm:w-[196px] sm:h-[196px] aspect-square shrink-0 rounded-2xl bg-white/85 dark:bg-[#262e38]/80 hover:bg-white/95 dark:hover:bg-[#2f3946]/90 backdrop-blur-md border border-white/90 dark:border-white/15 px-2 py-2 sm:p-3 shadow-2xs transition-colors flex flex-col items-center justify-center text-center gap-1 sm:gap-1.5">
                        {logoContent}
                      </div>
                      <div className="flex-1 min-w-0 rounded-2xl bg-white/85 dark:bg-[#262e38]/80 hover:bg-white/95 dark:hover:bg-[#2f3946]/90 backdrop-blur-md border border-white/90 dark:border-white/15 p-3 sm:p-5 shadow-2xs transition-colors">
                        {categoriesBlock}
                      </div>
                    </div>

                    <div className="rounded-2xl bg-white/85 dark:bg-[#262e38]/80 hover:bg-white/95 dark:hover:bg-[#2f3946]/90 backdrop-blur-md border border-white/90 dark:border-white/15 p-3.5 sm:p-5 shadow-2xs transition-colors grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 items-start">
                      {contactBlock}
                      <div className="pt-3 sm:pt-0 sm:border-l sm:border-slate-200/70 dark:sm:border-white/10 sm:pl-6">
                        {vietQrBlock}
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Chế độ Trưng bày (3 khối): Hàng 1 = 1 khung Logo vuông căn giữa | Hàng 2 = 1 khung gộp 2 cột song song */
                  <div className="lg:hidden space-y-2.5 sm:space-y-4 text-xs sm:text-sm">
                    <div className="flex justify-center">
                      <div className="w-[154px] h-[154px] sm:w-[196px] sm:h-[196px] aspect-square shrink-0 rounded-2xl bg-white/85 dark:bg-[#262e38]/80 hover:bg-white/95 dark:hover:bg-[#2f3946]/90 backdrop-blur-md border border-white/90 dark:border-white/15 px-2 py-2 sm:p-3 shadow-2xs transition-colors flex flex-col items-center justify-center text-center gap-1 sm:gap-1.5">
                        {logoContent}
                      </div>
                    </div>

                    <div className="rounded-2xl bg-white/85 dark:bg-[#262e38]/80 hover:bg-white/95 dark:hover:bg-[#2f3946]/90 backdrop-blur-md border border-white/90 dark:border-white/15 p-2.5 min-[375px]:p-3 sm:p-5 shadow-2xs transition-colors grid grid-cols-2 gap-2.5 min-[375px]:gap-3 sm:gap-6 items-stretch">
                      {categoriesBlock}
                      <div className="border-l border-slate-200/70 dark:border-white/10 pl-2.5 min-[375px]:pl-3 sm:pl-6 h-full min-w-0">
                        {contactBlock}
                      </div>
                    </div>
                  </div>
                )}

                {/* DESKTOP (>= lg): Giữ nguyên bố cục chuẩn ban đầu */}
                <div className="hidden lg:grid lg:grid-cols-12 gap-5 text-sm items-stretch">
                  <div className="lg:col-span-3 rounded-2xl bg-white/85 dark:bg-[#262e38]/80 hover:bg-white/95 dark:hover:bg-[#2f3946]/90 backdrop-blur-md border border-white/90 dark:border-white/15 p-4 shadow-2xs transition-colors flex flex-col items-center justify-center text-center gap-2 aspect-square">
                    {logoContent}
                  </div>
                  <div className={`${featureFlags.canUseCart ? 'lg:col-span-6' : 'lg:col-span-9'} rounded-2xl bg-white/85 dark:bg-[#262e38]/80 hover:bg-white/95 dark:hover:bg-[#2f3946]/90 backdrop-blur-md border border-white/90 dark:border-white/15 p-6 shadow-2xs transition-colors grid grid-cols-2 gap-6 items-start`}>
                    {categoriesBlock}
                    <div className="border-l border-slate-200/70 dark:border-white/10 pl-6 h-full">
                      {contactBlock}
                    </div>
                  </div>
                  {featureFlags.canUseCart && (
                    <div className="lg:col-span-3 rounded-2xl bg-white/85 dark:bg-[#262e38]/80 hover:bg-white/95 dark:hover:bg-[#2f3946]/90 backdrop-blur-md border border-white/90 dark:border-white/15 p-5 shadow-2xs transition-colors">
                      {vietQrBlock}
                    </div>
                  )}
                </div>
              </>
            );
          })()}

          {/* 3. BOTTOM COPYRIGHT & SHORTENED POLICY LINKS (2 rows Mobile/Tablet, 1 row Desktop) */}
          <div className="pt-2.5 sm:pt-4 border-t border-white/80 flex flex-col lg:flex-row items-center justify-between text-[10px] sm:text-xs text-slate-500 gap-1.5 lg:gap-4 text-center lg:text-left">
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-1.5 gap-y-0.5 text-[10px] sm:text-[11px] font-medium">
              <span>© {new Date().getFullYear()} {settings.name || 'V&V Florielle'}</span>
              <span>•</span>
              <span>Hoa Tươi • Hoa Sáp • Hoa Lụa</span>
              {settings.businessOwnerInfo && (
                <>
                  <span>•</span>
                  <span className="text-slate-600 font-semibold">{settings.businessOwnerInfo}</span>
                </>
              )}
              {!featureFlags.isCatalogueMode && settings.bctVerifiedBadgeUrl && (
                <a
                  href={settings.bctVerifiedBadgeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-sky-600 text-white text-[9px] font-bold shadow-xs hover:bg-sky-700 transition-colors"
                >
                  <img src="/icons/clay/icon-shield-3d.webp" alt="" className="w-3.5 h-3.5 object-contain" />
                  <span>Đã Thông Báo BCT</span>
                </a>
              )}
            </div>

            <div className="flex items-center flex-wrap justify-center lg:justify-end gap-x-2.5 gap-y-1 text-[10px] sm:text-[11px] text-slate-600 font-semibold shrink-0">
              <button
                type="button"
                onClick={() => onOpenPopup && onOpenPopup('policy')}
                className="hover:text-emerald-700 hover:underline cursor-pointer transition-colors"
              >
                {featureFlags.canUseCart ? 'Bảo Mật & Mua Hàng' : 'Chính Sách Bảo Mật'}
              </button>
              {featureFlags.canUseCart && (
                <>
                  <span className="text-slate-300">•</span>
                  <button
                    type="button"
                    onClick={() => onOpenPopup && onOpenPopup('shipping')}
                    className="hover:text-emerald-700 hover:underline cursor-pointer transition-colors"
                  >
                    Chính Sách Giao Hàng
                  </button>
                </>
              )}
              <span className="text-slate-300">•</span>
              <button
                type="button"
                onClick={() => onOpenPopup && onOpenPopup('guarantee')}
                className="hover:text-emerald-700 hover:underline cursor-pointer transition-colors"
              >
                {featureFlags.canUseCart ? 'Bảo Hành Hoa 2H' : 'Cam Kết Chất Lượng'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
