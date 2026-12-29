import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useStore } from '../context/StoreContext';
import {
  Home,
  Sparkles,
  ShoppingCart,
  User,
  ShoppingBag,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Search,
  Store,
  FileSearch,
  PackageCheck,
  Compass,
  Flower2,
  Palette,
  Truck,
  BookOpen,
  PhoneCall,
  Smartphone,
  Download,
  X,
  Settings,
  ScanLine,
  QrCode,
  Heart
} from 'lucide-react';
import { PopupType } from './InfoPopups';
import { CategoryId } from '../types';
import { useBodyScrollLock } from '../utils/scrollLock';

interface MobileBottomDockProps {
  onOpenCategories?: () => void;
  onOpenPopup?: (type: PopupType) => void;
  onOpenQrScanner?: () => void;
  onOpenOrderLookup?: () => void;
  onOpenCustomerQr?: () => void;
}

export const MobileBottomDock: React.FC<MobileBottomDockProps> = ({
  onOpenCategories,
  onOpenPopup,
  onOpenQrScanner,
  onOpenOrderLookup,
  onOpenCustomerQr,
}) => {
  const {
    currentView,
    setCurrentView,
    cart,
    setIsCartOpen,
    customer,
    isAdmin,
    activeAdminUser,
    setActiveAdminTab,
    isAuthModalOpen,
    setIsAuthModalOpen,
    setAuthModalMode,
    setSelectedCategory,
    navigateToCatalog,
    categories,
    settings,
    featureFlags,
    openPrivateCollection,
  } = useStore();

  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const isLoggedIn = Boolean((customer && featureFlags.canUseAccounts) || isAdmin);
  const zaloHref = `https://zalo.me/${(settings.hotline || '').replace(/[^0-9]/g, '')}`;

  // Unfurl Dock 1 expanded state (when logged in)
  const [isExpanded, setIsExpanded] = useState(false);
  const autoCollapseTimer = useRef<any>(null);

  // Mobile Drawer Sheets (when guest)
  const [isCategorySheetOpen, setIsCategorySheetOpen] = useState(false);
  const [isUtilityMenuOpen, setIsUtilityMenuOpen] = useState(false);

  // Lock background scroll when drawer is open
  useBodyScrollLock(isCategorySheetOpen || isUtilityMenuOpen);

  // Scroll Hide / Reveal state (matching phototiinlove)
  const [hidden, setHidden] = useState(false);
  const [isTouched, setIsTouched] = useState(false);
  const touchTimer = useRef<any>(null);

  const handleUserInteract = () => {
    setIsTouched(true);
    setHidden(false);
    if (touchTimer.current) clearTimeout(touchTimer.current);
    touchTimer.current = setTimeout(() => setIsTouched(false), 600);
  };

  const resetAutoCollapse = useCallback(() => {
    if (autoCollapseTimer.current) clearTimeout(autoCollapseTimer.current);
    autoCollapseTimer.current = setTimeout(() => {
      setIsExpanded(false);
    }, 7500); // 7.5s auto collapse
  }, []);

  // Auto-collapse Unfurl Dock when scrolling
  useEffect(() => {
    if (!isExpanded) {
      if (autoCollapseTimer.current) clearTimeout(autoCollapseTimer.current);
      return;
    }
    resetAutoCollapse();
    let lastY = window.scrollY;
    const handleScroll = () => {
      if (Math.abs(window.scrollY - lastY) > 6) {
        setIsExpanded(false);
      }
      lastY = window.scrollY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (autoCollapseTimer.current) clearTimeout(autoCollapseTimer.current);
    };
  }, [isExpanded, resetAutoCollapse]);

  // Main Dock Scroll Hide / Reveal Effect (hides on scroll, reappears instantly on stop 180ms or bottom mouse)
  useEffect(() => {
    let scrollStopTimer: any = null;
    let lastY = window.scrollY;

    const handleScroll = () => {
      const current = window.scrollY;
      if (Math.abs(current - lastY) > 4 && current > 20) {
        setHidden(true);
      }
      lastY = current;

      clearTimeout(scrollStopTimer);
      scrollStopTimer = setTimeout(() => {
        setHidden(false);
      }, 180);
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (e.clientY >= window.innerHeight - 100) {
        setHidden(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      if (scrollStopTimer) clearTimeout(scrollStopTimer);
    };
  }, []);

  const handleBack = () => {
    handleUserInteract();
    if (currentView !== 'store') {
      setCurrentView('store');
    } else if (window.history.length > 1) {
      window.history.back();
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectCategory = (catId: CategoryId) => {
    setIsExpanded(false);
    setIsCategorySheetOpen(false);
    navigateToCatalog(catId);
  };

  const handleCatalogClick = () => {
    handleUserInteract();
    setIsCategorySheetOpen(false);
    setIsUtilityMenuOpen(false);
    navigateToCatalog('all');
  };

  const handleOrderLookupClick = () => {
    handleUserInteract();
    setIsCategorySheetOpen(false);
    setIsUtilityMenuOpen(false);
    if (onOpenOrderLookup) {
      onOpenOrderLookup();
    } else {
      setAuthModalMode('customer');
      setIsAuthModalOpen(true);
    }
  };

  const handleOpenSearch = () => {
    handleUserInteract();
    setIsCategorySheetOpen(false);
    setIsUtilityMenuOpen(false);
    window.dispatchEvent(new CustomEvent('vv-open-header-search'));
  };

  const handleAdminQuickManage = () => {
    handleUserInteract();
    setIsCategorySheetOpen(false);
    setIsUtilityMenuOpen(false);
    const targetAdminView = (activeAdminUser === 'vvflorielle' || activeAdminUser === 'chuquan') ? 'owner' : 'admin';
    setActiveAdminTab('products');
    setCurrentView(targetAdminView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOrdersClick = () => {
    handleUserInteract();
    setIsCategorySheetOpen(false);
    setIsUtilityMenuOpen(false);
    if (isAdmin) {
      const targetAdminView = (activeAdminUser === 'vvflorielle' || activeAdminUser === 'chuquan') ? 'owner' : 'admin';
      setCurrentView(targetAdminView);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (!featureFlags.canUseCart) {
      if (featureFlags.canUseCollection) {
        openPrivateCollection();
      } else {
        setCurrentView('contact');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else if (customer) {
      setCurrentView('customer');
      setTimeout(() => {
        const el = document.getElementById('customer-orders-section');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      handleOrderLookupClick();
    }
  };

  const handleAccountSwitchClick = () => {
    handleUserInteract();
    setIsCategorySheetOpen(false);
    setIsUtilityMenuOpen(false);
    if (isAdmin) {
      const targetAdminView = (activeAdminUser === 'vvflorielle' || activeAdminUser === 'chuquan') ? 'owner' : 'admin';
      setCurrentView(currentView === targetAdminView ? 'store' : targetAdminView);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (customer) {
      setCurrentView(currentView === 'customer' ? 'store' : 'customer');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setAuthModalMode('customer');
      setIsAuthModalOpen(true);
    }
  };

  return (
    <>
      {/* ================================================================
          DOCK 1: THANH PHỤ MỞ RỘNG (UNFURL DOCK) KHI ĐÃ ĐĂNG NHẬP (MOBILE)
          Nút tròn bánh răng bóng kính 44x44 nhô lên trên dock chính ~12px.
          Bấm bung ra thanh cuộn menu danh mục & cẩm nang, tự thu gọn sau 20s.
          ================================================================ */}
      {isLoggedIn && (
        <div
          className="fixed left-[calc(14px+env(safe-area-inset-left,0px))] bottom-[calc(76px+env(safe-area-inset-bottom,0px))] z-[9991] md:hidden flex items-center pointer-events-auto transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
          onTouchStart={resetAutoCollapse}
          onMouseEnter={resetAutoCollapse}
        >
          <div className={`flex items-center rounded-full bg-white/20 backdrop-blur-xl border border-white/60 shadow-[0_8px_24px_rgba(0,0,0,0.12),inset_0_1px_1px_rgba(255,255,255,0.85)] transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden p-0 ${
            isExpanded ? 'h-11 max-w-[calc(100vw-28px)]' : 'w-11 h-11'
          }`}>
            {/* Nút tròn bánh răng: Chạm để trượt mở hoặc trượt thu gọn (luôn tròn xoe 44x44, không bị ép dẹt) */}
            <button
              type="button"
              onClick={() => {
                handleUserInteract();
                setIsExpanded(!isExpanded);
              }}
              className={`w-11 h-11 rounded-full aspect-square flex items-center justify-center transition-all duration-300 shrink-0 cursor-pointer p-0 select-none ${
                isExpanded
                  ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md'
                  : 'bg-white/80 hover:bg-emerald-50 text-slate-700 hover:text-emerald-700'
              }`}
              title={isExpanded ? 'Thu gọn menu' : 'Mở menu chức năng phụ'}
            >
              <Settings className={`w-5 h-5 transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${isExpanded ? 'rotate-90' : ''}`} />
            </button>

            {/* Khay trượt Slide-out / Slide-in êm ái, thích ứng không tràn viền, chiều cao bằng bánh răng */}
            <div
              className={`overflow-hidden transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] flex items-center ${
                isExpanded
                  ? 'max-w-[calc(100vw-80px)] opacity-100 translate-x-0'
                  : 'max-w-0 opacity-0 -translate-x-4 pointer-events-none'
              }`}
            >
              <nav
                className="flex items-center gap-1 pl-1.5 pr-2 whitespace-nowrap overflow-x-auto no-scrollbar scroll-smooth"
                aria-label="Menu chức năng mở rộng"
              >
                <button
                  type="button"
                  className="h-8 px-2.5 rounded-full hover:bg-white/70 text-slate-800 transition-colors shrink-0 cursor-pointer active:scale-95 flex items-center gap-1"
                  onClick={() => {
                    setIsExpanded(false);
                    handleCatalogClick();
                  }}
                  title="Mẫu hoa tươi"
                >
                  <img src="/icons/clay/icon-catalog-flower-3d.webp" alt="Mẫu hoa" className="w-4 h-4 object-contain shrink-0" />
                  <span className="text-[10.5px] font-bold">Mẫu Hoa</span>
                </button>

                <button
                  type="button"
                  className="h-8 px-2.5 rounded-full hover:bg-white/70 text-slate-800 transition-colors shrink-0 cursor-pointer active:scale-95 flex items-center gap-1"
                  onClick={() => {
                    setIsExpanded(false);
                    setCurrentView('care');
                  }}
                  title="Cẩm nang dưỡng hoa"
                >
                  <img src="/icons/clay/icon-book-open-3d.webp" alt="Cẩm nang" className="w-4 h-4 object-contain shrink-0" />
                  <span className="text-[10.5px] font-bold">Cẩm Nang</span>
                </button>

                <button
                  type="button"
                  className="h-8 px-2.5 rounded-full hover:bg-white/70 text-slate-800 transition-colors shrink-0 cursor-pointer active:scale-95 flex items-center gap-1"
                  onClick={() => {
                    setIsExpanded(false);
                    setCurrentView('about');
                  }}
                  title={featureFlags.canUseCart ? 'Giới thiệu tiệm hoa' : 'Về V&V Florielle'}
                >
                  <img src="/icons/clay/icon-store-3d.webp" alt="Giới thiệu" className="w-4 h-4 object-contain shrink-0" />
                  <span className="text-[10.5px] font-bold">Giới Thiệu</span>
                </button>

                <button
                  type="button"
                  className="h-8 px-2.5 rounded-full hover:bg-white/70 text-slate-800 transition-colors shrink-0 cursor-pointer active:scale-95 flex items-center gap-1"
                  onClick={() => {
                    setIsExpanded(false);
                    setCurrentView('contact');
                  }}
                  title="Liên hệ & Chỉ đường"
                >
                  <img src="/icons/clay/icon-contact-3d.webp" alt="Liên hệ" className="w-4 h-4 object-contain shrink-0" />
                  <span className="text-[10.5px] font-bold">Liên Hệ</span>
                </button>

                {featureFlags.canUseVouchers && (
                <button
                  type="button"
                  className="h-8 px-2.5 rounded-full hover:bg-white/70 text-slate-800 transition-colors shrink-0 cursor-pointer active:scale-95 flex items-center gap-1"
                  onClick={() => {
                    setIsExpanded(false);
                    if (onOpenPopup) onOpenPopup('voucher');
                  }}
                  title="Voucher & Tích điểm"
                >
                  <img src="/icons/clay/icon-gift-3d.webp" alt="Ưu đãi" className="w-4 h-4 object-contain shrink-0" />
                  <span className="text-[10.5px] font-bold">Ưu Đãi</span>
                </button>
                )}
              </nav>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================
          POPOVER 1: MẪU HOA & DỊCH VỤ (MOBILE/TABLET TRÊN DOCK | DESKTOP GIỮA MÀN HÌNH)
          ================================================================ */}
      {isCategorySheetOpen && (
        <div>
          {/* Backdrop mờ nhẹ, click vào đóng menu */}
          <div
            className="fixed inset-0 z-[9991] bg-slate-900/40 backdrop-blur-xs transition-opacity duration-200 pointer-events-auto"
            onClick={() => setIsCategorySheetOpen(false)}
          />
          {/* Floating Card: Sát trên Dock ở Mobile/Tablet, căn giữa màn hình ở Desktop */}
          <div className="fixed inset-x-3 bottom-[74px] sm:bottom-[82px] md:inset-0 md:flex md:items-center md:justify-center md:p-6 z-[9992] pointer-events-none">
            <div className="w-full max-w-[420px] md:max-w-[500px] mx-auto pointer-events-auto p-4 sm:p-5 bg-white/95 dark:bg-[#0d1f1b]/95 backdrop-blur-2xl rounded-[28px] border border-white/90 dark:border-white/15 shadow-[0_16px_40px_rgba(0,0,0,0.22)] space-y-3 max-h-[74vh] md:max-h-[82vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200">
            {/* Header popup */}
            <div className="relative flex items-center justify-between pb-2 border-b border-slate-100 dark:border-white/10">
              <div className="flex items-center gap-2">
                <img src="/icons/clay/icon-catalog-flower-3d.webp" alt="Mẫu hoa" className="w-5 h-5 object-contain" />
                <span className="font-extrabold text-xs text-slate-900 dark:text-white uppercase tracking-wider">Mẫu Hoa &amp; Dịch Vụ</span>
              </div>
              <button
                type="button"
                onClick={() => setIsCategorySheetOpen(false)}
                className="w-7 h-7 rounded-full bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/15 text-slate-500 dark:text-slate-300 hover:text-slate-800 dark:hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                title="Đóng"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Mục 1: Tất Cả Mẫu Hoa */}
            <div
              onClick={() => {
                setIsCategorySheetOpen(false);
                navigateToCatalog('all');
              }}
              className="p-3.5 rounded-2xl bg-gradient-to-r from-emerald-50/90 to-teal-50/80 dark:from-emerald-950/70 dark:to-teal-950/60 border border-emerald-200/80 dark:border-emerald-400/25 text-slate-900 dark:text-white cursor-pointer shadow-xs flex items-center justify-between hover:shadow-md hover:border-emerald-300 dark:hover:border-emerald-400/40 transition-all active:scale-[0.98]"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-white/90 dark:bg-emerald-900/60 border border-emerald-100 dark:border-emerald-400/25 flex items-center justify-center shrink-0 shadow-2xs">
                  <img src="/icons/clay/icon-catalog-flower-3d.webp" alt="Tất cả hoa" className="w-6 h-6 object-contain" />
                </div>
                <div>
                  <div className="font-extrabold text-xs text-slate-900 dark:text-white">
                    Tất Cả Mẫu Hoa
                  </div>
                  <div className="text-[10px] text-slate-600 dark:text-slate-300">Bộ lọc chi tiết, sắp xếp giá &amp; tìm kiếm hoa</div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
            </div>

            {/* Mục 2: Danh Mục Mẫu Hoa Tươi */}
            <div className="space-y-1.5 pt-1">
              <span className="text-[10.5px] font-bold text-slate-400 uppercase tracking-wider">Danh Mục Mẫu Hoa</span>
              <div className="grid grid-cols-2 gap-2">
                {categories.map((cat) => (
                  <div
                    key={cat.id}
                    onClick={() => {
                      setIsCategorySheetOpen(false);
                      handleSelectCategory(cat.id);
                    }}
                    className="p-2.5 rounded-xl bg-slate-50 dark:bg-white/5 hover:bg-emerald-50 dark:hover:bg-emerald-900/35 border border-slate-100 dark:border-white/10 flex items-center gap-2 cursor-pointer active:scale-95 transition-all"
                  >
                    <img src="/icons/clay/icon-catalog-flower-3d.webp" alt={cat.name} className="w-5 h-5 object-contain shrink-0" />
                    <span className="text-xs font-semibold text-slate-800 dark:text-slate-100 truncate">{cat.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Mục 3: Dịch Vụ Hoa Tươi Chuyên Nghiệp */}
            <div className="space-y-1.5 pt-1">
              <span className="text-[10.5px] font-bold text-slate-400 uppercase tracking-wider">Dịch Vụ Hoa Chuyên Nghiệp</span>
              <div className="space-y-2">
                <div
                  onClick={() => {
                    setIsCategorySheetOpen(false);
                    if (!featureFlags.canUseCart) {
                      window.open(zaloHref, '_blank');
                    } else if (onOpenPopup) {
                      onOpenPopup('custom-design');
                    }
                  }}
                  className="p-2.5 rounded-xl bg-slate-50 dark:bg-white/5 hover:bg-emerald-50 dark:hover:bg-emerald-900/35 border border-slate-100 dark:border-white/10 flex items-center justify-between cursor-pointer active:scale-95 transition-all"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-7 h-7 rounded-lg bg-rose-50 dark:bg-rose-950/60 flex items-center justify-center shrink-0">
                      <img src="/icons/clay/icon-services-grid-3d.webp" alt="Thiết kế" className="w-5 h-5 object-contain" />
                    </span>
                    <div>
                      <div className="text-xs font-bold text-slate-800 dark:text-slate-100">Hoa Thiết Kế Riêng Theo Yêu Cầu</div>
                      <div className="text-[10px] text-slate-400">
                        {featureFlags.canUseCart ? 'Gửi ảnh mẫu, chọn ngân sách & duyệt mẫu' : 'Nhắn Zalo trực tiếp để Florist tư vấn chi tiết'}
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 shrink-0">
                    {featureFlags.canUseCart ? 'Mở mẫu →' : 'Nhắn Zalo →'}
                  </span>
                </div>

                {featureFlags.canUseCart && (
                <div
                  onClick={() => {
                    setIsCategorySheetOpen(false);
                    if (onOpenPopup) onOpenPopup('shipping');
                  }}
                  className="p-2.5 rounded-xl bg-slate-50 dark:bg-white/5 hover:bg-emerald-50 dark:hover:bg-emerald-900/35 border border-slate-100 dark:border-white/10 flex items-center justify-between cursor-pointer active:scale-95 transition-all"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-7 h-7 rounded-lg bg-sky-50 dark:bg-sky-950/60 flex items-center justify-center shrink-0">
                      <img src="/icons/clay/icon-delivery-moto-3d.webp" alt="Giao hoa" className="w-5 h-5 object-contain" />
                    </span>
                    <div>
                      <div className="text-xs font-bold text-slate-800 dark:text-slate-100">Giao Hoa Hỏa Tốc (Từ 15P)</div>
                      <div className="text-[10px] text-slate-400">Từ 15P nội thành &amp; 60P ngoại thành Hà Nội</div>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-sky-700 dark:text-sky-300 shrink-0">Giá ship →</span>
                </div>
                )}

                <div
                  onClick={() => {
                    setIsCategorySheetOpen(false);
                    if (onOpenPopup) onOpenPopup('wedding-event');
                  }}
                  className="p-2.5 rounded-xl bg-slate-50 dark:bg-white/5 hover:bg-emerald-50 dark:hover:bg-emerald-900/35 border border-slate-100 dark:border-white/10 flex items-center justify-between cursor-pointer active:scale-95 transition-all"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-7 h-7 rounded-lg bg-amber-50 dark:bg-amber-950/60 flex items-center justify-center shrink-0">
                      <img src="/icons/clay/icon-pricing-3d.webp" alt="Hoa cưới" className="w-5 h-5 object-contain" />
                    </span>
                    <div>
                      <div className="text-xs font-bold text-slate-800 dark:text-slate-100">Hoa Cưới &amp; Sự Kiện</div>
                      <div className="text-[10px] text-slate-400">Hoa cô dâu, trang trí tiệc &amp; hoa chúc mừng</div>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-amber-700 dark:text-amber-300 shrink-0">Chi tiết →</span>
                </div>
              </div>
            </div>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================
          POPOVER 2: TIỆN ÍCH & TRA CỨU (MOBILE/TABLET TRÊN DOCK | DESKTOP GIỮA MÀN HÌNH)
          ================================================================ */}
      {isUtilityMenuOpen && (
        <div>
          {/* Backdrop mờ nhẹ, click vào đóng menu */}
          <div
            className="fixed inset-0 z-[9991] bg-slate-900/40 backdrop-blur-xs transition-opacity duration-200 pointer-events-auto"
            onClick={() => setIsUtilityMenuOpen(false)}
          />
          {/* Floating Card: Sát trên Dock ở Mobile/Tablet, căn giữa màn hình ở Desktop */}
          <div className="fixed inset-x-3 bottom-[74px] sm:bottom-[82px] md:inset-0 md:flex md:items-center md:justify-center md:p-6 z-[9992] pointer-events-none">
            <div className="w-full max-w-[420px] md:max-w-[500px] mx-auto pointer-events-auto p-4 sm:p-5 bg-white/95 dark:bg-[#0d1f1b]/95 backdrop-blur-2xl rounded-[28px] border border-white/90 dark:border-white/15 shadow-[0_16px_40px_rgba(0,0,0,0.22)] space-y-2.5 max-h-[74vh] md:max-h-[82vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200">
            {/* Header popup */}
            <div className="relative flex items-center justify-between pb-2 border-b border-slate-100 dark:border-white/10">
              <div className="flex items-center gap-2">
                <img src="/icons/clay/icon-services-grid-3d.webp" alt="Tiện ích" className="w-5 h-5 object-contain" />
                <span className="font-extrabold text-xs text-slate-900 dark:text-white uppercase tracking-wider">Tiện Ích &amp; Thông Tin Tiệm</span>
              </div>
              <button
                type="button"
                onClick={() => setIsUtilityMenuOpen(false)}
                className="w-7 h-7 rounded-full bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/15 text-slate-500 dark:text-slate-300 hover:text-slate-800 dark:hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                title="Đóng"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* 1. Giới Thiệu (Mở Trang Riêng) */}
            <div
              onClick={() => {
                setIsUtilityMenuOpen(false);
                setCurrentView('about');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="p-3 rounded-2xl bg-white dark:bg-white/5 hover:bg-emerald-50/80 dark:hover:bg-emerald-900/35 border border-slate-200/80 dark:border-white/10 flex items-center justify-between cursor-pointer active:scale-95 transition-all shadow-2xs"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 flex items-center justify-center shrink-0">
                  <img src="/icons/clay/icon-store-3d.webp" alt="Giới thiệu" className="w-6 h-6 object-contain" />
                </div>
                <div>
                  <div className="font-bold text-xs text-slate-900 dark:text-white">
                    {featureFlags.canUseCart ? 'Giới Thiệu Tiệm Hoa V&V Florielle' : 'Về V&V Florielle'}
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">
                    {featureFlags.canUseCart ? 'Tiệm Hoa V&V Florielle • Câu chuyện nghệ thuật hoa' : 'Hoa Nghệ Thuật • Câu chuyện thương hiệu'}
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
            </div>

            {/* 2. Cẩm Nang Dưỡng Hoa (Mở Popup Thư Viện Kiến Thức) */}
            <div
              onClick={() => {
                setIsUtilityMenuOpen(false);
                if (onOpenPopup) onOpenPopup('care');
              }}
              className="p-3 rounded-2xl bg-white dark:bg-white/5 hover:bg-emerald-50/80 dark:hover:bg-emerald-900/35 border border-slate-200/80 dark:border-white/10 flex items-center justify-between cursor-pointer active:scale-95 transition-all shadow-2xs"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-amber-50 dark:bg-amber-950/60 flex items-center justify-center shrink-0">
                  <img src="/icons/clay/icon-book-open-3d.webp" alt="Cẩm nang" className="w-6 h-6 object-contain" />
                </div>
                <div>
                  <div className="font-bold text-xs text-slate-900 dark:text-white">Cẩm Nang &amp; Ý Nghĩa Hoa</div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">Bí quyết giữ hoa 7 ngày &amp; ý nghĩa các loài hoa</div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
            </div>

            {/* 3. Liên Hệ & Bản Đồ (Mở Trang Riêng) */}
            <div
              onClick={() => {
                setIsUtilityMenuOpen(false);
                setCurrentView('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="p-3 rounded-2xl bg-white dark:bg-white/5 hover:bg-emerald-50/80 dark:hover:bg-emerald-900/35 border border-slate-200/80 dark:border-white/10 flex items-center justify-between cursor-pointer active:scale-95 transition-all shadow-2xs"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-rose-50 dark:bg-rose-950/60 flex items-center justify-center shrink-0">
                  <img src="/icons/clay/icon-contact-3d.webp" alt="Liên hệ" className="w-6 h-6 object-contain" />
                </div>
                <div>
                  <div className="font-bold text-xs text-slate-900 dark:text-white">
                    {featureFlags.canUseCart ? 'Thông Tin Liên Hệ & Tiệm' : 'Thông Tin Liên Hệ'}
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">Hotline: {settings.hotline || '0973.973.161'} • Mở cửa {settings.openingHours || '07:30 - 22:00'}</div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
            </div>

            {/* 4. Tra Cứu Đơn Hàng & VietQR */}
            {featureFlags.canUseCart && (
            <div
              onClick={() => {
                setIsUtilityMenuOpen(false);
                handleOrderLookupClick();
              }}
              className="p-3 rounded-2xl bg-white dark:bg-white/5 hover:bg-emerald-50/80 dark:hover:bg-emerald-900/35 border border-slate-200/80 dark:border-white/10 flex items-center justify-between cursor-pointer active:scale-95 transition-all shadow-2xs"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-sky-50 dark:bg-sky-950/60 flex items-center justify-center shrink-0">
                  <img src="/icons/clay/icon-orders-3d.webp" alt="Tra cứu đơn" className="w-6 h-6 object-contain" />
                </div>
                <div>
                  <div className="font-bold text-xs text-slate-900 dark:text-white">Tra Cứu Tình Trạng Đơn Hàng</div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">Xem tiến độ cắm hoa &amp; đối soát cọc VietQR</div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
            </div>
            )}

            {/* 5. Cài Đặt & Tải App APK */}
            <div
              onClick={() => {
                setIsUtilityMenuOpen(false);
                if (onOpenPopup) onOpenPopup('app-download');
              }}
              className="p-3 rounded-2xl bg-emerald-50/90 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-400/25 flex items-center justify-between cursor-pointer active:scale-95 transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-900/60 flex items-center justify-center shrink-0">
                  <img src="/icons/2d-clean/icon-smartphone-2d.webp" alt="Tải App APK" className="w-6 h-6 object-contain" />
                </div>
                <div>
                  <span className="font-bold text-xs text-emerald-950 dark:text-emerald-200 block">Tải App APK Android</span>
                  <div className="text-[10px] text-slate-600 dark:text-slate-300">File cài đặt chính thức cho điện thoại</div>
                </div>
              </div>
              <img src="/icons/2d-clean/icon-download-2d.webp" alt="" className="w-4 h-4 object-contain shrink-0" />
            </div>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================
          DOCK CHÍNH (5 NÚT CÔNG KHAI KHI GUEST / 5 NÚT ĐIỀU HÀNH KHI LOGGED IN)
          ================================================================ */}
      <nav
        className={`management-bottom-nav ${hidden && !isTouched ? 'management-nav-hidden' : ''}`}
        aria-label="Thanh điều hướng chính"
        onTouchStart={handleUserInteract}
        onMouseEnter={handleUserInteract}
      >
        {isLoggedIn ? (
          // ==================== ĐÃ ĐĂNG NHẬP (QUẢN TRỊ / KHÁCH HÀNG) ====================
          <>
            {/* 1. Quay lại */}
            <button
              type="button"
              onClick={handleBack}
              className="min-w-0 flex-1 flex flex-col items-center justify-center h-[48px] py-0.5 px-0.5 rounded-2xl text-slate-600 hover:text-emerald-800 transition-all active:scale-95 cursor-pointer"
              title="Quay lại"
            >
              <img src="/icons/clay/icon-back-3d.webp" alt="Quay lại" className="w-6 h-6 object-contain drop-shadow-xs mb-0.5 shrink-0" />
              <span className="text-[10px] sm:text-[10.5px] font-bold leading-snug tracking-tight truncate max-w-full text-center">Quay Lại</span>
            </button>

            {/* 2. Mẫu hoa */}
            <button
              type="button"
              onClick={handleCatalogClick}
              className={`min-w-0 flex-1 flex flex-col items-center justify-center h-[48px] py-0.5 px-0.5 rounded-2xl transition-all active:scale-95 cursor-pointer ${
                currentView === 'catalog'
                  ? 'bg-white/75 backdrop-blur-md border border-white/90 shadow-[0_2px_8px_rgba(0,0,0,0.06),inset_0_1px_1px_rgba(255,255,255,0.9)] text-emerald-950 font-extrabold'
                  : 'text-slate-600 hover:text-emerald-800'
              }`}
              title="Khám phá mẫu hoa tươi"
            >
              <img src="/icons/clay/icon-catalog-flower-3d.webp" alt="Mẫu hoa" className="w-6 h-6 object-contain drop-shadow-xs mb-0.5 shrink-0" />
              <span className="text-[10px] sm:text-[10.5px] font-bold leading-snug tracking-tight truncate max-w-full text-center">Mẫu Hoa</span>
            </button>

            {/* 3. NÚT FAB TRUNG TÂM NỔI LÊN (THEO VAI TRÒ & CHẾ ĐỘ WEB) */}
            <div className="min-w-0 flex-1 flex justify-center items-center h-full">
              {isAdmin ? (
                featureFlags.canUseCart ? (
                  <button
                    type="button"
                    onClick={() => {
                      handleUserInteract();
                      if (onOpenQrScanner) {
                        onOpenQrScanner();
                      } else {
                        handleOrdersClick();
                      }
                    }}
                    className="w-[52px] h-[52px] md:w-14 md:h-14 -mt-5 shrink-0 rounded-full bg-gradient-to-tr from-emerald-600 via-teal-600 to-emerald-700 hover:from-teal-600 hover:to-emerald-600 text-white shadow-[0_0_0_2.5px_rgba(255,255,255,0.95),0_8px_20px_rgba(5,150,105,0.45),inset_0_2px_3px_rgba(255,255,255,0.85)] md:shadow-[0_0_0_4px_rgba(255,255,255,0.95),0_8px_20px_rgba(5,150,105,0.45),inset_0_2px_3px_rgba(255,255,255,0.85)] flex items-center justify-center relative active:scale-90 transition-transform group p-3 cursor-pointer"
                    title="Quét mã QR đơn hàng (Camera thực tế)"
                  >
                    <img src="/icons/clay/icon-scan-qr-3d.webp" alt="Quét QR" className="w-7 h-7 md:w-8 md:h-8 object-contain drop-shadow-sm group-hover:scale-110 transition-transform" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleAdminQuickManage}
                    className="w-[52px] h-[52px] md:w-14 md:h-14 -mt-5 shrink-0 rounded-full bg-gradient-to-tr from-emerald-600 via-teal-600 to-emerald-700 hover:from-teal-600 hover:to-emerald-600 text-white shadow-[0_0_0_2.5px_rgba(255,255,255,0.95),0_8px_20px_rgba(5,150,105,0.45),inset_0_2px_3px_rgba(255,255,255,0.85)] flex items-center justify-center relative active:scale-90 transition-transform group p-3 cursor-pointer"
                    title="Mở nhanh Quản lý Mẫu Hoa"
                  >
                    <img src="/icons/clay/icon-store-3d.webp" alt="Quản lý" className="w-7 h-7 md:w-8 md:h-8 object-contain drop-shadow-sm group-hover:scale-110 transition-transform" />
                  </button>
                )
              ) : featureFlags.canUseCart ? (
                <button
                  type="button"
                  onClick={() => {
                    handleUserInteract();
                    if (onOpenCustomerQr) {
                      onOpenCustomerQr();
                    } else {
                      handleOrdersClick();
                    }
                  }}
                  className="w-[52px] h-[52px] md:w-14 md:h-14 -mt-5 shrink-0 rounded-full bg-gradient-to-tr from-emerald-600 via-teal-600 to-emerald-700 hover:from-teal-600 hover:to-emerald-600 text-white shadow-[0_0_0_2.5px_rgba(255,255,255,0.95),0_8px_20px_rgba(5,150,105,0.45),inset_0_2px_3px_rgba(255,255,255,0.85)] md:shadow-[0_0_0_4px_rgba(255,255,255,0.95),0_8px_20px_rgba(5,150,105,0.45),inset_0_2px_3px_rgba(255,255,255,0.85)] flex items-center justify-center relative active:scale-90 transition-transform group p-3 cursor-pointer"
                  title="Mã nhận đơn & Tích điểm QR"
                >
                  <img src="/icons/clay/icon-qr-3d.webp" alt="Mã QR" className="w-7 h-7 md:w-8 md:h-8 object-contain drop-shadow-sm group-hover:scale-110 transition-transform" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleOpenSearch}
                  className="w-[52px] h-[52px] md:w-14 md:h-14 -mt-5 shrink-0 rounded-full bg-gradient-to-tr from-emerald-600 via-teal-600 to-emerald-700 hover:from-teal-600 hover:to-emerald-600 text-white shadow-[0_0_0_2.5px_rgba(255,255,255,0.95),0_8px_20px_rgba(5,150,105,0.45),inset_0_2px_3px_rgba(255,255,255,0.85)] flex items-center justify-center relative active:scale-90 transition-transform group p-3 cursor-pointer"
                  title="Tìm kiếm mẫu hoa"
                >
                  <img src="/icons/clay/icon-search-3d.webp" alt="Tìm kiếm" className="w-7 h-7 md:w-8 md:h-8 object-contain drop-shadow-sm group-hover:scale-110 transition-transform" />
                </button>
              )}
            </div>

            {/* 4. Đơn hàng / Bộ sưu tập */}
            <button
              type="button"
              onClick={handleOrdersClick}
              className={`min-w-0 flex-1 flex flex-col items-center justify-center h-[48px] py-0.5 px-0.5 rounded-2xl transition-all active:scale-95 cursor-pointer ${
                (currentView === 'customer' || currentView === 'admin' || currentView === 'owner')
                  ? 'bg-white/75 backdrop-blur-md border border-white/90 shadow-[0_2px_8px_rgba(0,0,0,0.06),inset_0_1px_1px_rgba(255,255,255,0.9)] text-emerald-950 font-extrabold'
                  : 'text-slate-600 hover:text-emerald-800'
              }`}
              title={featureFlags.canUseCart || isAdmin ? 'Quản lý & Theo dõi đơn hàng' : 'Xem Bộ sưu tập mẫu đã lưu'}
            >
              {!isAdmin && !featureFlags.canUseCart && featureFlags.canUseCollection ? (
                <>
                  <img src="/icons/icon-heart-3d.png" alt="Bộ sưu tập" className="w-6 h-6 object-contain drop-shadow-xs mb-0.5 shrink-0" />
                  <span className="text-[10px] sm:text-[10.5px] font-bold leading-snug tracking-tight truncate max-w-full text-center">Bộ Sưu Tập</span>
                </>
              ) : (
                <>
                  <img src="/icons/clay/icon-orders-3d.webp" alt="Đơn hàng" className="w-6 h-6 object-contain drop-shadow-xs mb-0.5 shrink-0" />
                  <span className="text-[10px] sm:text-[10.5px] font-bold leading-snug tracking-tight truncate max-w-full text-center">
                    {isAdmin && !featureFlags.canUseCart ? 'Quản Lý' : 'Đơn Hàng'}
                  </span>
                </>
              )}
            </button>

            {/* 5. Tài khoản / Quản trị */}
            <button
              type="button"
              onClick={handleAccountSwitchClick}
              className="min-w-0 flex-1 flex flex-col items-center justify-center h-[48px] py-0.5 px-0.5 rounded-2xl text-slate-600 hover:text-emerald-800 transition-all active:scale-95 cursor-pointer"
              title={isAdmin ? ((currentView === 'admin' || currentView === 'owner') ? 'Chuyển sang Xem Web' : 'Vào Trang Quản Trị') : (currentView === 'customer' ? (featureFlags.canUseCart ? 'Chuyển sang Cửa Hàng' : 'Về Trang Chủ') : 'Vào Trang Tài Khoản')}
            >
              {isAdmin ? (
                (currentView === 'admin' || currentView === 'owner') ? (
                  <>
                    <img src="/icons/clay/icon-store-3d.webp" alt="Xem Web" className="w-6 h-6 object-contain drop-shadow-xs mb-0.5 shrink-0" />
                    <span className="text-[10px] sm:text-[10.5px] font-bold text-purple-900 leading-snug tracking-tight truncate max-w-full text-center">Xem Web</span>
                  </>
                ) : (
                  <>
                    <img src="/icons/clay/icon-shield-3d.webp" alt="Quản trị" className="w-6 h-6 object-contain drop-shadow-xs mb-0.5 shrink-0" />
                    <span className="text-[10px] sm:text-[10.5px] font-bold text-purple-900 leading-snug tracking-tight truncate max-w-full text-center">Quản Trị</span>
                  </>
                )
              ) : currentView === 'customer' ? (
                <>
                  <img src="/icons/clay/icon-store-3d.webp" alt="Trang chủ" className="w-6 h-6 object-contain drop-shadow-xs mb-0.5 shrink-0" />
                  <span className="text-[10px] sm:text-[10.5px] font-bold text-emerald-900 leading-snug tracking-tight truncate max-w-full text-center">
                    {featureFlags.canUseCart ? 'Cửa Hàng' : 'Trang Chủ'}
                  </span>
                </>
              ) : (
                <>
                  <img src="/icons/clay/icon-user-bright-3d.webp" alt="Tài khoản" className="w-6 h-6 object-contain drop-shadow-xs mb-0.5 shrink-0" />
                  <span className="text-[10px] sm:text-[10.5px] font-bold text-emerald-900 leading-snug tracking-tight truncate max-w-full text-center">
                    {customer ? customer.fullName.split(' ').slice(-1)[0] : 'Tài Khoản'}
                  </span>
                </>
              )}
            </button>
          </>
        ) : (
          // ==================== CHƯA ĐĂNG NHẬP (1 THANH CHÍNH 5 NÚT CÔNG KHAI) ====================
          <>
            {/* 1. Trang chủ */}
            <button
              type="button"
              onClick={() => {
                handleUserInteract();
                setIsCategorySheetOpen(false);
                setIsUtilityMenuOpen(false);
                setCurrentView('store');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`min-w-0 flex-1 flex flex-col items-center justify-center h-[48px] py-0.5 px-0.5 rounded-2xl transition-all active:scale-95 cursor-pointer ${
                currentView === 'store' && !isCategorySheetOpen && !isUtilityMenuOpen
                  ? 'bg-white/75 backdrop-blur-md border border-white/90 shadow-[0_2px_8px_rgba(0,0,0,0.06),inset_0_1px_1px_rgba(255,255,255,0.9)] text-emerald-950 font-extrabold'
                  : 'text-slate-600 hover:text-emerald-800'
              }`}
              title={featureFlags.canUseCart ? 'Trang chủ tiệm hoa' : 'Trang chủ V&V Florielle'}
            >
              <img src="/icons/icon-home-3d.png" alt="Trang chủ" className="w-6 h-6 object-contain drop-shadow-xs mb-0.5 shrink-0" />
              <span className="text-[10px] sm:text-[10.5px] font-bold leading-snug tracking-tight truncate max-w-full text-center">Trang Chủ</span>
            </button>

            {/* 2. Danh mục & Dịch vụ mẫu hoa */}
            <button
              type="button"
              onClick={() => {
                handleUserInteract();
                setIsUtilityMenuOpen(false);
                setIsCategorySheetOpen(!isCategorySheetOpen);
              }}
              className={`min-w-0 flex-1 flex flex-col items-center justify-center h-[48px] py-0.5 px-0.5 rounded-2xl transition-all active:scale-95 cursor-pointer ${
                isCategorySheetOpen || currentView === 'catalog'
                  ? 'bg-white/75 backdrop-blur-md border border-white/90 shadow-[0_2px_8px_rgba(0,0,0,0.06),inset_0_1px_1px_rgba(255,255,255,0.9)] text-emerald-950 font-extrabold'
                  : 'text-slate-600 hover:text-emerald-800'
              }`}
              title="Mẫu hoa & Dịch vụ"
            >
              <img src="/icons/clay/icon-catalog-flower-3d.webp" alt="Mẫu hoa" className="w-6 h-6 object-contain drop-shadow-xs mb-0.5 shrink-0" />
              <span className="text-[10px] sm:text-[10.5px] font-bold leading-snug tracking-tight truncate max-w-full text-center">Mẫu Hoa</span>
            </button>

            {/* 3. NÚT TRUNG TÂM NỔI LÊN (GUEST: Tra cứu đơn khi mở Giỏ hàng / Tìm kiếm khi Trưng bày) */}
            <div className="min-w-0 flex-1 flex justify-center items-center h-full">
              {featureFlags.canUseCart ? (
              <button
                type="button"
                onClick={() => {
                  handleUserInteract();
                  setIsCategorySheetOpen(false);
                  setIsUtilityMenuOpen(false);
                  if (onOpenOrderLookup) {
                    onOpenOrderLookup();
                  } else {
                    handleOrderLookupClick();
                  }
                }}
                className="w-[52px] h-[52px] md:w-14 md:h-14 -mt-5 shrink-0 rounded-full bg-gradient-to-tr from-amber-500 via-orange-500 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white shadow-[0_0_0_2.5px_rgba(255,255,255,0.95),0_8px_20px_rgba(249,115,22,0.45),inset_0_2px_3px_rgba(255,255,255,0.85)] md:shadow-[0_0_0_4px_rgba(255,255,255,0.95),0_8px_20px_rgba(249,115,22,0.45),inset_0_2px_3px_rgba(255,255,255,0.85)] flex items-center justify-center relative active:scale-90 transition-transform group p-3 cursor-pointer"
                title="Tra cứu tiến độ đơn hàng (Theo SĐT hoặc Mã 6 số)"
              >
                <img src="/icons/clay/icon-orders-3d.webp" alt="Tra cứu đơn" className="w-7 h-7 md:w-8 md:h-8 object-contain drop-shadow-sm group-hover:scale-110 transition-transform" />
              </button>
              ) : (
              <button
                type="button"
                onClick={handleOpenSearch}
                className="w-[52px] h-[52px] md:w-14 md:h-14 -mt-5 shrink-0 rounded-full bg-gradient-to-tr from-emerald-600 via-teal-600 to-emerald-700 hover:from-teal-600 hover:to-emerald-600 text-white shadow-[0_0_0_2.5px_rgba(255,255,255,0.95),0_8px_20px_rgba(5,150,105,0.45),inset_0_2px_3px_rgba(255,255,255,0.85)] flex items-center justify-center relative active:scale-90 transition-transform group p-3 cursor-pointer"
                title="Tìm kiếm mẫu hoa"
              >
                <img src="/icons/clay/icon-search-3d.webp" alt="Tìm kiếm" className="w-7 h-7 md:w-8 md:h-8 object-contain drop-shadow-sm group-hover:scale-110 transition-transform" />
              </button>
              )}
            </div>

            {/* 4. Tiện ích (Giới thiệu, Cẩm nang, Liên hệ, Tra cứu) */}
            <button
              type="button"
              onClick={() => {
                handleUserInteract();
                setIsCategorySheetOpen(false);
                setIsUtilityMenuOpen(!isUtilityMenuOpen);
              }}
              className={`min-w-0 flex-1 flex flex-col items-center justify-center h-[48px] py-0.5 px-0.5 rounded-2xl transition-all active:scale-95 cursor-pointer ${
                isUtilityMenuOpen || currentView === 'about' || currentView === 'contact' || currentView === 'care'
                  ? 'bg-white/75 backdrop-blur-md border border-white/90 shadow-[0_2px_8px_rgba(0,0,0,0.06),inset_0_1px_1px_rgba(255,255,255,0.9)] text-emerald-950 font-extrabold'
                  : 'text-slate-600 hover:text-emerald-800'
              }`}
              title="Tiện ích & Tra cứu"
            >
              <img src="/icons/clay/icon-services-grid-3d.webp" alt="Tiện ích" className="w-6 h-6 object-contain drop-shadow-xs mb-0.5 shrink-0" />
              <span className="text-[10px] sm:text-[10.5px] font-bold leading-snug tracking-tight truncate max-w-full text-center">Tiện Ích</span>
            </button>

            {/* 5. Đăng nhập (chỉ hiện khi bật hệ thống tài khoản, nếu tắt đổi thành Liên hệ) */}
            {featureFlags.canUseAccounts ? (
            <button
              type="button"
              onClick={() => {
                handleUserInteract();
                setIsCategorySheetOpen(false);
                setIsUtilityMenuOpen(false);
                setAuthModalMode('customer');
                setIsAuthModalOpen(true);
              }}
              className={`min-w-0 flex-1 flex flex-col items-center justify-center h-[48px] py-0.5 px-0.5 rounded-2xl transition-all active:scale-95 cursor-pointer ${
                isAuthModalOpen
                  ? 'bg-white/75 backdrop-blur-md border border-white/90 shadow-[0_2px_8px_rgba(0,0,0,0.06),inset_0_1px_1px_rgba(255,255,255,0.9)] text-emerald-950 font-extrabold'
                  : 'text-slate-600 hover:text-emerald-800'
              }`}
              title="Đăng nhập tài khoản"
            >
              <img src="/icons/clay/icon-user-bright-3d.webp" alt="Đăng nhập" className="w-6 h-6 object-contain drop-shadow-xs mb-0.5 shrink-0" />
              <span className="text-[10px] sm:text-[10.5px] font-bold leading-snug tracking-tight truncate max-w-full text-center">Đăng Nhập</span>
            </button>
            ) : (
            <button
              type="button"
              onClick={() => {
                handleUserInteract();
                setIsCategorySheetOpen(false);
                setIsUtilityMenuOpen(false);
                setCurrentView('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`min-w-0 flex-1 flex flex-col items-center justify-center h-[48px] py-0.5 px-0.5 rounded-2xl transition-all active:scale-95 cursor-pointer ${
                currentView === 'contact'
                  ? 'bg-white/75 backdrop-blur-md border border-white/90 shadow-[0_2px_8px_rgba(0,0,0,0.06),inset_0_1px_1px_rgba(255,255,255,0.9)] text-emerald-950 font-extrabold'
                  : 'text-slate-600 hover:text-emerald-800'
              }`}
              title={featureFlags.canUseCart ? 'Liên hệ tiệm hoa' : 'Liên hệ V&V Florielle'}
            >
              <img src="/icons/clay/icon-contact-3d.webp" alt="Liên hệ" className="w-6 h-6 object-contain drop-shadow-xs mb-0.5 shrink-0" />
              <span className="text-[10px] sm:text-[10.5px] font-bold leading-snug tracking-tight truncate max-w-full text-center">Liên Hệ</span>
            </button>
            )}
          </>
        )}
      </nav>
    </>
  );
};
