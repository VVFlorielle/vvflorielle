import React from 'react';
import { useStore } from '../context/StoreContext';

export const GlobalInAppToast: React.FC = () => {
  const {
    toasts,
    activeBannerNotification,
    dismissBannerNotification
  } = useStore();

  return (
    <>
      {/* 1. CENTER FLOATING HUD TOAST (Bóng kính trong suốt nhìn xuyên thấu nội dung phía sau) */}
      <div
        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[1000000] pointer-events-none flex flex-col items-center gap-2 select-none px-4 w-auto max-w-[92vw]"
        aria-live="polite"
        aria-atomic="true"
      >
        {toasts.slice(-1).map((toast) => (
          <div
            key={toast.id}
            className="pointer-events-none inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-slate-950/45 backdrop-blur-xl text-white text-xs sm:text-[13px] font-bold tracking-wide shadow-[0_12px_36px_rgba(0,0,0,0.35)] border border-white/25 ring-1 ring-white/10 animate-in zoom-in-95 slide-in-from-bottom-2 fade-in duration-200 max-w-[90vw] sm:max-w-md text-center"
          >
            <span className="w-6 h-6 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 flex items-center justify-center shrink-0">
              <img
                src={
                  toast.type === 'success'
                    ? '/icons/2d-clean/icon-check-circle-2d.webp'
                    : toast.type === 'error'
                    ? '/icons/2d/icon-toast-alert-2d.webp'
                    : '/icons/clay/icon-bell-3d.webp'
                }
                alt={toast.type || 'info'}
                className="w-4 h-4 object-contain"
              />
            </span>
            <span className="leading-normal drop-shadow-xs">
              {toast.message}
            </span>
          </div>
        ))}
      </div>

      {/* 2. URGENT SYSTEM BANNER MODAL */}
      {activeBannerNotification && (
        <div
          className="fixed inset-0 z-[1000000] flex items-center justify-center p-4 bg-slate-900/25 backdrop-blur-sm animate-in fade-in duration-200 select-none"
          onClick={dismissBannerNotification}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative z-10 w-full max-w-xs sm:max-w-sm rounded-[28px] bg-white/95 backdrop-blur-xl p-6 text-center space-y-4 animate-in zoom-in-95 duration-200 shadow-2xl border border-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-100/90 via-white to-yellow-50 flex items-center justify-center mx-auto border border-white shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.95),0_6px_16px_rgba(245,158,11,0.16)]">
              <img src="/icons/clay/icon-bell-3d.webp" alt="Thông báo" className="w-9 h-9 object-contain" />
            </div>
            <div className="space-y-1">
              <h3 className="font-extrabold text-slate-900 text-base">
                {activeBannerNotification.title || 'Thông Báo'}
              </h3>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                {activeBannerNotification.message}
              </p>
            </div>
            <button
              type="button"
              onClick={dismissBannerNotification}
              className="w-full py-2.5 rounded-xl font-bold text-xs bg-emerald-600 hover:bg-emerald-700 text-white shadow-md transition-all active:scale-95 cursor-pointer"
            >
              Đã Hiểu
            </button>
          </div>
        </div>
      )}
    </>
  );
};
