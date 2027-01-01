import React, { useState, useEffect, useRef } from 'react';
import { resolveAppAssetUrl } from '../utils/basePath';
import { useThemeMode } from '../utils/themeMode';

const GATEWAY_ORIGIN = 'https://vvbrandgateway.pages.dev';
const BUMMI_ORIGIN = 'https://bummi.pages.dev';

function resolvePeerUrls(): { snackUrl: string; gatewayUrl: string } {
  const envSnack = (import.meta as any).env?.VITE_SNACK_URL as string | undefined;
  const envGateway = (import.meta as any).env?.VITE_GATEWAY_URL as string | undefined;

  if (typeof window === 'undefined') {
    return {
      snackUrl: envSnack || `${BUMMI_ORIGIN}/`,
      gatewayUrl: envGateway || `${GATEWAY_ORIGIN}/`,
    };
  }

  const basePath = (((import.meta as any).env?.BASE_URL as string) || '/').replace(/\/+$/, '');
  const isUnifiedHost = Boolean(basePath) || window.location.hostname.includes('tiemnhovv.pages.dev');

  if (isUnifiedHost) {
    return {
      snackUrl: envSnack || `${window.location.origin}/bummi/`,
      gatewayUrl: envGateway || `${window.location.origin}/`,
    };
  }

  return {
    snackUrl: envSnack || `${BUMMI_ORIGIN}/`,
    gatewayUrl: envGateway || `${GATEWAY_ORIGIN}/`,
  };
}

function getSwitcherTop(): number {
  if (typeof window === 'undefined') return 226;
  const w = window.innerWidth;
  const h = window.innerHeight;
  const mascotDefaultY =
    w < 1024
      ? Math.max(115, Math.min(Math.round(h * 0.48), h - 235))
      : Math.max(80, Math.round((h - 80) / 2));
  const clearance = w < 640 ? 106 : 114;
  return Math.max(74, mascotDefaultY - clearance);
}

export const SmartFloatingSwitcher: React.FC = () => {
  const isEmbedded = typeof window !== 'undefined' && window.self !== window.top;
  const { snackUrl, gatewayUrl } = resolvePeerUrls();
  const { themeMode, cycleThemeMode } = useThemeMode();
  const [isPeeking, setIsPeeking] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [topPx, setTopPx] = useState<number>(getSwitcherTop);
  const containerRef = useRef<HTMLDivElement>(null);
  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const suppressNextClickRef = useRef(false);

  const themeMeta =
    themeMode === 'dark'
      ? {
          label: 'Giao diện: Tối',
          icon: '/icons/clay/icon-weather-moon-3d.webp',
          circleClass:
            'bg-gradient-to-br from-slate-900 via-indigo-950 to-blue-950 border-indigo-400/80 shadow-[0_6px_20px_rgba(30,58,138,0.45),inset_0_1px_1px_rgba(255,255,255,0.28)] group-hover:ring-sky-400/80',
          badgeClass: 'bg-slate-900/95 text-sky-200 border border-indigo-400/30',
        }
      : themeMode === 'auto'
      ? {
          label: 'Giao diện: Tự động',
          icon: '/icons/2d-clean/icon-theme-auto-2d.webp',
          circleClass:
            'bg-gradient-to-br from-sky-500 via-blue-700 to-indigo-950 border-sky-200/90 shadow-[0_6px_20px_rgba(37,99,235,0.35),inset_0_1.5px_1px_rgba(255,255,255,0.75)] group-hover:ring-sky-300/85',
          badgeClass: 'bg-indigo-900/95 text-sky-100 border border-sky-300/30',
        }
      : {
          label: 'Giao diện: Sáng',
          icon: '/icons/clay/icon-weather-sun-3d.webp',
          circleClass:
            'bg-gradient-to-br from-sky-400 via-blue-500 to-cyan-500 border-white/95 shadow-[0_6px_20px_rgba(14,165,233,0.38),inset_0_1.5px_1px_rgba(255,255,255,0.85)] group-hover:ring-sky-300/90',
          badgeClass: 'bg-sky-600/95 text-white',
        };

  const resetIdleTimer = (duration = 4500) => {
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    idleTimerRef.current = setTimeout(() => {
      setIsExpanded(false);
      setIsPeeking(false);
    }, duration);
  };

  const collapseAll = () => {
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    setIsExpanded(false);
    setIsPeeking(false);
  };

  useEffect(() => {
    if (isEmbedded) return;

    const handleResize = () => setTopPx(getSwitcherTop());
    const handleScroll = () => collapseAll();
    const handlePointerDownOutside = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        collapseAll();
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') collapseAll();
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('pointerdown', handlePointerDownOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('pointerdown', handlePointerDownOutside);
      window.removeEventListener('keydown', handleKeyDown);
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    };
  }, [isEmbedded]);

  if (isEmbedded) return null;

  const isRevealed = isPeeking || isExpanded;

  const handleMasterTouchStart = () => {
    if (!isPeeking && !isExpanded) {
      setIsPeeking(true);
      suppressNextClickRef.current = true;
      resetIdleTimer(4500);
      setTimeout(() => {
        suppressNextClickRef.current = false;
      }, 320);
    } else {
      resetIdleTimer(4500);
    }
  };

  const handleMasterClick = () => {
    if (suppressNextClickRef.current) {
      suppressNextClickRef.current = false;
      return;
    }
    setIsPeeking(true);
    setIsExpanded((prev) => {
      const next = !prev;
      resetIdleTimer(next ? 5000 : 3200);
      return next;
    });
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => {
        setIsPeeking(true);
        resetIdleTimer(5000);
      }}
      onMouseLeave={() => {
        if (!isExpanded) {
          setIsPeeking(false);
        } else {
          resetIdleTimer(2500);
        }
      }}
      aria-label="Lối tắt chuyển trang & giao diện"
      style={{ top: `${topPx}px` }}
      className={`fixed left-0 z-[65] flex flex-col items-start transition-all duration-300 ease-out select-none ${
        isRevealed
          ? 'translate-x-2.5 opacity-100 scale-100'
          : '-translate-x-[62%] opacity-35 hover:translate-x-2.5 hover:opacity-100'
      }`}
    >
      {/* HÀNG 1: Nút Home tổng + mở ngang sang phải 2 nút chuyển web */}
      <div className="flex items-center gap-2">
        {/* Nút Home Tổng */}
        <button
          type="button"
          onTouchStart={handleMasterTouchStart}
          onClick={handleMasterClick}
          onFocus={() => {
            setIsPeeking(true);
            resetIdleTimer(4500);
          }}
          title={isExpanded ? 'Thu gọn lối tắt' : 'Mở lối tắt & đổi giao diện'}
          aria-expanded={isExpanded}
          aria-label={isExpanded ? 'Thu gọn lối tắt' : 'Mở lối tắt & đổi giao diện'}
          className="group relative flex items-center cursor-pointer shrink-0"
        >
          <div
            className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/90 dark:bg-[#1e252e]/90 backdrop-blur-xl border-2 p-1.5 transition-all duration-200 group-hover:scale-105 active:scale-95 overflow-hidden flex items-center justify-center relative ${
              isExpanded
                ? 'border-emerald-400 ring-2 ring-emerald-400/50 shadow-[0_8px_24px_rgba(5,150,105,0.3)]'
                : 'border-white dark:border-emerald-400/40 shadow-[0_6px_20px_rgba(15,23,42,0.16),inset_0_1.5px_1px_rgba(255,255,255,0.9)] group-hover:ring-2 group-hover:ring-emerald-400/70'
            }`}
          >
            <img
              src={resolveAppAssetUrl('/icons/icon-home-3d.png')}
              alt="Lối tắt nhanh"
              className={`w-full h-full object-contain transition-transform duration-200 ${isExpanded ? 'scale-90' : ''}`}
            />
            {isExpanded && (
              <span className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-emerald-600 text-white text-[9px] font-black leading-none flex items-center justify-center shadow-sm border border-white">
                ×
              </span>
            )}
          </div>
          {!isExpanded && isRevealed && (
            <span className="pointer-events-none absolute left-full ml-2.5 px-3 py-1.5 rounded-full bg-slate-900/90 backdrop-blur-md text-white text-[11px] font-bold tracking-wide whitespace-nowrap shadow-lg opacity-0 -translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 group-focus:opacity-100 group-focus:translate-x-0 transition-all duration-200">
              Lối tắt &amp; Giao diện
            </span>
          )}
        </button>

        {/* 2 nút mở ngang sang phải */}
        <div
          className={`flex items-center gap-2 transition-all duration-250 origin-left ${
            isExpanded
              ? 'opacity-100 translate-x-0 scale-100 pointer-events-auto'
              : 'opacity-0 -translate-x-3 scale-75 pointer-events-none w-0 overflow-hidden'
          }`}
          aria-hidden={!isExpanded}
        >
          {/* Nút 1: Hệ thống V&V */}
          <a
            href={gatewayUrl}
            onClick={() => resetIdleTimer(4500)}
            onFocus={() => resetIdleTimer(4500)}
            tabIndex={isExpanded ? 0 : -1}
            title="Hệ thống V&V"
            aria-label="Hệ thống V&V"
            className="group relative flex items-center cursor-pointer shrink-0"
          >
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/95 backdrop-blur-xl border-2 border-white shadow-[0_6px_20px_rgba(15,23,42,0.18),inset_0_1.5px_1px_rgba(255,255,255,1)] p-0.5 transition-all duration-200 group-hover:scale-105 group-hover:ring-2 group-hover:ring-emerald-400/75 active:scale-95 overflow-hidden">
              <img
                src={resolveAppAssetUrl('/logo-vvflorielle-square.webp')}
                alt="Hệ thống V&V"
                className="w-full h-full rounded-full object-cover"
              />
            </div>
            <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-full bg-slate-900/95 backdrop-blur-md text-white text-[10px] font-bold whitespace-nowrap shadow-lg opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 group-focus:opacity-100 group-focus:translate-y-0 transition-all duration-200">
              Hệ thống V&amp;V
            </span>
          </a>

          {/* Nút 2: Quán Ăn Bummi */}
          <a
            href={snackUrl}
            onClick={() => resetIdleTimer(4500)}
            onFocus={() => resetIdleTimer(4500)}
            tabIndex={isExpanded ? 0 : -1}
            title="Quán Ăn Bummi"
            aria-label="Quán Ăn Bummi"
            className="group relative flex items-center cursor-pointer shrink-0"
          >
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/95 backdrop-blur-xl border-2 border-white shadow-[0_6px_20px_rgba(234,88,12,0.24),inset_0_1.5px_1px_rgba(255,255,255,1)] p-0.5 transition-all duration-200 group-hover:scale-105 group-hover:ring-2 group-hover:ring-orange-400/80 active:scale-95 overflow-hidden">
              <img
                src={resolveAppAssetUrl('/bummi-icon.png')}
                alt="Quán Ăn Bummi"
                className="w-full h-full rounded-full object-cover"
              />
            </div>
            <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-full bg-orange-600/95 backdrop-blur-md text-white text-[10px] font-bold whitespace-nowrap shadow-lg opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 group-focus:opacity-100 group-focus:translate-y-0 transition-all duration-200">
              Quán Ăn Bummi
            </span>
          </a>
        </div>
      </div>

      {/* HÀNG 2: Xuống 1 nút ngay dưới nút Home để chuyển chế độ Sáng / Tối / Tự động */}
      <div
        className={`mt-2 transition-all duration-250 origin-top ${
          isExpanded
            ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
            : 'opacity-0 -translate-y-3 scale-75 pointer-events-none h-0 mt-0 overflow-hidden'
        }`}
        aria-hidden={!isExpanded}
      >
        <button
          type="button"
          onClick={() => {
            resetIdleTimer(5000);
            cycleThemeMode();
          }}
          onFocus={() => resetIdleTimer(5000)}
          tabIndex={isExpanded ? 0 : -1}
          title={`${themeMeta.label} (Bấm để đổi Sáng / Tối / Tự động)`}
          aria-label={`${themeMeta.label} (Bấm để đổi)`}
          className="group relative flex items-center cursor-pointer"
        >
          <div
            className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full backdrop-blur-xl border-2 p-2 transition-all duration-300 group-hover:scale-105 group-hover:ring-2 active:scale-95 overflow-hidden flex items-center justify-center relative ${themeMeta.circleClass}`}
          >
            <img
              src={resolveAppAssetUrl(themeMeta.icon)}
              alt={themeMeta.label}
              className="w-full h-full object-contain drop-shadow-sm"
            />
            {themeMode === 'auto' && (
              <span className="absolute -bottom-0.5 inset-x-0 text-center text-[7px] font-black uppercase tracking-tighter text-white bg-black/55 leading-tight py-[1px]">
                Auto
              </span>
            )}
          </div>
          <span
            className={`pointer-events-none absolute left-full ml-2.5 px-3 py-1.5 rounded-full backdrop-blur-md text-[11px] font-bold tracking-wide whitespace-nowrap shadow-lg opacity-0 -translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 group-focus:opacity-100 group-focus:translate-x-0 transition-all duration-200 ${themeMeta.badgeClass}`}
          >
            {themeMeta.label}
          </span>
        </button>
      </div>
    </div>
  );
};
