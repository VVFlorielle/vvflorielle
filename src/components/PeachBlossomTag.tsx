import React from 'react';

export interface PeachBlossomTagProps {
  tag: string;
  size?: 'sm' | 'md' | 'lg';
  flowerCount?: 1 | 2 | 3 | 4 | 'auto';
  theme?: 'pink' | 'rose' | 'amber' | 'emerald' | 'teal';
  iconPosition?: 'left' | 'right';
  className?: string;
}

const stripRawEmojis = (input: string): string =>
  input
    .replace(/[\p{Emoji_Presentation}\p{Extended_Pictographic}\uFE0F]/gu, '')
    .replace(/\s+/g, ' ')
    .trim();

const getTagIconSrc = (text: string): string => {
  const lower = text.toLowerCase();
  if (/bán chạy|chay|cay|nóng|nong|hot|flame/.test(lower)) {
    return '/icons/2d-clean/icon-flame-2d.webp';
  }
  if (/cỡ lớn|khổng lồ|đỉnh|vip|thượng hạng|tuyển chọn|cao cấp/.test(lower)) {
    return '/icons/clay/icon-award-3d.webp';
  }
  if (/tiết kiệm|ưu đãi|sale|quà|combo|giảm/.test(lower)) {
    return '/icons/clay/icon-gift-3d.webp';
  }
  if (/hỏa tốc|nhanh|giao|mang đi/.test(lower)) {
    return '/icons/clay/icon-zap-3d.webp';
  }
  if (/mới|trend|nghệ thuật|sáng tạo/.test(lower)) {
    return '/icons/clay/icon-sparkles-3d.webp';
  }
  if (/yêu thích|mê|cuốn|bếp nhà|chuẩn|sẵn/.test(lower)) {
    return '/icons/clay/icon-heart-clay-3d.webp';
  }
  return '/icons/clay/icon-star-3d.webp';
};

export const PeachBlossomTag: React.FC<PeachBlossomTagProps> = ({
  tag,
  size = 'md',
  theme,
  iconPosition = 'left',
  className = ''
}) => {
  const cleanTag = stripRawEmojis(tag || '');
  if (!cleanTag) return null;

  let effectiveTheme = theme;
  if (!effectiveTheme) {
    const lower = cleanTag.toLowerCase();
    if (lower.includes('sẵn') || lower.includes('san') || lower.includes('giao ngay')) {
      effectiveTheme = 'emerald';
    } else if (lower.includes('chờ') || lower.includes('cho') || lower.includes('cắm') || lower.includes('cam')) {
      effectiveTheme = 'rose';
    } else {
      effectiveTheme = 'pink';
    }
  }

  const themeClasses =
    {
      pink: 'bg-gradient-to-r from-pink-500 via-rose-500 to-rose-600 text-white shadow-rose-500/25 border-white/80',
      rose: 'bg-gradient-to-r from-rose-500 via-orange-500 to-rose-600 text-white shadow-rose-500/25 border-white/80',
      amber: 'bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-white shadow-orange-500/25 border-white/80',
      emerald: 'bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 text-white shadow-emerald-500/25 border-white/80',
      teal: 'bg-gradient-to-r from-teal-500 via-emerald-500 to-cyan-600 text-white shadow-teal-500/25 border-white/80'
    }[effectiveTheme] ||
    'bg-gradient-to-r from-pink-500 via-rose-500 to-rose-600 text-white shadow-rose-500/25 border-white/80';

  const sizeClasses = {
    sm: 'h-[22px] px-2 text-[9.5px] sm:text-[10px] gap-1',
    md: 'h-[25px] px-2.5 text-[10px] sm:text-[11px] gap-1.5',
    lg: 'h-[30px] px-3 text-xs sm:text-[12px] gap-1.5'
  }[size];

  const iconSizeClasses = {
    sm: 'w-3.5 h-3.5',
    md: 'w-4 h-4',
    lg: 'w-4 h-4 sm:w-4.5 sm:h-4.5'
  }[size];

  const iconSrc = getTagIconSrc(cleanTag);
  const tagIcon = (
    <img
      src={iconSrc}
      alt=""
      className={`${iconSizeClasses} object-contain shrink-0 drop-shadow-[0_1px_1.5px_rgba(0,0,0,0.28)]`}
    />
  );

  return (
    <div
      className={`inline-flex items-center justify-center font-black uppercase tracking-wider rounded-full border shadow-sm select-none transition-all duration-200 shrink-0 hover:scale-105 active:scale-95 leading-none whitespace-nowrap backdrop-blur-xs ${themeClasses} ${sizeClasses} ${className}`}
      title={cleanTag}
    >
      {iconPosition === 'left' && tagIcon}
      <span className="drop-shadow-[0_1px_1.5px_rgba(0,0,0,0.35)] pt-[0.5px]">{cleanTag}</span>
      {iconPosition === 'right' && tagIcon}
    </div>
  );
};
