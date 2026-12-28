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

export const SmartFloatingSwitcher: React.FC = () => {
  const isEmbedded = typeof window !== 'undefined' && window.self !== window.top;
  const { snackUrl, gatewayUrl } = resolvePeerUrls();
  const { themeMode, cycleThemeMode } = useThemeMode();
  const [isActive, setIsActive] = useState(false);
  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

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

  const wakeUp = () => {
    setIsActive(true);
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    idleTimerRef.current = setTimeout(() => {
      setIsActive(false);
    }, 3200);
  };

  useEffect(() => {
    if (isEmbedded) return;
    const handleScroll = () => {
      setIsActive(false);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    };
  }, [isEmbedded]);

  if (isEmbedded) return null;

  return (
    <div
      onMouseEnter={wakeUp}
      onMouseLeave={() => setIsActive(false)}
      onTouchStart={wakeUp}
      aria-label="Chuyển nhanh giữa các trang V&V"
      className={`fixed left-0 top-[36%] lg:top-[230px] z-[65] flex flex-col items-start gap-2 transition-all duration-300 ease-out select-none ${
        isActive
          ? 'translate-x-2.5 opacity-100 scale-100'
          : '-translate-x-[68%] opacity-30 hover:translate-x-2.5 hover:opacity-100'
      }`}
    >
      {/* Nút 1: Hệ thống V&V (Dùng logo vuông tròn của quán) */}
      <a
        href={gatewayUrl}
        onClick={wakeUp}
        onFocus={wakeUp}
        title="Hệ thống V&V"
        aria-label="Hệ thống V&V"
        className="group relative flex items-center cursor-pointer"
      >
        <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/90 backdrop-blur-xl border-2 border-white shadow-[0_6px_20px_rgba(15,23,42,0.16),inset_0_1.5px_1px_rgba(255,255,255,1)] p-0.5 transition-all duration-200 group-hover:scale-105 group-hover:ring-2 group-hover:ring-emerald-400/70 active:scale-95 overflow-hidden">
          <img
            src={resolveAppAssetUrl('/logo-vvflorielle-square.webp')}
            alt="Hệ thống V&V"
            className="w-full h-full rounded-full object-cover"
          />
        </div>
        <span className="pointer-events-none absolute left-full ml-2.5 px-3 py-1.5 rounded-full bg-slate-900/90 backdrop-blur-md text-white text-[11px] font-bold tracking-wide whitespace-nowrap shadow-lg opacity-0 -translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 group-focus:opacity-100 group-focus:translate-x-0 transition-all duration-200">
          Hệ thống V&amp;V
        </span>
      </a>

      {/* Nút 2: Quán Ăn Bummi */}
      <a
        href={snackUrl}
        onClick={wakeUp}
        onFocus={wakeUp}
        title="Quán Ăn Bummi"
        aria-label="Quán Ăn Bummi"
        className="group relative flex items-center cursor-pointer"
      >
        <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/90 backdrop-blur-xl border-2 border-white shadow-[0_6px_20px_rgba(234,88,12,0.22),inset_0_1.5px_1px_rgba(255,255,255,1)] p-0.5 transition-all duration-200 group-hover:scale-105 group-hover:ring-2 group-hover:ring-orange-400/80 active:scale-95 overflow-hidden">
          <img
            src={resolveAppAssetUrl('/bummi-icon.png')}
            alt="Quán Ăn Bummi"
            className="w-full h-full rounded-full object-cover"
          />
        </div>
        <span className="pointer-events-none absolute left-full ml-2.5 px-3 py-1.5 rounded-full bg-orange-600/95 backdrop-blur-md text-white text-[11px] font-bold tracking-wide whitespace-nowrap shadow-lg opacity-0 -translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 group-focus:opacity-100 group-focus:translate-x-0 transition-all duration-200">
          Quán Ăn Bummi
        </span>
      </a>

      {/* Nút 3: Chuyển Chế Độ Sáng / Tối / Tự động (Mặc định: Sáng) */}
      <button
        type="button"
        onClick={() => {
          wakeUp();
          cycleThemeMode();
        }}
        onFocus={wakeUp}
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
        <span className={`pointer-events-none absolute left-full ml-2.5 px-3 py-1.5 rounded-full backdrop-blur-md text-[11px] font-bold tracking-wide whitespace-nowrap shadow-lg opacity-0 -translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 group-focus:opacity-100 group-focus:translate-x-0 transition-all duration-200 ${themeMeta.badgeClass}`}>
          {themeMeta.label}
        </span>
      </button>
    </div>
  );
};
