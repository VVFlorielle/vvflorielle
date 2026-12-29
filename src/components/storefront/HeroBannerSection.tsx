import React from 'react';
import { ChevronRight, Heart } from 'lucide-react';
import {
  FloralCornerTopLeft,
  FloralCornerTopRight,
  FloatingPetals
} from '../FloralHeroOrnaments';
import { ShopSettings, HeroBannerConfig } from '../../types';
import { useStore } from '../../context/StoreContext';

interface HeroBannerSectionProps {
  heroConfig: HeroBannerConfig;
  settings: ShopSettings;
  onExploreClick: () => void;
}

export const HeroBannerSection: React.FC<HeroBannerSectionProps> = ({
  heroConfig,
  settings,
  onExploreClick
}) => {
  const { featureFlags } = useStore();
  const isCatalogue = !featureFlags.canUseCart;
  const displayCtaText =
    isCatalogue && /đặt/i.test(heroConfig.ctaText || '')
      ? 'Khám Phá Mẫu Hoa Mới'
      : heroConfig.ctaText;
  const displayCtaSecondary =
    isCatalogue && /đặt/i.test(heroConfig.ctaSecondaryText || '')
      ? 'Hotline Tư Vấn'
      : heroConfig.ctaSecondaryText;
  return (
    <section className="container pt-4 sm:pt-6">
      <div className="glass-panel px-4 pt-3.5 pb-6 sm:px-10 sm:pt-4 sm:pb-10 relative overflow-hidden bg-gradient-to-br from-emerald-50/75 via-white/90 to-teal-50/65 dark:from-[#0c1d19]/90 dark:via-[#102520]/85 dark:to-[#0a1815]/90 dark:bg-[#0e1b18]/90 backdrop-blur-2xl rounded-[32px] sm:rounded-[40px] border border-emerald-100/90 dark:border-emerald-400/20 shadow-[0_22px_55px_-15px_rgba(15,23,42,0.08),inset_0_1.5px_2px_rgba(255,255,255,1)] dark:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.12)] text-center transition-all duration-300">
        {/* 1. ARTISTIC BOTANICAL CORNER FLOWERS (2 Top Corners: Roses, Peonies & Leaves) */}
        <FloralCornerTopLeft className="absolute -top-1 -left-1 sm:top-0 sm:left-0 w-16 h-16 sm:w-28 sm:h-28 lg:w-36 lg:h-36 z-0 opacity-90 transition-transform duration-500 hover:scale-105 pointer-events-none" />
        <FloralCornerTopRight className="absolute -top-1 -right-1 sm:top-0 sm:right-0 w-16 h-16 sm:w-28 sm:h-28 lg:w-36 lg:h-36 z-0 opacity-90 transition-transform duration-500 hover:scale-105 pointer-events-none" />

        {/* 2. GENTLE FLOATING FLOWER PETALS */}
        <FloatingPetals />

        {/* 3. HERO CONTENT CONTAINER */}
        <div className="relative z-10 max-w-4xl lg:max-w-5xl mx-auto space-y-2.5 sm:space-y-3.5 pt-0">
            {/* Welcome Title Centered near Top Edge + Large Horizontal Logo */}
          <div className="space-y-1 sm:space-y-1.5">
            <div className="text-xs sm:text-base md:text-lg font-bold text-slate-700 dark:text-slate-200 tracking-tight flex items-center justify-center gap-2.5">
              <span className="h-px w-6 sm:w-8 bg-gradient-to-r from-transparent to-emerald-400/70 rounded-full" />
              <span>Chào Mừng Đến Với</span>
              <span className="h-px w-6 sm:w-8 bg-gradient-to-l from-transparent to-emerald-400/70 rounded-full" />
            </div>

            <h1 className="sr-only">{isCatalogue ? 'V&V Florielle' : 'Tiệm Hoa V&V Florielle'}</h1>
            <div className="w-full px-8 min-[420px]:px-12 sm:px-20 lg:px-24 flex items-center justify-center py-0.5 sm:py-1">
              <img
                src={settings.logoHorizontalUrl || '/logo-vvflorielle-horizontal.webp'}
                alt={settings.name || (isCatalogue ? 'V&V Florielle' : 'Tiệm Hoa V&V Florielle')}
                className="h-20 min-[420px]:h-24 sm:h-32 md:h-36 lg:h-44 w-auto max-w-full object-contain drop-shadow-[0_4px_14px_rgba(5,150,105,0.14)] dark:drop-shadow-[0_4px_18px_rgba(16,185,129,0.28)] select-none"
              />
            </div>

            {/* Subtitle / Slogan */}
            <div className="flex items-center justify-center gap-2.5 sm:gap-3 text-slate-700 dark:text-emerald-200 font-semibold text-xs sm:text-base md:text-lg tracking-wide pt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/80" />
              <span className="italic font-serif">Nghệ Thuật Trao Gửi Yêu Thương</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/80" />
            </div>
          </div>

          {/* Subtitle Centered */}
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto px-2 pt-0.5">
            {heroConfig.subtitle}
          </p>

          {/* Quick Hero Actions Centered */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={onExploreClick}
              className="btn-primary text-xs py-3 px-6 rounded-2xl shadow-lg shadow-emerald-700/20 flex items-center gap-2 transition-transform hover:scale-105 cursor-pointer"
            >
              <span>{displayCtaText}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
            <a
              href={`tel:${(settings.hotline || '0973.973.161').replace(/[^0-9]/g, '')}`}
              className="btn-secondary text-xs py-3 px-6 rounded-2xl border border-slate-300/80 hover:bg-white flex items-center gap-2 transition-transform hover:scale-105"
            >
              <img src="/icons/2d-clean/icon-phone-2d.webp" alt="Hotline" className="w-4 h-4 object-contain shrink-0" />
              <span>{displayCtaSecondary}: {settings.hotline || '0973.973.161'}</span>
            </a>
          </div>

          {/* 3 Key Trust Markers Centered (Tam giác 2 trên 1 dưới ở Mobile/Tablet, 1 hàng ngang trên Desktop) */}
          <div className="pt-3 border-t border-emerald-100/80 grid grid-cols-2 lg:flex lg:flex-wrap items-center justify-center gap-x-3 gap-y-2 sm:gap-x-6 lg:gap-8 text-[10.5px] sm:text-xs text-slate-600 font-medium">
            <div className="flex items-center justify-center gap-1.5 sm:gap-2">
              <img src="/icons/clay/icon-catalog-flower-3d.webp" alt="Hoa tuyển chọn" className="w-4 h-4 sm:w-5 sm:h-5 object-contain shrink-0" />
              <span className="leading-snug">Hoa tươi loại 1, hoa sáp &amp; lụa cao cấp</span>
            </div>
            <div className="flex items-center justify-center gap-1.5 sm:gap-2">
              <img src="/icons/clay/icon-delivery-moto-3d.webp" alt="Giao hoa" className="w-4 h-4 sm:w-5 sm:h-5 object-contain shrink-0" />
              <span className="leading-snug">{isCatalogue ? 'Thiết kế tinh tế, cập nhật mẫu mới mỗi ngày' : 'Giao hỏa tốc chỉ từ 15P - 60P Hà Nội'}</span>
            </div>
            <div className="col-span-2 lg:col-span-1 flex items-center justify-center gap-1.5">
              <img src="/icons/icon-heart-3d.png" alt="Bộ sưu tập" className="w-4 h-4 object-contain shrink-0" />
              <span className="leading-snug">{isCatalogue ? 'Lưu mẫu yêu thích vào Bộ sưu tập cá nhân' : 'Chụp ảnh gửi mẫu hoàn thiện qua Zalo'}</span>
            </div>
          </div>
        </div>

        {/* Subtle background ambient graphic decoration */}
        <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-[550px] h-[320px] rounded-full bg-gradient-to-tr from-emerald-200/12 to-transparent dark:from-emerald-500/8 blur-3xl pointer-events-none" />
      </div>
    </section>
  );
};
