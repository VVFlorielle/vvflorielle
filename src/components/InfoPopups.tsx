import React, { Suspense } from 'react';
import { X } from 'lucide-react';
import { useBodyScrollLock } from '../utils/scrollLock';
import { useStore } from '../context/StoreContext';
import { lazyRetry } from '../utils/lazyRetry';

const CustomDesignModal = lazyRetry(() => import('./popups/CustomDesignModal').then((m) => ({ default: m.CustomDesignModal })), 'popup-custom-f');
const FlowerCareModal = lazyRetry(() => import('./popups/FlowerCareModal').then((m) => ({ default: m.FlowerCareModal })), 'popup-care-f');
const ShippingPolicyModal = lazyRetry(() => import('./popups/ShippingPolicyModal').then((m) => ({ default: m.ShippingPolicyModal })), 'popup-ship-f');
const WeddingEventModal = lazyRetry(() => import('./popups/WeddingEventModal').then((m) => ({ default: m.WeddingEventModal })), 'popup-wed-f');
const StorePolicyModal = lazyRetry(() => import('./popups/StorePolicyModal').then((m) => ({ default: m.StorePolicyModal })), 'popup-policy-f');
const GuaranteeModalContent = lazyRetry(() => import('./popups/StoreStoryModals').then((m) => ({ default: m.GuaranteeModalContent })), 'popup-guar-f');
const LocationsModalContent = lazyRetry(() => import('./popups/StoreStoryModals').then((m) => ({ default: m.LocationsModalContent })), 'popup-loc-f');
const ServicesModalContent = lazyRetry(() => import('./popups/StoreStoryModals').then((m) => ({ default: m.ServicesModalContent })), 'popup-srv-f');
const AboutUsModalContent = lazyRetry(() => import('./popups/StoreStoryModals').then((m) => ({ default: m.AboutUsModalContent })), 'popup-about-f');
const VouchersModalContent = lazyRetry(() => import('./popups/PromotionsAndAppModals').then((m) => ({ default: m.VouchersModalContent })), 'popup-vch-f');
const PromotionsModalContent = lazyRetry(() => import('./popups/PromotionsAndAppModals').then((m) => ({ default: m.PromotionsModalContent })), 'popup-pro-f');
const AppDownloadModalContent = lazyRetry(() => import('./popups/PromotionsAndAppModals').then((m) => ({ default: m.AppDownloadModalContent })), 'popup-app-f');

export type PopupType =
  | 'guarantee'
  | 'voucher'
  | 'locations'
  | 'care'
  | 'promotions'
  | 'services'
  | 'shipping'
  | 'wedding-event'
  | 'about'
  | 'app-download'
  | 'custom-design'
  | 'policy'
  | null;

interface InfoPopupsProps {
  activePopup: PopupType;
  onClose: () => void;
}

export const InfoPopups: React.FC<InfoPopupsProps> = ({ activePopup, onClose }) => {
  const { featureFlags } = useStore();
  useBodyScrollLock(Boolean(activePopup));
  if (!activePopup) return null;

  const isWideModal =
    activePopup === 'services' ||
    activePopup === 'care' ||
    activePopup === 'custom-design' ||
    activePopup === 'shipping' ||
    activePopup === 'policy' ||
    activePopup === 'wedding-event';

  return (
    <div
      className="glass-overlay z-[100000] flex items-center justify-center p-3 sm:p-5 md:p-6 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className={`glass-modal-content w-full relative transition-all duration-300 overflow-hidden my-auto max-h-[92dvh] sm:max-h-[88vh] flex flex-col ${
          isWideModal
            ? 'max-w-2xl sm:max-w-3xl md:max-w-4xl'
            : activePopup === 'app-download'
            ? 'max-w-lg md:max-w-2xl'
            : 'max-w-md md:max-w-xl'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button Top Right */}
        <button
          onClick={onClose}
          className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-slate-100/80 hover:bg-slate-200/90 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors z-30 cursor-pointer shadow-2xs"
          title="Đóng cửa sổ"
        >
          <X className="w-4.5 h-4.5" />
        </button>

        {/* Modal Inner Contents (no-scrollbar, safe max-height above bottom dock) */}
        <div className="p-5 sm:p-6 pt-6 overflow-y-auto flex-1 no-scrollbar">
          <Suspense fallback={<div className="py-10 text-center text-xs text-slate-400 font-semibold">Đang tải nội dung...</div>}>
            {activePopup === 'custom-design' && featureFlags.canUseCart && <CustomDesignModal onClose={onClose} />}
            {activePopup === 'policy' && <StorePolicyModal onClose={onClose} />}
            {activePopup === 'care' && <FlowerCareModal onClose={onClose} />}
            {activePopup === 'shipping' && featureFlags.canUseCart && <ShippingPolicyModal onClose={onClose} />}
            {activePopup === 'wedding-event' && <WeddingEventModal onClose={onClose} />}
            {activePopup === 'guarantee' && <GuaranteeModalContent onClose={onClose} />}
            {activePopup === 'locations' && <LocationsModalContent onClose={onClose} />}
            {activePopup === 'services' && <ServicesModalContent onClose={onClose} />}
            {activePopup === 'about' && <AboutUsModalContent onClose={onClose} />}
            {activePopup === 'voucher' && featureFlags.canUseVouchers && <VouchersModalContent onClose={onClose} />}
            {activePopup === 'promotions' && (featureFlags.canUseFlashSale || featureFlags.canUseVouchers) && <PromotionsModalContent onClose={onClose} />}
            {activePopup === 'app-download' && <AppDownloadModalContent onClose={onClose} />}
          </Suspense>
        </div>
      </div>
    </div>
  );
};
