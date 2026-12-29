import React from 'react';
import { useStore } from '../context/StoreContext';
import { ChevronRight } from 'lucide-react';
import { PopupType } from './InfoPopups';

interface MarqueeBannerProps {
  onOpenPopup?: (type: PopupType) => void;
  isScrolled?: boolean;
}

const SHOWCASE_FALLBACK_MARQUEE = [
  {
    id: 'showcase-marq-1',
    tag: 'CỬA HÀNG',
    text: 'Thiết kế hoa nghệ thuật tại Hà Nội • Hoa tươi loại 1, hoa sáp thơm & hoa lụa cao cấp • Chụp ảnh mẫu thực tế',
    isEnabled: true,
    order: 1
  },
  {
    id: 'showcase-marq-2',
    tag: 'GIỚI THIỆU',
    text: 'V&V Florielle mở cửa từ 07:30 - 22:00 hằng ngày • 105 Doãn Kế Thiện, Phú Diễn, Hà Nội • Lưu mẫu hoa yêu thích vào Bộ sưu tập',
    isEnabled: true,
    order: 2
  }
];

export const MarqueeBanner: React.FC<MarqueeBannerProps> = ({ onOpenPopup, isScrolled }) => {
  const { marqueeAnnouncements, featureFlags } = useStore();

  const enabledItems = marqueeAnnouncements.filter((item) => item.isEnabled);
  if (enabledItems.length === 0) return null;

  const filteredItems = enabledItems.filter((item) => {
    const combined = `${item.text || ''} ${item.tag || ''}`.toLowerCase();
    if (
      !featureFlags.canUseCart &&
      /vietqr|bill cọc|thanh toán|chuyển khoản|đặt đơn|đặt hàng|đặt hoa|đặt món|mua hàng|giao hỏa tốc|ship nóng|15 phút|20\s*-\s*35\s*phút/.test(combined)
    ) {
      return false;
    }
    if (
      !featureFlags.canUseVouchers &&
      /voucher|freeship|mã giảm|tích lũy điểm|đổi quà/.test(combined)
    ) {
      return false;
    }
    if (
      !featureFlags.canUseFlashSale &&
      /flash sale|giảm giá|khuyến mãi|ưu đãi|hot deal/.test(combined)
    ) {
      return false;
    }
    return true;
  });

  const activeItems =
    filteredItems.length > 0
      ? filteredItems
      : !featureFlags.canUseCart
      ? SHOWCASE_FALLBACK_MARQUEE
      : [];

  if (activeItems.length === 0) return null;

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 select-none transition-all duration-300">
      <div className={`relative rounded-2xl md:rounded-[22px] px-3.5 py-2 flex items-center gap-2 sm:gap-3 overflow-hidden transition-all duration-300 group ${
        isScrolled
          ? 'bg-white/40 dark:bg-[#0d1f1b]/80 backdrop-blur-md border border-white/45 dark:border-white/15 shadow-none'
          : 'glass-nav-luminous'
      }`}>
        {/* Left Indicator Pill */}
        <div
          onClick={() => onOpenPopup && onOpenPopup(featureFlags.canUseFlashSale ? 'promotions' : 'guarantee')}
          className="relative z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-gradient-to-r from-[#ee4d2d] to-[#f97316] text-white text-[11px] font-bold shadow-md shadow-orange-500/25 shrink-0 cursor-pointer hover:scale-105 transition-transform"
          title={featureFlags.canUseFlashSale ? 'Xem chi tiết các chương trình khuyến mãi' : 'Xem thông tin và cam kết chất lượng'}
        >
          <img src="/icons/clay/icon-megaphone-3d.webp" alt="Tin mới" className="w-4 h-4 object-contain shrink-0" />
          <span className="hidden sm:inline">{featureFlags.canUseFlashSale ? 'ƯU ĐÃI & TIN NỔI BẬT' : 'TIN NỔI BẬT'}</span>
          <span className="sm:hidden">TIN MỚI</span>
        </div>

        {/* Marquee Ticker Track */}
        <div className="relative z-0 flex-1 min-w-0 overflow-hidden whitespace-nowrap mask-marquee pl-3 sm:pl-4">
          <div className="inline-flex items-center gap-8 animate-marquee group-hover:[animation-play-state:paused]">
            {activeItems.concat(activeItems).map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                onClick={() => {
                  if (featureFlags.canUseVouchers && (item.text.includes('FREESHIP30K') || item.text.includes('Voucher'))) {
                    if (onOpenPopup) onOpenPopup('voucher');
                  } else if (onOpenPopup) {
                    onOpenPopup(featureFlags.canUseFlashSale ? 'promotions' : 'guarantee');
                  }
                }}
                className="inline-flex items-center gap-2 text-xs font-semibold text-slate-800 cursor-pointer hover:text-[#ee4d2d] transition-colors group/item"
              >
                {item.tag ? (
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-orange-50 dark:bg-orange-950/60 text-[#ee4d2d] dark:text-orange-300 border border-orange-200/90 dark:border-orange-500/30 shadow-2xs">
                    {item.tag}
                  </span>
                ) : (
                  <img src="/icons/clay/icon-sparkles-3d.webp" alt="" className="w-3.5 h-3.5 object-contain shrink-0" />
                )}
                <span className="group-hover/item:text-[#ee4d2d] transition-colors">{item.text}</span>
                <span className="text-[#ee4d2d] font-bold">•</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Click Action */}
        {onOpenPopup && (
          <button
            type="button"
            onClick={() => onOpenPopup(featureFlags.canUseFlashSale ? 'promotions' : 'guarantee')}
            className="relative z-20 hidden md:flex items-center gap-1 text-[11px] font-bold text-[#ee4d2d] hover:text-[#d73211] shrink-0 hover:underline cursor-pointer"
          >
            <span>Chi tiết</span>
            <ChevronRight className="w-3 h-3" />
          </button>
        )}
      </div>
    </div>
  );
};
