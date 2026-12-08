import React, { useState, useEffect, Suspense } from 'react';
import { useStore } from './context/StoreContext';
import { Header } from './components/Header';
import { MarqueeBanner } from './components/MarqueeBanner';
import { Footer } from './components/Footer';
import { PublicStore } from './pages/PublicStore';
import { CatalogPage } from './pages/CatalogPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { CarePage } from './pages/CarePage';
import { ProductDetailModal } from './components/ProductDetailModal';
import { AuthModal } from './components/AuthModal';
import { MobileBottomDock } from './components/MobileBottomDock';
import { FloatingContactWidget } from './components/FloatingContactWidget';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import { MascotAssistant } from './components/MascotAssistant';
import { SmartFloatingSwitcher } from './components/SmartFloatingSwitcher';
import { InfoPopups, PopupType } from './components/InfoPopups';
import { GlobalInAppToast } from './components/GlobalInAppToast';
import { useBodyScrollLock } from './utils/scrollLock';
import { useResponsiveLayout } from './utils/responsiveLayout';
import { lazyRetry } from './utils/lazyRetry';
import { CheckCircle2, AlertCircle, Info } from 'lucide-react';

const CustomerPortal = lazyRetry(() => import('./pages/CustomerPortal').then((m) => ({ default: m.CustomerPortal })), 'customer-portal-f');
const AdminPortal = lazyRetry(() => import('./pages/AdminPortal').then((m) => ({ default: m.AdminPortal })), 'admin-portal-f');
const OwnerPortal = lazyRetry(() => import('./pages/OwnerPortal').then((m) => ({ default: m.OwnerPortal })), 'owner-portal-f');
const ManagementHeader = lazyRetry(() => import('./components/management/ManagementHeader').then((m) => ({ default: m.ManagementHeader })), 'mgmt-header-f');
const ManagementBottomDock = lazyRetry(() => import('./components/management/ManagementBottomDock').then((m) => ({ default: m.ManagementBottomDock })), 'mgmt-dock-f');
const AdminWeatherAssistant = lazyRetry(() => import('./components/management/AdminWeatherAssistant').then((m) => ({ default: m.AdminWeatherAssistant })), 'mgmt-weather-f');
const QrScannerModal = lazyRetry(() => import('./components/management/QrScannerModal').then((m) => ({ default: m.QrScannerModal })), 'qr-scanner-f');
const AdminLockScreenModal = lazyRetry(() => import('./components/management/AdminLockScreenModal').then((m) => ({ default: m.AdminLockScreenModal })), 'lock-screen-f');
const CartDrawer = lazyRetry(() => import('./components/CartDrawer').then((m) => ({ default: m.CartDrawer })), 'cart-drawer-f');
const FloatingCartWidget = lazyRetry(() => import('./components/FloatingCartWidget').then((m) => ({ default: m.FloatingCartWidget })), 'floating-cart-f');
const CustomerReviewModal = lazyRetry(() => import('./components/CustomerReviewModal').then((m) => ({ default: m.CustomerReviewModal })), 'review-modal-f');
const OrderLookupModal = lazyRetry(() => import('./components/OrderLookupModal').then((m) => ({ default: m.OrderLookupModal })), 'order-lookup-f');
const CustomerOrderQrModal = lazyRetry(() => import('./components/CustomerOrderQrModal').then((m) => ({ default: m.CustomerOrderQrModal })), 'customer-qr-f');

export const AppContent: React.FC = () => {
  useResponsiveLayout();

  const {
    currentView,
    featureFlags,
    toasts,
    isAdmin,
    activeAdminUser,
    activeAdminTab,
    setActiveAdminTab,
    orders,
    products,
    completeOrder,
    selectedProduct,
    isCartOpen,
    isAuthModalOpen,
    isReviewModalOpen,
    setIsReviewModalOpen,
    isSessionLocked
  } = useStore();
  const [activePopup, setActivePopup] = useState<PopupType>(null);
  const [isQrScannerOpen, setIsQrScannerOpen] = useState(false);
  const [isOrderLookupOpen, setIsOrderLookupOpen] = useState(false);
  const [isCustomerQrOpen, setIsCustomerQrOpen] = useState(false);

  // Lock body scroll whenever any global modal is open
  const isAnyModalOpen = Boolean(
    selectedProduct ||
    isCartOpen ||
    isAuthModalOpen ||
    isReviewModalOpen ||
    activePopup ||
    (isQrScannerOpen && Boolean(isAdmin)) ||
    isOrderLookupOpen ||
    isCustomerQrOpen ||
    isSessionLocked
  );
  useBodyScrollLock(isAnyModalOpen);

  const pendingDepositOrdersCount = (orders || []).filter(
    (o) => !o.isDepositPaid && (o.status === 'WAITING_DEPOSIT' || o.status === 'PENDING')
  ).length;

  // Synchronized scroll-dimming for sticky top navigation & announcement banner (60fps rAF throttled, zero jank)
  const [isHeaderScrolled, setIsHeaderScrolled] = useState(false);
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const shouldScroll = window.scrollY > 30;
          setIsHeaderScrolled((prev) => (prev !== shouldScroll ? shouldScroll : prev));
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    const handleOpenCustomDesign = () => setActivePopup('custom-design');
    const handleOpenShipping = () => setActivePopup('shipping');
    const handleOpenWeddingEvent = () => setActivePopup('wedding-event');
    const handleOpenPolicy = () => setActivePopup('policy');
    window.addEventListener('open-custom-design-modal', handleOpenCustomDesign);
    window.addEventListener('open-shipping-modal', handleOpenShipping);
    window.addEventListener('open-wedding-event-modal', handleOpenWeddingEvent);
    window.addEventListener('open-policy-modal', handleOpenPolicy);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('open-custom-design-modal', handleOpenCustomDesign);
      window.removeEventListener('open-shipping-modal', handleOpenShipping);
      window.removeEventListener('open-wedding-event-modal', handleOpenWeddingEvent);
      window.removeEventListener('open-policy-modal', handleOpenPolicy);
    };
  }, [currentView, setActiveAdminTab]);

  const isManagementView = currentView === 'admin' || currentView === 'owner';
  const isEmbeddedInGateway = typeof window !== 'undefined' && window.self !== window.top;

  return (
    <div className="min-h-screen flex flex-col relative selection:bg-emerald-100 selection:text-emerald-900 overflow-x-hidden w-full">
      {/* Background Decorative Ambient Blobs for Glass Effect (Tắt khi nhúng trong Gateway để tối ưu FPS) */}
      {!isEmbeddedInGateway && (
        <div className="bg-ambient-layer">
          <div className="ambient-blob-1" />
          <div className="ambient-blob-2" />
          <div className="ambient-blob-3" />
          <div className="ambient-blob-4" />
          <div className="ambient-blob-5" />
        </div>
      )}

      {/* Top Navigation: ManagementHeader ONLY when authenticated as Admin/Owner; Public Floating Header for Customers */}
      {isManagementView && isAdmin ? (
        <div className={`fixed top-2 sm:top-3 left-0 right-0 z-40 w-full pointer-events-none transition-all duration-300 management-header-wrapper ${
          isAnyModalOpen ? 'opacity-0 pointer-events-none -translate-y-2' : 'opacity-100'
        }`}>
          <div className="pointer-events-auto">
            <Suspense fallback={null}>
              <ManagementHeader
                role={currentView === 'owner' ? 'owner' : 'admin'}
                onNavigateTab={(tab) => setActiveAdminTab(tab)}
              />
            </Suspense>
          </div>
        </div>
      ) : !isManagementView ? (
        <div className={`fixed top-2 sm:top-3 left-0 right-0 z-50 w-full pointer-events-none flex flex-col gap-2 sm:gap-2.5 transition-all duration-200 public-header-wrapper ${
          isAnyModalOpen ? 'opacity-0 pointer-events-none -translate-y-2' : 'opacity-100'
        }`}>
          <div className="pointer-events-auto relative z-20">
            <Header isScrolled={isHeaderScrolled} onOpenPopup={(type) => setActivePopup(type)} />
          </div>
          <div className="pointer-events-auto relative z-10">
            <MarqueeBanner isScrolled={isHeaderScrolled} onOpenPopup={(type) => setActivePopup(type)} />
          </div>
        </div>
      ) : null}

      {/* Active View (Clean dedicated layout for management; spacious top padding for homepage hero & subpages so fixed Header & Marquee never overlap or tuck underneath) */}
      <main className={`flex-1 ${isManagementView ? (isAdmin ? 'pt-[68px] sm:pt-[84px] pb-8' : 'py-8 flex items-center') : currentView === 'store' ? 'pt-[118px] sm:pt-32 pb-2' : 'pt-[124px] sm:pt-[156px] pb-2'}`}>
        <Suspense fallback={<div className="container py-16 text-center text-xs font-semibold text-slate-400">Đang tải...</div>}>
          {currentView === 'store' && <PublicStore />}
          {currentView === 'catalog' && <CatalogPage />}
          {currentView === 'about' && <AboutPage />}
          {currentView === 'contact' && <ContactPage />}
          {currentView === 'care' && <CarePage />}
          {currentView === 'customer' && (featureFlags.canUseAccounts ? <CustomerPortal /> : <PublicStore />)}
          {currentView === 'admin' && <AdminPortal />}
          {currentView === 'owner' && <OwnerPortal />}
        </Suspense>
      </main>

      {/* Customer-Only Elements (Hidden during Management Mode for 100% focus and zero overlap) */}
      {!isManagementView && (
        <>
          {/* Main Footer (Public Storefront Only: store, catalog, about, contact, care - NEVER in admin or customer management) */}
          {!isManagementView && currentView !== 'customer' && (
            <Footer onOpenPopup={(type) => setActivePopup(type)} />
          )}

          {/* Mobile Glass Dock for Guests / Customers (Only when NOT logged in as Admin/Owner and NOT embedded in Gateway) */}
          {!isAdmin && !isEmbeddedInGateway && (
            <MobileBottomDock
              onOpenPopup={(type) => setActivePopup(type)}
              onOpenQrScanner={() => setIsQrScannerOpen(true)}
              onOpenOrderLookup={() => setIsOrderLookupOpen(true)}
              onOpenCustomerQr={() => setIsCustomerQrOpen(true)}
            />
          )}

          {!isEmbeddedInGateway && (
            <>
              {/* Floating Speed Dial & Contact Tooltip (Right Side) */}
              <FloatingContactWidget />

              {/* Floating Draggable Cart Widget (Bottom Right) */}
              {featureFlags.canUseCart && (
                <Suspense fallback={null}>
                  <FloatingCartWidget />
                </Suspense>
              )}

              {/* Floating AI Mascot Assistant (Left Side) */}
              {featureFlags.canUseAiAssistant && <MascotAssistant />}
            </>
          )}

          {/* Smart Auto-Dimming Gateway & Peer Store Switcher (Left Edge) */}
          <SmartFloatingSwitcher />
        </>
      )}

      {/* Modals & Overlays */}
      <ProductDetailModal />
      {featureFlags.canUseCart && (
        <Suspense fallback={null}>
          <CartDrawer />
        </Suspense>
      )}
      <AuthModal />
      {featureFlags.canUseCart && (
        <Suspense fallback={null}>
          <CustomerReviewModal />
        </Suspense>
      )}
      <InfoPopups activePopup={activePopup} onClose={() => setActivePopup(null)} />

      {/* Management Bottom Dock (Mobile Only when logged in as Admin/Owner - Desktop uses Top Navbar) */}
      {isAdmin && (
        <Suspense fallback={null}>
          <ManagementBottomDock
            role={activeAdminUser === 'admin' ? 'admin' : 'owner'}
            activeTab={activeAdminTab}
            onSelectTab={(tab) => setActiveAdminTab(tab)}
            pendingOrdersCount={pendingDepositOrdersCount}
            productsCount={products.length}
            onOpenQrScanner={() => setIsQrScannerOpen(true)}
          />
        </Suspense>
      )}

      {/* Floating Admin Weather & Mascot Assistant (Management View Only) */}
      {isManagementView && isAdmin && (
        <Suspense fallback={null}>
          <AdminWeatherAssistant />
        </Suspense>
      )}

      {/* Global QR Scanner Modal for Admin & Owner */}
      {isAdmin && (
        <Suspense fallback={null}>
          <QrScannerModal
            isOpen={isQrScannerOpen && Boolean(isAdmin)}
            onClose={() => setIsQrScannerOpen(false)}
            orders={orders}
            onCompleteOrder={completeOrder}
          />
        </Suspense>
      )}

      {/* Guest Order Lookup Modal */}
      {featureFlags.canUseCart && (
        <Suspense fallback={null}>
          <OrderLookupModal
            isOpen={isOrderLookupOpen}
            onClose={() => setIsOrderLookupOpen(false)}
          />
        </Suspense>
      )}

      {/* Customer QR Delivery & Point Claim Modal */}
      {featureFlags.canUseCart && (
        <Suspense fallback={null}>
          <CustomerOrderQrModal
            isOpen={isCustomerQrOpen}
            onClose={() => setIsCustomerQrOpen(false)}
            onOpenReviewModal={() => setIsReviewModalOpen(true)}
          />
        </Suspense>
      )}

      {/* Global Scroll-to-top Floating Button (Storefront & Management) */}
      {!isEmbeddedInGateway && <ScrollToTopButton />}

      {/* Global In-App Center Toast & Alert Notification (Fixed Center, Frosted Glass Backdrop) */}
      <GlobalInAppToast />

      {/* Global Auto-Lock Screen on 30-min Inactivity (Mounted at root with 0 top gaps) */}
      {isAdmin && (
        <Suspense fallback={null}>
          <AdminLockScreenModal />
        </Suspense>
      )}
    </div>
  );
};

export default AppContent;
