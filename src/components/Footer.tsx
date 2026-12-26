import React from 'react';
import { useStore } from '../context/StoreContext';
import {
  PhoneCall,
  MapPin,
  Clock,
  ShieldCheck,
  QrCode,
  Droplets,
  FileText,
  MessageCircle,
  Heart
} from 'lucide-react';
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
    <footer className="mt-4 pb-24 md:pb-10 text-slate-600 select-none">
      <div className="w-full max-w-7xl mx-auto px-2 sm:px-6">
        <div className="rounded-[22px] sm:rounded-[36px] glass-nav-luminous p-2.5 sm:p-6 md:p-8 space-y-3 sm:space-y-6 shadow-[0_20px_50px_rgba(0,0,0,0.06),inset_0_1.5px_1px_rgba(255,255,255,1)] border border-white/80">
          {/* 1. TOP 4 COMMITMENT FEATURE CARDS */}
          <div className="grid grid-cols-2 min-[440px]:grid-cols-4 gap-1.5 sm:gap-3.5 md:gap-4">
            {/* Card 1: Khu Vực / Giao Hỏa Tốc */}
            <div
              onClick={() => onOpenPopup && onOpenPopup('locations')}
              className="flex items-center sm:items-start gap-1.5 min-[375px]:gap-2 sm:gap-3 p-1.5 min-[375px]:p-2 sm:p-3.5 rounded-xl sm:rounded-2xl bg-white/75 hover:bg-white/95 backdrop-blur-md border border-white/90 shadow-2xs transition-all cursor-pointer hover:-translate-y-0.5 active:scale-98"
            >
              <div className="w-7 h-7 min-[375px]:w-8 min-[375px]:h-8 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-gradient-to-br from-emerald-100/80 via-white/75 to-teal-50/70 flex items-center justify-center shrink-0 border border-white/95 shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.95),0_4px_12px_rgba(5,150,105,0.12)]">
                <img src="/icons/2d/icon-truck-florielle-2d.webp" alt="Khu vực phục vụ" className="w-5 h-5 sm:w-7 sm:h-7 object-contain" />
              </div>
              <div className="min-w-0">
                <h4 className="font-bold text-slate-800 text-[10px] min-[375px]:text-[11px] sm:text-sm leading-tight truncate">
                  {featureFlags.canUseCart ? 'Giao Hoả Tốc 15P' : 'Khu Vực Hà Nội'}
                </h4>
                <p className="text-[8.5px] min-[375px]:text-[9.5px] sm:text-xs text-slate-500 mt-0.5 truncate leading-relaxed">
                  {featureFlags.canUseCart ? '15P nội & 60P ngoại thành HN.' : addressDisplay}
                </p>
              </div>
            </div>

            {/* Card 2: Hoa Tuyển Chọn (Dùng luôn icon Danh Mục Hoa) */}
            <div
              onClick={() => onOpenPopup && onOpenPopup('guarantee')}
              className="flex items-center sm:items-start gap-1.5 min-[375px]:gap-2 sm:gap-3 p-1.5 min-[375px]:p-2 sm:p-3.5 rounded-xl sm:rounded-2xl bg-white/75 hover:bg-white/95 backdrop-blur-md border border-white/90 shadow-2xs transition-all cursor-pointer hover:-translate-y-0.5 active:scale-98"
            >
              <div className="w-7 h-7 min-[375px]:w-8 min-[375px]:h-8 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-gradient-to-br from-rose-100/80 via-white/75 to-pink-50/70 flex items-center justify-center shrink-0 border border-white/95 shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.95),0_4px_12px_rgba(225,29,72,0.12)]">
                <img src="/icons/2d/icon-catalog-flower-2d.webp" alt="Hoa tuyển chọn cao cấp" className="w-5 h-5 sm:w-7 sm:h-7 object-contain" />
              </div>
              <div className="min-w-0">
                <h4 className="font-bold text-slate-800 text-[10px] min-[375px]:text-[11px] sm:text-sm leading-tight truncate">
                  Hoa Tuyển Chọn Cao Cấp
                </h4>
                <p className="text-[8.5px] min-[375px]:text-[9.5px] sm:text-xs text-slate-500 mt-0.5 truncate leading-relaxed">
                  {featureFlags.canUseCart ? 'Hoa tươi, sáp & lụa đổi trả 2h.' : 'Hoa tươi, sáp thơm & lụa cao cấp.'}
                </p>
              </div>
            </div>

            {/* Card 3: Chụp Ảnh Trước Khi Giao */}
            <div
              onClick={() => onOpenPopup && onOpenPopup('guarantee')}
              className="flex items-center sm:items-start gap-1.5 min-[375px]:gap-2 sm:gap-3 p-1.5 min-[375px]:p-2 sm:p-3.5 rounded-xl sm:rounded-2xl bg-white/75 hover:bg-white/95 backdrop-blur-md border border-white/90 shadow-2xs transition-all cursor-pointer hover:-translate-y-0.5 active:scale-98"
            >
              <div className="w-7 h-7 min-[375px]:w-8 min-[375px]:h-8 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-gradient-to-br from-amber-100/80 via-white/75 to-yellow-50/70 flex items-center justify-center shrink-0 border border-white/95 shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.95),0_4px_12px_rgba(245,158,11,0.12)]">
                <img src="/icons/2d/icon-shield-2d.webp" alt="Chụp ảnh Zalo" className="w-5 h-5 sm:w-7 sm:h-7 object-contain" />
              </div>
              <div className="min-w-0">
                <h4 className="font-bold text-slate-800 text-[10px] min-[375px]:text-[11px] sm:text-sm leading-tight truncate">
                  Chụp Ảnh Zalo
                </h4>
                <p className="text-[8.5px] min-[375px]:text-[9.5px] sm:text-xs text-slate-500 mt-0.5 truncate leading-relaxed">
                  Duyệt ảnh thật trước khi giao.
                </p>
              </div>
            </div>

            {/* Card 4: Chế độ Bán hàng = Voucher 30K | Chế độ Trưng bày = Bộ sưu tập riêng */}
            {featureFlags.canUseVouchers ? (
              <div
                onClick={() => onOpenPopup && onOpenPopup('voucher')}
                className="flex items-center sm:items-start gap-1.5 min-[375px]:gap-2 sm:gap-3 p-1.5 min-[375px]:p-2 sm:p-3.5 rounded-xl sm:rounded-2xl bg-white/75 hover:bg-white/95 backdrop-blur-md border border-white/90 shadow-2xs transition-all cursor-pointer hover:-translate-y-0.5 active:scale-98"
              >
                <div className="w-7 h-7 min-[375px]:w-8 min-[375px]:h-8 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-gradient-to-br from-rose-100/80 via-white/75 to-amber-50/70 flex items-center justify-center shrink-0 border border-white/95 shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.95),0_4px_12px_rgba(244,63,94,0.12)]">
                  <img src="/icons/2d/icon-gift-2d.webp" alt="Voucher 30K" className="w-5 h-5 sm:w-7 sm:h-7 object-contain" />
                </div>
                <div className="min-w-0">
                  <h4 className="font-bold text-slate-800 text-[10px] min-[375px]:text-[11px] sm:text-sm leading-tight truncate">
                    Voucher 30K
                  </h4>
                  <p className="text-[8.5px] min-[375px]:text-[9.5px] sm:text-xs text-slate-500 mt-0.5 truncate leading-relaxed">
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
                className="flex items-center sm:items-start gap-1.5 min-[375px]:gap-2 sm:gap-3 p-1.5 min-[375px]:p-2 sm:p-3.5 rounded-xl sm:rounded-2xl bg-white/75 hover:bg-white/95 backdrop-blur-md border border-white/90 shadow-2xs transition-all cursor-pointer hover:-translate-y-0.5 active:scale-98"
              >
                <div className="w-7 h-7 min-[375px]:w-8 min-[375px]:h-8 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-rose-50/90 text-rose-700 flex items-center justify-center shrink-0 border border-rose-200/80 shadow-2xs">
                  <img src="/icons/icon-heart-3d.png" alt="Bộ sưu tập" className="w-4 h-4 sm:w-6 sm:h-6 object-contain drop-shadow-xs" />
                </div>
                <div className="min-w-0">
                  <h4 className="font-bold text-slate-800 text-[10px] min-[375px]:text-[11px] sm:text-sm leading-tight truncate">
                    Bộ Sưu Tập Riêng
                  </h4>
                  <p className="text-[8.5px] min-[375px]:text-[9.5px] sm:text-xs text-slate-500 mt-0.5 truncate leading-relaxed">
                    Lưu mẫu yêu thích trên web.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* 2. MAIN UNIFIED FOOTER GRID (Đồng bộ hoàn toàn Trưng bày & Bán hàng) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 sm:gap-4 md:gap-5 text-xs sm:text-sm items-stretch">
            {/* KHUNG 1: Ô Vuông Logo Căn Giữa Tuyệt Đối (Bỏ tên lặp lại, chỉ giữ Logo + mô tả ngành hàng) */}
            <div
              className={`${
                featureFlags.canUseCart ? 'md:col-span-3' : 'md:col-span-4 lg:col-span-3'
              } rounded-2xl bg-white/65 hover:bg-white/80 backdrop-blur-md border border-white/85 p-3 sm:p-5 shadow-2xs transition-colors flex flex-col items-center justify-center text-center gap-2 sm:gap-2.5 md:aspect-square`}
            >
              <img
                src="/logo-vvflorielle-square.webp"
                alt={settings.name || 'V&V Florielle'}
                className="w-24 h-24 sm:w-32 sm:h-32 md:w-36 md:h-36 object-contain rounded-full mx-auto select-none drop-shadow-xs"
              />
              <p className="text-[11px] sm:text-xs font-semibold text-slate-600 text-center leading-snug max-w-[200px] mx-auto">
                Hoa Tươi • Hoa Sáp • Hoa Lụa
              </p>
            </div>

            {/* KHUNG 2: Chia 2 Cột Rõ Ràng (Danh Mục Hoa | Thông Tin & Liên Hệ Bấm Trỏ Tới Đích) */}
            <div
              className={`${
                featureFlags.canUseCart ? 'md:col-span-6' : 'md:col-span-8 lg:col-span-9'
              } rounded-2xl bg-white/65 hover:bg-white/80 backdrop-blur-md border border-white/85 p-3.5 sm:p-5 md:p-6 shadow-2xs transition-colors grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 items-start`}
            >
              {/* Cột 1: Danh Mục Hoa Thật */}
              <div className="flex flex-col justify-between h-full space-y-2.5">
                <div>
                  <div className="font-bold text-xs sm:text-sm text-slate-900 flex items-center gap-1.5 mb-2 sm:mb-3">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                    <span>Danh Mục Hoa</span>
                  </div>
                  <ul className="space-y-1.5 sm:space-y-2 text-[11px] sm:text-xs text-slate-600">
                    <li
                      onClick={() => {
                        setSelectedCategory('sinh-nhat');
                        setCurrentView('store');
                      }}
                      className="hover:text-emerald-700 cursor-pointer transition-colors flex items-center gap-1.5"
                    >
                      <span className="text-emerald-600 shrink-0">❖</span>
                      <span>Hoa Sinh Nhật</span>
                    </li>
                    <li
                      onClick={() => {
                        setSelectedCategory('tinh-yeu');
                        setCurrentView('store');
                      }}
                      className="hover:text-emerald-700 cursor-pointer transition-colors flex items-center gap-1.5"
                    >
                      <span className="text-emerald-600 shrink-0">❖</span>
                      <span>Hoa Tình Yêu</span>
                    </li>
                    <li
                      onClick={() => {
                        setSelectedCategory('chuc-mung');
                        setCurrentView('store');
                      }}
                      className="hover:text-emerald-700 cursor-pointer transition-colors flex items-center gap-1.5"
                    >
                      <span className="text-emerald-600 shrink-0">❖</span>
                      <span>Hoa Chúc Mừng</span>
                    </li>
                    <li
                      onClick={() => {
                        setSelectedCategory('all');
                        setCurrentView('catalog');
                      }}
                      className="hover:text-emerald-700 cursor-pointer transition-colors flex items-center gap-1.5 font-semibold text-emerald-800"
                    >
                      <span className="text-emerald-600 shrink-0">❖</span>
                      <span>Xem Tất Cả Mẫu Hoa</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-2 border-t border-slate-100/80 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenPopup && onOpenPopup('care')}
                    className="hover:text-emerald-700 cursor-pointer transition-colors text-emerald-700 font-semibold flex items-center gap-1 text-[11px] sm:text-xs"
                  >
                    <img src="/icons/2d/icon-book-open-2d.webp" alt="Cẩm nang" className="w-4 h-4 object-contain shrink-0" />
                    <span>Cẩm nang chăm hoa</span>
                  </button>
                  {featureFlags.canUseCollection && (
                    <button
                      type="button"
                      onClick={openPrivateCollection}
                      className="hover:text-rose-700 cursor-pointer transition-colors text-rose-600 font-semibold flex items-center gap-1 text-[11px] sm:text-xs"
                    >
                      <Heart className="w-3.5 h-3.5 shrink-0" />
                      <span>Bộ Sưu Tập</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Cột 2: Thông Tin & Liên Hệ (Hiển thị đầy đủ + Nhấn trỏ thẳng Maps / Gọi / Zalo / Liên hệ) */}
              <div className="flex flex-col justify-between h-full space-y-2.5 sm:border-l sm:border-slate-200/70 sm:pl-6">
                <div>
                  <div className="font-bold text-xs sm:text-sm text-slate-900 flex items-center gap-1.5 mb-2 sm:mb-3">
                    <span className="w-2 h-2 rounded-full bg-teal-500 shrink-0" />
                    <span>Thông Tin &amp; Liên Hệ</span>
                  </div>
                  <div className="space-y-2 text-[11px] sm:text-xs text-slate-600">
                    <a
                      href={mapsHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-2 hover:text-emerald-700 transition-colors group"
                      title="Mở chỉ đường trên Google Maps"
                    >
                      <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="font-medium group-hover:underline leading-snug">{addressDisplay}</span>
                    </a>

                    <a
                      href={`tel:${cleanPhone}`}
                      className="flex items-center gap-2 hover:text-emerald-700 transition-colors group"
                      title="Nhấn để gọi Hotline"
                    >
                      <PhoneCall className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>
                        Hotline: <strong className="text-slate-900 font-mono group-hover:text-emerald-700 group-hover:underline">{hotlineDisplay}</strong>
                      </span>
                    </a>

                    <a
                      href={zaloHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 hover:text-sky-700 transition-colors group"
                      title="Nhấn để nhắn Zalo"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                      <span>
                        Zalo: <strong className="text-sky-700 font-mono group-hover:underline">{hotlineDisplay}</strong>
                      </span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setCurrentView('contact')}
                      className="flex items-center gap-2 hover:text-emerald-700 transition-colors text-left cursor-pointer"
                      title="Xem trang Liên Hệ"
                    >
                      <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      <span>
                        Giờ mở cửa: <strong className="text-slate-800">{openingHoursDisplay}</strong>
                      </span>
                    </button>
                  </div>
                </div>

                {!featureFlags.canUseCart && (
                  <div className="pt-2 border-t border-slate-100/80 text-[11px] text-slate-500">
                    Xem mẫu &amp; lưu vào Bộ sưu tập cá nhân
                  </div>
                )}
              </div>
            </div>

            {/* KHUNG 3 (Chỉ hiện thêm ở Chế độ Bán hàng): Quét VietQR & Quy định cọc */}
            {featureFlags.canUseCart && (
              <div className="md:col-span-3 rounded-2xl bg-white/65 hover:bg-white/80 backdrop-blur-md border border-white/85 p-3.5 sm:p-5 shadow-2xs space-y-2.5 transition-colors flex flex-col justify-between">
                <div>
                  <div className="font-bold text-xs sm:text-sm text-slate-900 flex items-center justify-between gap-1">
                    <span className="flex items-center gap-1.5 truncate">
                      <QrCode className="w-4 h-4 text-emerald-600 shrink-0" />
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
                    <FileText className="w-3.5 h-3.5 shrink-0" />
                    <span>Quy định cọc &amp; hoàn hủy ↗</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* 3. BOTTOM COPYRIGHT & SHORTENED POLICY LINKS */}
          <div className="pt-2 sm:pt-4 border-t border-white/80 flex flex-col md:flex-row items-center justify-between text-[8.5px] min-[375px]:text-[9.5px] sm:text-xs text-slate-400 gap-1.5 sm:gap-2 text-center md:text-left">
            <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2">
              <div className="truncate">
                © {new Date().getFullYear()} {settings.name}. All rights reserved.
              </div>
              <span className="hidden sm:inline">•</span>
              <div className="flex items-center flex-wrap gap-2 text-[8px] min-[375px]:text-[9px] sm:text-[11px] text-slate-500 font-medium shrink-0">
                <span>V&amp;V Florielle</span>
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
                    <ShieldCheck className="w-3 h-3" />
                    <span>Đã Thông Báo BCT</span>
                  </a>
                )}
              </div>
            </div>

            <div className="flex items-center flex-wrap justify-center gap-2 sm:gap-3 text-[8px] min-[375px]:text-[9px] sm:text-[11px] text-slate-600 font-semibold shrink-0">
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
