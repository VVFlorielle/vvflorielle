import React, { useState, useEffect, useRef } from 'react';
import {
  ScanLine,
  LayoutTemplate,
  Settings,
  Bell,
  CheckCircle2,
  AlertCircle,
  Volume2,
  VolumeX,
  X
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export interface ManagementBottomDockProps {
  role?: 'admin' | 'owner';
  activeTab?: string;
  onSelectTab?: (tab: any) => void;
  pendingOrdersCount?: number;
  productsCount?: number;
  onOpenQrScanner: () => void;
}

export const ManagementBottomDock: React.FC<ManagementBottomDockProps> = ({
  role = 'admin',
  activeTab = 'dashboard',
  onSelectTab,
  pendingOrdersCount = 0,
  productsCount = 0,
  onOpenQrScanner
}) => {
  const { currentView, setCurrentView, activeAdminUser, featureFlags } = useStore();
  const isStorefront =
    currentView === 'store' ||
    currentView === 'care' ||
    currentView === 'about' ||
    currentView === 'contact' ||
    currentView === 'catalog';

  const isOwner = role === 'owner' || activeAdminUser === 'vvflorielle' || activeAdminUser === 'chuquan';
  const targetAdminView = isOwner ? 'owner' : 'admin';

  // Mobile Unfurl Dock state (Thanh dock ẩn phụ mở rộng - chỉ xuất hiện ở Mobile khi ở trang web ngoài)
  const [isUnfurlExpanded, setIsUnfurlExpanded] = useState(false);
  const collapseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Notification popover state (nếu cần mở từ dock)
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isSoundMuted, setIsSoundMuted] = useState(false);

  // Scroll Hide / Reveal Effect (hides on scroll, reappears instantly on stop 180ms or bottom mouse)
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let scrollStopTimer: ReturnType<typeof setTimeout> | null = null;
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      if (Math.abs(currentY - lastScrollY) > 4) {
        setIsUnfurlExpanded(false);
        if (currentY > 20) {
          setHidden(true);
        }
      }
      lastScrollY = currentY;

      if (scrollStopTimer) clearTimeout(scrollStopTimer);
      scrollStopTimer = setTimeout(() => {
        setHidden(false);
      }, 180);
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (e.clientY >= window.innerHeight - 90) {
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

  const resetAutoCollapse = () => {
    if (collapseTimerRef.current) clearTimeout(collapseTimerRef.current);
    if (isUnfurlExpanded) {
      collapseTimerRef.current = setTimeout(() => {
        setIsUnfurlExpanded(false);
      }, 7500);
    }
  };

  useEffect(() => {
    resetAutoCollapse();
    return () => {
      if (collapseTimerRef.current) clearTimeout(collapseTimerRef.current);
    };
  }, [isUnfurlExpanded]);

  // NÚT 1: QUAY LẠI
  const handleGoBack = () => {
    setIsNotificationOpen(false);
    if (!isStorefront && activeTab !== 'dashboard') {
      onSelectTab?.('dashboard');
    } else if (isStorefront) {
      setCurrentView(targetAdminView);
      onSelectTab?.('dashboard');
    } else {
      if (window.history.length > 1) {
        window.history.back();
      } else {
        setCurrentView('store');
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // NÚT 2: TÙY THEO VAI TRÒ & CHẾ ĐỘ WEB
  // - CHẾ ĐỘ TRƯNG BÀY: ĐỒNG NHẤT THÀNH VIÊN (customers / products)
  // - BÁN HÀNG ĐẦY ĐỦ: CHỦ TIỆM -> BẢNG GIÁ (pricing) / ADMIN -> THÀNH VIÊN (customers)
  const handleRoleAction = () => {
    setIsNotificationOpen(false);
    if (!featureFlags.canUseCart) {
      setCurrentView(targetAdminView);
      onSelectTab?.(featureFlags.canUseAccounts ? 'customers' : 'products');
    } else if (isOwner) {
      setCurrentView(targetAdminView);
      onSelectTab?.('pricing');
    } else {
      setCurrentView('admin');
      onSelectTab?.(featureFlags.canUseAccounts ? 'customers' : 'products');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // NÚT 3 (TRƯNG BÀY): QUẢN LÝ GIAO DIỆN WEB (cms)
  const handleOpenCmsCenter = () => {
    setIsNotificationOpen(false);
    setCurrentView(targetAdminView);
    onSelectTab?.('cms');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // NÚT 4: NÚT CHUYỂN ĐỔI THÔNG MINH 2 CHIỀU (QUẢN TRỊ <-> TRANG WEB)
  const handleSmartSwitch = () => {
    setIsNotificationOpen(false);
    if (isStorefront) {
      setCurrentView(targetAdminView);
      onSelectTab?.('dashboard');
    } else {
      setCurrentView('store');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // NÚT 5: TÙY THEO VAI TRÒ & CHẾ ĐỘ WEB
  // - CHẾ ĐỘ TRƯNG BÀY: ĐỒNG NHẤT CHẾ ĐỘ WEB (compliance)
  // - BÁN HÀNG ĐẦY ĐỦ: CHỦ TIỆM -> ĐƠN HÀNG (orders) / ADMIN -> GIAO DIỆN (cms)
  const handleSlot5Action = () => {
    setIsNotificationOpen(false);
    if (!featureFlags.canUseCart) {
      setCurrentView(targetAdminView);
      onSelectTab?.('compliance');
    } else if (isOwner) {
      setCurrentView(targetAdminView);
      onSelectTab?.('orders');
    } else {
      setCurrentView('admin');
      onSelectTab?.('cms');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* ================================================================
          DOCK 1: THANH DOCK ẨN PHỤ MỞ RỘNG (CHỈ XUẤT HIỆN TRÊN MOBILE & KHI Ở TRANG WEB NGOÀI)
          - Chiều cao cố định chuẩn h-11 (44px) đúng bằng icon bánh răng, KHÔNG PHỒNG TO.
          - Hiệu ứng trượt êm ái tự nhiên, các icon nhỏ gọn vừa vặn hiển thị trọn vẹn 100%.
          ================================================================ */}
      {isStorefront && (
        <div
          className={`fixed bottom-[72px] sm:bottom-[78px] z-[75] md:hidden flex items-center pointer-events-auto transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isNotificationOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'
          } ${
            isUnfurlExpanded
              ? 'inset-x-2'
              : 'left-3 w-11'
          }`}
          onTouchStart={resetAutoCollapse}
        >
          <div
            className={`flex items-center rounded-full bg-white/40 backdrop-blur-xl border border-white/70 shadow-[0_8px_24px_rgba(0,0,0,0.12),inset_0_1px_1px_rgba(255,255,255,0.9)] transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden p-0.5 ${
              isUnfurlExpanded ? 'h-11 w-full justify-between' : 'w-11 h-11'
            }`}
          >
            {/* Nút tròn bánh răng 44px tinh tế (Luôn tròn xoe 44x44, không bị ép dẹt) */}
            <button
              type="button"
              onClick={() => setIsUnfurlExpanded(!isUnfurlExpanded)}
              className="w-10 h-10 rounded-full aspect-square flex items-center justify-center bg-gradient-to-tr from-rose-500 to-pink-500 text-white shadow-md shrink-0 cursor-pointer p-0 hover:scale-105 active:scale-95 transition-all duration-300 select-none"
              title={isUnfurlExpanded ? 'Thu gọn menu' : 'Mở menu điều hướng website nhanh'}
            >
              <Settings className={`w-5 h-5 transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${isUnfurlExpanded ? 'rotate-90' : 'rotate-0'}`} />
            </button>

            {/* Dãy nút dọc nhỏ gọn trượt ra êm mượt, chia đều 100% không bị ngắn tũn */}
            {isUnfurlExpanded && (
              <nav className="flex-1 flex items-center justify-around gap-0.5 pl-1 pr-1.5 overflow-hidden whitespace-nowrap animate-in fade-in slide-in-from-left-2 duration-300">
                {/* 1. Trang Chủ */}
                <button
                  type="button"
                  onClick={() => {
                    setIsUnfurlExpanded(false);
                    setCurrentView('store');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="flex flex-col items-center justify-center py-1 px-1 flex-1 min-w-0 rounded-xl hover:bg-white/80 active:scale-95 transition-all cursor-pointer shrink-0"
                  title="Về Trang Chủ"
                >
                  <img src="/icons/icon-home-3d.png" alt="Trang chủ" className="w-4 h-4 object-contain drop-shadow-xs mb-0.5 shrink-0" />
                  <span className="text-[9px] font-bold text-slate-800 leading-none">Trang chủ</span>
                </button>

                {/* 2. Bảng Giá (chỉ hiện ở Chế độ Bán hàng) */}
                {featureFlags.canUseCart && (
                <button
                  type="button"
                  onClick={() => {
                    setIsUnfurlExpanded(false);
                    setCurrentView('catalog');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="flex flex-col items-center justify-center py-1 px-1 flex-1 min-w-0 rounded-xl hover:bg-white/80 active:scale-95 transition-all cursor-pointer shrink-0"
                  title="Xem Bảng Giá"
                >
                  <img src="/icons/clay/icon-pricing-3d.webp" alt="Bảng giá" className="w-4 h-4 object-contain drop-shadow-xs mb-0.5 shrink-0" />
                  <span className="text-[9px] font-bold text-slate-800 leading-none">Bảng giá</span>
                </button>
                )}

                {/* 3. Mẫu Hoa */}
                <button
                  type="button"
                  onClick={() => {
                    setIsUnfurlExpanded(false);
                    setCurrentView('catalog');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="flex flex-col items-center justify-center py-1 px-1 flex-1 min-w-0 rounded-xl hover:bg-white/80 active:scale-95 transition-all cursor-pointer shrink-0"
                  title="Khám phá mẫu hoa nghệ thuật"
                >
                  <img src="/icons/clay/icon-catalog-flower-3d.webp" alt="Mẫu hoa" className="w-4 h-4 object-contain drop-shadow-xs mb-0.5 shrink-0" />
                  <span className="text-[9px] font-bold text-slate-800 leading-none">Mẫu hoa</span>
                </button>

                {/* 4. Giới Thiệu (Chuẩn menu desktop) */}
                <button
                  type="button"
                  onClick={() => {
                    setIsUnfurlExpanded(false);
                    setCurrentView('about');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="flex flex-col items-center justify-center py-1 px-1 flex-1 min-w-0 rounded-xl hover:bg-white/80 active:scale-95 transition-all cursor-pointer shrink-0"
                  title="Giới thiệu câu chuyện thương hiệu"
                >
                  <img src="/icons/clay/icon-store-3d.webp" alt="Giới thiệu" className="w-4 h-4 object-contain drop-shadow-xs mb-0.5 shrink-0" />
                  <span className="text-[9px] font-bold text-slate-800 leading-none">Giới thiệu</span>
                </button>

                {/* 5. Chăm Sóc */}
                <button
                  type="button"
                  onClick={() => {
                    setIsUnfurlExpanded(false);
                    setCurrentView('care');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="flex flex-col items-center justify-center py-1 px-1 flex-1 min-w-0 rounded-xl hover:bg-white/80 active:scale-95 transition-all cursor-pointer shrink-0"
                  title="Cẩm nang chăm sóc hoa tươi"
                >
                  <img src="/icons/clay/icon-book-open-3d.webp" alt="Chăm sóc" className="w-4 h-4 object-contain drop-shadow-xs mb-0.5 shrink-0" />
                  <span className="text-[9px] font-bold text-slate-800 leading-none">Chăm sóc</span>
                </button>

                {/* 6. Liên Hệ */}
                <button
                  type="button"
                  onClick={() => {
                    setIsUnfurlExpanded(false);
                    setCurrentView('contact');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="flex flex-col items-center justify-center py-1 px-1 flex-1 min-w-0 rounded-xl hover:bg-white/80 active:scale-95 transition-all cursor-pointer shrink-0"
                  title="Thông tin liên hệ"
                >
                  <img src="/icons/clay/icon-contact-3d.webp" alt="Liên hệ" className="w-4 h-4 object-contain drop-shadow-xs mb-0.5 shrink-0" />
                  <span className="text-[9px] font-bold text-slate-800 leading-none">Liên hệ</span>
                </button>
              </nav>
            )}
          </div>
        </div>
      )}

      {/* ================================================================
          DOCK 2: THANH DOCK ĐIỀU HÀNH CHÍNH 5 NÚT CHUẨN
          HIỂN THỊ TRÊN CẢ MOBILE & DESKTOP KHI ĐÃ ĐĂNG NHẬP!
          - Nền kính trong suốt cố định 100%, khử khựng cuộn hoàn toàn.
          - 5 Nút: 
            [1. Quay lại]
            [2. Chủ tiệm: Bảng giá / Admin: Thành viên]
            [3. ⚡ Quét / Tạo QR cam tròn]
            [4. Đổi Quản trị ⮂ Trang web]
            [5. Chủ tiệm: Đơn hàng / Admin: Giao diện]
          ================================================================ */}
      <div
        onMouseEnter={() => setHidden(false)}
        onTouchStart={() => setHidden(false)}
        className={`fixed bottom-2 md:bottom-4 inset-x-2 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 z-[70] select-none pointer-events-auto transition-all duration-200 ease-[cubic-bezier(0.2,0.8,0.2,1)] md:w-auto md:min-w-[480px] management-bottom-dock-wrapper ${
          hidden
            ? 'translate-y-[120px] md:translate-y-[140px] opacity-0 pointer-events-none'
            : 'translate-y-0 opacity-100 pointer-events-auto'
        }`}
      >
        <nav
          className="flex items-center justify-between md:justify-center gap-1 md:gap-2 px-2 md:px-4 py-1.5 md:py-2 rounded-full bg-white/15 backdrop-blur-md border border-white/55 shadow-[0_12px_32px_rgba(0,0,0,0.08),inset_0_1px_1.5px_rgba(255,255,255,0.85)] w-full md:w-auto"
          aria-label="Thanh dock điều hướng quản trị 5 nút"
        >
          {/* NÚT 1: QUAY LẠI */}
          <button
            type="button"
            onClick={handleGoBack}
            className="flex-1 md:flex-initial md:w-[84px] h-[48px] md:h-[54px] py-1 px-1 md:px-2 rounded-2xl hover:bg-white/40 active:scale-95 transition-all cursor-pointer flex flex-col items-center justify-center shrink-0"
            title="Quay lại trang trước"
          >
            <img src="/icons/clay/icon-back-3d.webp" alt="Quay lại" className="w-6 h-6 object-contain drop-shadow-xs" />
            <span className="text-[10px] md:text-[10.5px] font-bold text-slate-700 mt-0.5 leading-snug whitespace-nowrap">
              Quay lại
            </span>
          </button>

          {/* NÚT 2: THÀNH VIÊN (CHẾ ĐỘ TRƯNG BÀY) HOẶC THEO VAI TRÒ (BÁN HÀNG) */}
          <button
            type="button"
            onClick={handleRoleAction}
            className={`flex-1 md:flex-initial md:w-[84px] h-[48px] md:h-[54px] py-1 px-1 md:px-2 rounded-2xl hover:bg-white/40 active:scale-95 transition-all cursor-pointer flex flex-col items-center justify-center shrink-0 relative ${
              !featureFlags.canUseCart
                ? (!isStorefront && activeTab === (featureFlags.canUseAccounts ? 'customers' : 'products')
                    ? 'bg-white/70 backdrop-blur-md border border-white/85 shadow-[0_2px_8px_rgba(0,0,0,0.05),inset_0_1px_1px_rgba(255,255,255,0.9)]'
                    : '')
                : ((!isStorefront && activeTab === 'pricing' && isOwner) || (!isStorefront && activeTab === (featureFlags.canUseAccounts ? 'customers' : 'products') && !isOwner)
                    ? 'bg-white/70 backdrop-blur-md border border-white/85 shadow-[0_2px_8px_rgba(0,0,0,0.05),inset_0_1px_1px_rgba(255,255,255,0.9)]'
                    : '')
            }`}
            title={
              !featureFlags.canUseCart
                ? (featureFlags.canUseAccounts ? 'Quản lý thành viên & Bộ sưu tập' : 'Kho mẫu hoa trưng bày')
                : (isOwner ? 'Bảng giá dịch vụ hoa tươi' : (featureFlags.canUseAccounts ? 'Quản lý thành viên & tích điểm VIP' : 'Kho mẫu hoa'))
            }
          >
            <div className="relative">
              <img
                src={
                  !featureFlags.canUseCart
                    ? (featureFlags.canUseAccounts ? '/icons/clay/icon-user-bright-3d.webp' : '/icons/clay/icon-catalog-flower-3d.webp')
                    : (isOwner ? '/icons/clay/icon-pricing-3d.webp' : (featureFlags.canUseAccounts ? '/icons/clay/icon-user-bright-3d.webp' : '/icons/clay/icon-catalog-flower-3d.webp'))
                }
                alt={
                  !featureFlags.canUseCart
                    ? (featureFlags.canUseAccounts ? 'Thành viên' : 'Mẫu hoa')
                    : (isOwner ? 'Bảng giá' : (featureFlags.canUseAccounts ? 'Thành viên' : 'Mẫu hoa'))
                }
                className="w-6 h-6 object-contain drop-shadow-xs"
              />
            </div>
            <span className="text-[10px] md:text-[10.5px] font-bold text-slate-700 mt-0.5 leading-snug whitespace-nowrap">
              {!featureFlags.canUseCart
                ? (featureFlags.canUseAccounts ? 'Thành viên' : 'Mẫu hoa')
                : (isOwner ? 'Bảng giá' : (featureFlags.canUseAccounts ? 'Thành viên' : 'Mẫu hoa'))}
            </span>
          </button>

          {/* NÚT 3: QUÉT QR (BÁN HÀNG) / GIAO DIỆN (TRƯNG BÀY) */}
          {featureFlags.canUseCart ? (
            <button
              type="button"
              onClick={() => {
                setIsNotificationOpen(false);
                onOpenQrScanner();
              }}
              className="w-12 md:w-14 h-12 md:h-14 -mt-3.5 md:-mt-4 rounded-full bg-gradient-to-tr from-amber-500 via-orange-500 to-amber-400 text-white shadow-[0_0_0_2.5px_rgba(255,255,255,0.95),0_8px_24px_rgba(249,115,22,0.45)] md:shadow-[0_0_0_4px_rgba(255,255,255,0.95),0_8px_24px_rgba(249,115,22,0.45)] flex items-center justify-center hover:scale-105 active:scale-95 transition-transform duration-200 cursor-pointer group shrink-0 mx-0.5 md:mx-1"
              title="Quét mã QR đơn hàng hoặc tạo QR thanh toán"
            >
              <img src="/icons/clay/icon-scan-qr-3d.webp" alt="Quét QR" className="w-7 h-7 md:w-8 md:h-8 object-contain drop-shadow-sm group-hover:scale-110 transition-transform" />
              <span className="sr-only">Tạo QR / Quét QR</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleOpenCmsCenter}
              className="w-12 md:w-14 h-12 md:h-14 -mt-3.5 md:-mt-4 rounded-full bg-gradient-to-tr from-emerald-600 via-teal-600 to-emerald-500 text-white shadow-[0_0_0_2.5px_rgba(255,255,255,0.95),0_8px_24px_rgba(5,150,105,0.4)] md:shadow-[0_0_0_4px_rgba(255,255,255,0.95),0_8px_24px_rgba(5,150,105,0.4)] flex items-center justify-center hover:scale-105 active:scale-95 transition-transform duration-200 cursor-pointer group shrink-0 mx-0.5 md:mx-1"
              title="Quản lý Giao diện Website"
            >
              <img src="/icons/clay/icon-cms-3d.webp" alt="Giao diện" className="w-7 h-7 md:w-8 md:h-8 object-contain drop-shadow-sm group-hover:scale-110 transition-transform" />
              <span className="sr-only">Giao diện</span>
            </button>
          )}

          {/* NÚT 4: NÚT CHUYỂN ĐỔI THÔNG MINH (STOREFRONT -> QUẢN TRỊ, QUẢN TRỊ -> TRANG WEB) */}
          <button
            type="button"
            onClick={handleSmartSwitch}
            className={`flex-1 md:flex-initial md:w-[84px] h-[48px] md:h-[54px] py-1 px-1 md:px-2 rounded-2xl hover:bg-white/40 active:scale-95 transition-all cursor-pointer flex flex-col items-center justify-center shrink-0 ${
              (!isStorefront && activeTab === 'dashboard') || isStorefront
                ? 'bg-white/70 backdrop-blur-md border border-white/85 shadow-[0_2px_8px_rgba(0,0,0,0.05),inset_0_1px_1px_rgba(255,255,255,0.9)]'
                : ''
            }`}
            title={isStorefront ? 'Chuyển vào trung tâm quản trị' : 'Xem trang web bán hoa công khai'}
          >
            <img
              src={isStorefront ? '/icons/clay/icon-services-grid-3d.webp' : '/icons/clay/icon-store-3d.webp'}
              alt={isStorefront ? 'Quản trị' : 'Trang web'}
              className="w-6 h-6 object-contain drop-shadow-xs"
            />
            <span className="text-[10px] md:text-[10.5px] font-bold text-slate-700 mt-0.5 leading-snug whitespace-nowrap">
              {isStorefront ? 'Quản trị' : 'Trang web'}
            </span>
          </button>

          {/* NÚT 5: CHẾ ĐỘ WEB (TRƯNG BÀY) HOẶC ĐƠN HÀNG / GIAO DIỆN (BÁN HÀNG) */}
          <button
            type="button"
            onClick={handleSlot5Action}
            className={`flex-1 md:flex-initial md:w-[84px] h-[48px] md:h-[54px] py-1 px-1 md:px-2 rounded-2xl hover:bg-white/40 active:scale-95 transition-all cursor-pointer flex flex-col items-center justify-center shrink-0 relative ${
              !featureFlags.canUseCart
                ? (!isStorefront && activeTab === 'compliance'
                    ? 'bg-white/70 backdrop-blur-md border border-white/85 shadow-[0_2px_8px_rgba(0,0,0,0.05),inset_0_1px_1px_rgba(255,255,255,0.9)]'
                    : '')
                : ((!isStorefront && activeTab === 'orders' && isOwner) || (!isStorefront && activeTab === 'cms' && !isOwner)
                    ? 'bg-white/70 backdrop-blur-md border border-white/85 shadow-[0_2px_8px_rgba(0,0,0,0.05),inset_0_1px_1px_rgba(255,255,255,0.9)]'
                    : '')
            }`}
            title={
              !featureFlags.canUseCart
                ? 'Quản Lý Chế Độ Web'
                : (isOwner ? 'Quản lý đơn hàng hoa & tiến độ cắm' : 'Quản lý giao diện, banner & CMS')
            }
          >
            <div className="relative">
              <img
                src={
                  !featureFlags.canUseCart
                    ? '/icons/clay/icon-shield-3d.webp'
                    : (isOwner ? '/icons/clay/icon-orders-3d.webp' : '/icons/clay/icon-cms-3d.webp')
                }
                alt={!featureFlags.canUseCart ? 'Chế độ Web' : (isOwner ? 'Đơn hàng' : 'Giao diện')}
                className="w-6 h-6 object-contain drop-shadow-xs"
              />
              {isOwner && featureFlags.canUseCart && pendingOrdersCount > 0 && (
                <span className="absolute -top-1 -right-2 min-w-[15px] h-4 px-1 rounded-full bg-rose-600 text-white text-[8px] font-bold flex items-center justify-center shadow-md animate-pulse border border-white">
                  {pendingOrdersCount}
                </span>
              )}
            </div>
            <span className="text-[10px] md:text-[10.5px] font-bold text-slate-700 mt-0.5 leading-snug whitespace-nowrap">
              {!featureFlags.canUseCart ? 'Chế độ Web' : (isOwner ? 'Đơn hàng' : 'Giao diện')}
            </span>
          </button>
        </nav>
      </div>
    </>
  );
};
