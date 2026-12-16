import React from 'react';
import { useStore } from '../context/StoreContext';
import {
  PhoneCall,
  MapPin,
  Clock,
  ShieldCheck,
  Truck,
  HeartHandshake,
  QrCode,
  Gift,
  Droplets,
  FileText
} from 'lucide-react';
import { PopupType } from './InfoPopups';

interface FooterProps {
  onOpenPopup?: (type: PopupType) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPopup }) => {
  const { settings, setSelectedCategory, setCurrentView, featureFlags } = useStore();
  const zaloHref = `https://zalo.me/${(settings.hotline || '').replace(/[^0-9]/g, '')}`;

  return (
    <footer className="mt-4 pb-24 md:pb-10 text-slate-600 select-none">
      <div className="w-full max-w-7xl mx-auto px-2 sm:px-6">
        {/* UNIFIED RESPONSIVE FOOTER: Identical 3-Column Studio Layout preserved across Mobile & Desktop */}
        <div className="rounded-[22px] sm:rounded-[36px] glass-nav-luminous p-2.5 sm:p-6 md:p-8 space-y-2.5 sm:space-y-6 shadow-[0_20px_50px_rgba(0,0,0,0.06),inset_0_1.5px_1px_rgba(255,255,255,1)] border border-white/80">
          
          {/* 1. TOP 4 COMMITMENT FEATURE CARDS (Compact row matching Desktop) */}
          <div className="grid grid-cols-2 min-[440px]:grid-cols-4 gap-1.5 sm:gap-3.5 md:gap-4">
            {/* Card 1: Giao Hỏa Tốc */}
            <div
              onClick={() => onOpenPopup && onOpenPopup('locations')}
              className="flex items-center sm:items-start gap-1.5 min-[375px]:gap-2 sm:gap-3 p-1.5 min-[375px]:p-2 sm:p-3.5 rounded-xl sm:rounded-2xl bg-white/70 hover:bg-white/90 backdrop-blur-md border border-white/90 shadow-2xs transition-all cursor-pointer hover:-translate-y-0.5 active:scale-98"
            >
              <div className="w-6 h-6 min-[375px]:w-7 min-[375px]:h-7 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-emerald-50/90 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-200/80 shadow-2xs">
                <img src="/icons/icon-truck-3d.png" alt="Giao hỏa tốc" className="w-4 h-4 sm:w-6 sm:h-6 object-contain drop-shadow-xs" />
              </div>
              <div className="min-w-0">
                <h4 className="font-bold text-slate-800 text-[10px] min-[375px]:text-[11px] sm:text-sm leading-tight truncate">
                  {featureFlags.canUseCart ? 'Giao Hoả Tốc 15P' : 'Khu Vực Hà Nội'}
                </h4>
                <p className="text-[8.5px] min-[375px]:text-[9.5px] sm:text-xs text-slate-500 mt-0.5 truncate leading-relaxed">
                  {featureFlags.canUseCart ? '15P nội & 60P ngoại thành HN.' : 'Quận Cầu Giấy, TP. Hà Nội.'}
                </p>
              </div>
            </div>

            {/* Card 2: Hoa Tuyển Chọn Thượng Hạng */}
            <div
              onClick={() => onOpenPopup && onOpenPopup('guarantee')}
              className="flex items-center sm:items-start gap-1.5 min-[375px]:gap-2 sm:gap-3 p-1.5 min-[375px]:p-2 sm:p-3.5 rounded-xl sm:rounded-2xl bg-white/70 hover:bg-white/90 backdrop-blur-md border border-white/90 shadow-2xs transition-all cursor-pointer hover:-translate-y-0.5 active:scale-98"
            >
              <div className="w-6 h-6 min-[375px]:w-7 min-[375px]:h-7 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-rose-50/90 text-rose-700 flex items-center justify-center shrink-0 border border-rose-200/80 shadow-2xs">
                <img src="/icons/icon-heart-3d.png" alt="Hoa tuyển chọn thượng hạng" className="w-4 h-4 sm:w-6 sm:h-6 object-contain drop-shadow-xs" />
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
              className="flex items-center sm:items-start gap-1.5 min-[375px]:gap-2 sm:gap-3 p-1.5 min-[375px]:p-2 sm:p-3.5 rounded-xl sm:rounded-2xl bg-white/70 hover:bg-white/90 backdrop-blur-md border border-white/90 shadow-2xs transition-all cursor-pointer hover:-translate-y-0.5 active:scale-98"
            >
              <div className="w-6 h-6 min-[375px]:w-7 min-[375px]:h-7 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-amber-50/90 text-amber-700 flex items-center justify-center shrink-0 border border-amber-200/80 shadow-2xs">
                <img src="/icons/icon-shield-3d.png" alt="Chụp ảnh Zalo" className="w-4 h-4 sm:w-6 sm:h-6 object-contain drop-shadow-xs" />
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

            {/* Card 4: Chế độ Bán hàng = Voucher 30K | Chế độ Trưng bày = Bộ sưu tập mẫu hoa */}
            {featureFlags.canUseVouchers ? (
            <div
              onClick={() => onOpenPopup && onOpenPopup('voucher')}
              className="flex items-center sm:items-start gap-1.5 min-[375px]:gap-2 sm:gap-3 p-1.5 min-[375px]:p-2 sm:p-3.5 rounded-xl sm:rounded-2xl bg-white/70 hover:bg-white/90 backdrop-blur-md border border-white/90 shadow-2xs transition-all cursor-pointer hover:-translate-y-0.5 active:scale-98"
            >
              <div className="w-6 h-6 min-[375px]:w-7 min-[375px]:h-7 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-purple-50/90 text-purple-700 flex items-center justify-center shrink-0 border border-purple-200/80 shadow-2xs">
                <img src="/icons/icon-gift-3d.png" alt="Voucher 30K" className="w-4 h-4 sm:w-6 sm:h-6 object-contain drop-shadow-xs" />
              </div>
              <div className="min-w-0">
                <h4 className="font-bold text-slate-800 text-[10px] min-[375px]:text-[11px] sm:text-sm leading-tight truncate">
                  Voucher 30K
                </h4>
                <p className="text-[8.5px] min-[375px]:text-[9.5px] sm:text-xs text-slate-500 mt-0.5 truncate leading-relaxed">
                  Mã FREESHIP30K tặng bạn mới.
                </p>
              </div>
            </div>
            ) : (
            <div
              onClick={() => {
                if (featureFlags.canUseAccounts) {
                  setCurrentView('customer');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                } else if (onOpenPopup) {
                  onOpenPopup('guarantee');
                }
              }}
              className="flex items-center sm:items-start gap-1.5 min-[375px]:gap-2 sm:gap-3 p-1.5 min-[375px]:p-2 sm:p-3.5 rounded-xl sm:rounded-2xl bg-white/70 hover:bg-white/90 backdrop-blur-md border border-white/90 shadow-2xs transition-all cursor-pointer hover:-translate-y-0.5 active:scale-98"
            >
              <div className="w-6 h-6 min-[375px]:w-7 min-[375px]:h-7 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-rose-50/90 text-rose-700 flex items-center justify-center shrink-0 border border-rose-200/80 shadow-2xs">
                <img src="/icons/icon-heart-3d.png" alt="Bộ sưu tập" className="w-4 h-4 sm:w-6 sm:h-6 object-contain drop-shadow-xs" />
              </div>
              <div className="min-w-0">
                <h4 className="font-bold text-slate-800 text-[10px] min-[375px]:text-[11px] sm:text-sm leading-tight truncate">
                  Bộ Sưu Tập Riêng
                </h4>
                <p className="text-[8.5px] min-[375px]:text-[9.5px] sm:text-xs text-slate-500 mt-0.5 truncate leading-relaxed">
                  Lưu mẫu hoa vào tài khoản.
                </p>
              </div>
            </div>
            )}
          </div>

          {/* 2. THREE CONTENT CARDS: Giữ nguyên cấu trúc 3 cột như desktop, thu nhỏ gọn gàng chuẩn Phototiinlove */}
          <div className="grid grid-cols-3 gap-1.5 sm:gap-4 md:gap-5 text-xs sm:text-sm">
            {/* Card 1: Khung Thông Tin Tiệm Hoa */}
            <div className="rounded-xl sm:rounded-2xl bg-white/60 hover:bg-white/75 backdrop-blur-md border border-white/80 p-2 sm:p-5 shadow-2xs space-y-1.5 sm:space-y-3 transition-colors flex flex-col justify-between">
              <div>
                <img
                  src={settings.logoVerticalUrl || settings.logoHorizontalUrl || '/logo-vvflorielle-horizontal.webp'}
                  alt={settings.name || "V&V Florielle"}
                  className="h-5 min-[375px]:h-6 sm:h-9 w-auto object-contain mb-1"
                />
                <div className="font-black text-[10px] min-[375px]:text-[11.5px] sm:text-base text-slate-900 tracking-tight flex items-center gap-1">
                  <span className="truncate">{settings.name}</span>
                </div>
                <p className="text-[8px] min-[375px]:text-[9px] sm:text-xs text-slate-500 leading-tight mt-0.5 line-clamp-2">
                  {featureFlags.canUseCart
                    ? `${settings.slogan}. Tiệm hoa nghệ thuật thiết kế cao cấp Hà Nội.`
                    : 'Hoa Nghệ Thuật & Thiết Kế Hoa (Hoa Tươi • Hoa Sáp • Hoa Lụa).'}
                </p>
              </div>

              <div className="space-y-1 sm:space-y-2 text-[8px] min-[375px]:text-[9px] sm:text-xs pt-1 sm:pt-2 border-t border-slate-100/80">
                <div
                  onClick={() => setCurrentView('contact')}
                  className="flex items-center gap-1 cursor-pointer hover:text-emerald-700 transition-colors truncate"
                  title={featureFlags.canUseCart ? settings.address : 'Quận Cầu Giấy, TP. Hà Nội'}
                >
                  <MapPin className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-emerald-600 shrink-0" />
                  <span className="truncate">
                    {featureFlags.canUseCart ? (settings.address || 'Quận Cầu Giấy, TP. Hà Nội') : 'Quận Cầu Giấy, TP. Hà Nội'}
                  </span>
                </div>
                <div className="flex items-center gap-1 truncate">
                  <PhoneCall className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-emerald-600 shrink-0" />
                  <a
                    href={`tel:${settings.hotline.replace(/[^0-9]/g, '')}`}
                    className="text-slate-900 font-bold hover:text-emerald-700 hover:underline truncate"
                  >
                    {settings.hotline}
                  </a>
                </div>
                <div className="flex items-center gap-1 truncate text-slate-500">
                  <Clock className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-emerald-600 shrink-0" />
                  <span className="truncate">06:30 - 21:30</span>
                </div>
              </div>
            </div>

            {/* Card 2: Khung Danh Mục Hoa Tiêu Biểu */}
            <div className="rounded-xl sm:rounded-2xl bg-white/60 hover:bg-white/75 backdrop-blur-md border border-white/80 p-2 sm:p-5 shadow-2xs space-y-1.5 sm:space-y-3 transition-colors flex flex-col justify-between">
              <div>
                <div className="font-bold text-[10px] min-[375px]:text-[11.5px] sm:text-sm text-slate-900 flex items-center gap-1 sm:gap-2">
                  <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-emerald-500 shrink-0" />
                  <span className="truncate">Danh Mục Hoa</span>
                </div>
                <ul className="space-y-1 sm:space-y-2 text-[8px] min-[375px]:text-[9px] sm:text-xs text-slate-600 mt-1 sm:mt-2">
                  <li
                    onClick={() => {
                      setSelectedCategory('khai-truong');
                      setCurrentView('store');
                    }}
                    className="hover:text-emerald-700 cursor-pointer transition-colors flex items-center gap-1 truncate"
                  >
                    <span className="text-emerald-600 shrink-0 text-[8px] sm:text-xs">❖</span>
                    <span className="truncate">Khai trương tài lộc</span>
                  </li>
                  <li
                    onClick={() => {
                      setSelectedCategory('sinh-nhat');
                      setCurrentView('store');
                    }}
                    className="hover:text-emerald-700 cursor-pointer transition-colors flex items-center gap-1 truncate"
                  >
                    <span className="text-emerald-600 shrink-0 text-[8px] sm:text-xs">❖</span>
                    <span className="truncate">Sinh nhật thiết kế</span>
                  </li>
                  <li
                    onClick={() => {
                      setSelectedCategory('tinh-yeu');
                      setCurrentView('store');
                    }}
                    className="hover:text-emerald-700 cursor-pointer transition-colors flex items-center gap-1 truncate"
                  >
                    <span className="text-emerald-600 shrink-0 text-[8px] sm:text-xs">❖</span>
                    <span className="truncate">Hoa tình yêu Ecuador</span>
                  </li>
                  <li
                    onClick={() => {
                      setSelectedCategory('lan-ho-diep');
                      setCurrentView('store');
                    }}
                    className="hover:text-emerald-700 cursor-pointer transition-colors flex items-center gap-1 truncate"
                  >
                    <span className="text-emerald-600 shrink-0 text-[8px] sm:text-xs">❖</span>
                    <span className="truncate">Lan Hồ Điệp đại sảnh</span>
                  </li>
                </ul>
              </div>

              <div
                onClick={() => {
                  if (onOpenPopup) onOpenPopup('care');
                }}
                className="hover:text-emerald-700 cursor-pointer transition-colors text-emerald-700 font-semibold pt-1 border-t border-slate-100/80 flex items-center gap-1 text-[8px] min-[375px]:text-[9px] sm:text-xs truncate"
              >
                <Droplets className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-emerald-600 shrink-0" />
                <span className="truncate">Cẩm nang chăm hoa</span>
              </div>
            </div>

            {/* Card 3: Chế độ Bán hàng = Quét VietQR | Chế độ Trưng bày = Thời gian mở cửa & Tư vấn */}
            {featureFlags.canUseCart ? (
            <div className="rounded-xl sm:rounded-2xl bg-white/60 hover:bg-white/75 backdrop-blur-md border border-white/80 p-2 sm:p-5 shadow-2xs space-y-1.5 sm:space-y-3 transition-colors flex flex-col justify-between">
              <div>
                <div className="font-bold text-[10px] min-[375px]:text-[11.5px] sm:text-sm text-slate-900 flex items-center justify-between gap-1">
                  <span className="flex items-center gap-1 truncate">
                    <QrCode className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-600 shrink-0" />
                    <span className="truncate">Quét VietQR</span>
                  </span>
                  <span className="text-[7.5px] min-[375px]:text-[8.5px] sm:text-[10px] bg-emerald-100 text-emerald-800 font-bold px-1 sm:px-1.5 py-0.5 rounded-full shrink-0">
                    Cọc 50%
                  </span>
                </div>
                <div className="space-y-1 sm:space-y-1.5 text-[8px] min-[375px]:text-[9px] sm:text-xs mt-1 sm:mt-2">
                  <div className="truncate">
                    Ngân hàng: <strong className="text-slate-800">{settings.bankName}</strong>
                  </div>
                  <div className="truncate">
                    STK:{' '}
                    <strong className="text-emerald-700 font-mono text-[8.5px] min-[375px]:text-[9.5px] sm:text-sm font-black">
                      {settings.bankAccount}
                    </strong>
                  </div>
                  <div className="truncate">
                    Chủ TK: <strong className="text-slate-800 truncate">{settings.bankHolder}</strong>
                  </div>
                </div>
              </div>

              <div className="text-[7.5px] min-[375px]:text-[8.5px] sm:text-[11px] text-slate-500 pt-1 border-t border-slate-100/80 flex flex-col gap-1">
                <div className="flex items-center justify-between gap-1">
                  <span className="shrink-0">Cú pháp:</span>
                  <span className="font-mono bg-white px-1 sm:px-2 py-0.5 rounded border border-slate-200 text-emerald-800 font-bold truncate text-[7.5px] min-[375px]:text-[8.5px] sm:text-xs">
                    VVF [Mã]
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenPopup && onOpenPopup('policy')}
                  className="text-left text-[7.5px] min-[375px]:text-[8.5px] sm:text-[10.5px] text-emerald-700 hover:text-emerald-900 font-bold flex items-center gap-1 cursor-pointer hover:underline transition-colors mt-0.5"
                >
                  <FileText className="w-2.5 h-2.5 sm:w-3 sm:h-3 shrink-0" />
                  <span className="truncate">Quy định cọc &amp; hoàn hủy ↗</span>
                </button>
              </div>
            </div>
            ) : (
            <div className="rounded-xl sm:rounded-2xl bg-white/60 hover:bg-white/75 backdrop-blur-md border border-white/80 p-2 sm:p-5 shadow-2xs space-y-1.5 sm:space-y-3 transition-colors flex flex-col justify-between">
              <div>
                <div className="font-bold text-[10px] min-[375px]:text-[11.5px] sm:text-sm text-slate-900 flex items-center justify-between gap-1">
                  <span className="flex items-center gap-1 truncate">
                    <Clock className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-600 shrink-0" />
                    <span className="truncate">Thông Tin &amp; Tư Vấn</span>
                  </span>
                  <span className="text-[7.5px] min-[375px]:text-[8.5px] sm:text-[10px] bg-emerald-100 text-emerald-800 font-bold px-1 sm:px-1.5 py-0.5 rounded-full shrink-0">
                    Giới thiệu
                  </span>
                </div>
                <div className="space-y-1 sm:space-y-1.5 text-[8px] min-[375px]:text-[9px] sm:text-xs mt-1 sm:mt-2">
                  <div className="truncate">
                    Giờ mở cửa: <strong className="text-slate-800">{settings.openingHours || '07:30 - 22:00'}</strong>
                  </div>
                  <div className="truncate">
                    Hotline / Zalo: <strong className="text-emerald-700 font-mono font-bold">{settings.hotline}</strong>
                  </div>
                  <div className="truncate text-slate-500">
                    Xem mẫu &amp; lưu vào Bộ sưu tập cá nhân
                  </div>
                </div>
              </div>

              <div className="text-[7.5px] min-[375px]:text-[8.5px] sm:text-[11px] text-slate-500 pt-1 border-t border-slate-100/80 flex flex-col gap-1">
                <a
                  href={zaloHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-left text-[7.5px] min-[375px]:text-[8.5px] sm:text-[10.5px] text-sky-700 hover:text-sky-900 font-bold flex items-center gap-1 hover:underline transition-colors"
                >
                  <PhoneCall className="w-2.5 h-2.5 sm:w-3 sm:h-3 shrink-0" />
                  <span className="truncate">Liên hệ tư vấn qua Zalo ↗</span>
                </a>
                <button
                  type="button"
                  onClick={() => onOpenPopup && onOpenPopup('policy')}
                  className="text-left text-[7.5px] min-[375px]:text-[8.5px] sm:text-[10.5px] text-emerald-700 hover:text-emerald-900 font-bold flex items-center gap-1 cursor-pointer hover:underline transition-colors"
                >
                  <FileText className="w-2.5 h-2.5 sm:w-3 sm:h-3 shrink-0" />
                  <span className="truncate">Chính sách bảo mật NĐ 13 ↗</span>
                </button>
              </div>
            </div>
            )}
          </div>

          {/* 3. BOTTOM COPYRIGHT & POLICIES */}
          <div className="pt-2 sm:pt-4 border-t border-white/80 flex flex-col md:flex-row items-center justify-between text-[8.5px] min-[375px]:text-[9.5px] sm:text-xs text-slate-400 gap-1.5 sm:gap-2 text-center md:text-left">
            <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2">
              <div className="truncate">
                © {new Date().getFullYear()} {settings.name}. All rights reserved.
              </div>
              <span className="hidden sm:inline">•</span>
              <div className="flex items-center flex-wrap gap-2 text-[8px] min-[375px]:text-[9px] sm:text-[11px] text-slate-500 font-medium shrink-0">
                <span>Boutique Florist</span>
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
                    <span>Đã Thông Báo Bộ Công Thương</span>
                  </a>
                )}
              </div>
            </div>

            {/* Policy quick links */}
            <div className="flex items-center flex-wrap justify-center gap-2 sm:gap-3 text-[8px] min-[375px]:text-[9px] sm:text-[11px] text-slate-600 font-semibold shrink-0">
              <button
                type="button"
                onClick={() => onOpenPopup && onOpenPopup('policy')}
                className="hover:text-emerald-700 hover:underline cursor-pointer transition-colors"
              >
                {featureFlags.canUseCart ? 'Chính sách bảo mật và chính sách mua hàng' : 'Chính sách bảo mật thông tin'}
              </button>
              {featureFlags.canUseCart && (
                <>
                  <span className="text-slate-300">•</span>
                  <button
                    type="button"
                    onClick={() => onOpenPopup && onOpenPopup('shipping')}
                    className="hover:text-emerald-700 hover:underline cursor-pointer transition-colors"
                  >
                    Chính sách giao hàng
                  </button>
                </>
              )}
              <span className="text-slate-300">•</span>
              <button
                type="button"
                onClick={() => onOpenPopup && onOpenPopup('guarantee')}
                className="hover:text-emerald-700 hover:underline cursor-pointer transition-colors"
              >
                {featureFlags.canUseCart ? 'Bảo hành hoa tươi 2H' : 'Cam kết chất lượng mẫu hoa'}
              </button>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
};
