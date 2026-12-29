import React, { useState, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { Heart } from 'lucide-react';
import { OrderStatus, SavedAddress } from '../types';
import { compressImage } from '../utils/imageCompressor';

import { CustomerHeroCard } from '../components/customer/CustomerHeroCard';
import { CustomerOrdersTab } from '../components/customer/CustomerOrdersTab';
import { CustomerRewardsTab } from '../components/customer/CustomerRewardsTab';
import {
  EditProfileModal,
  AddressBookModal,
  AddEditAddressModal,
  CustomerOtpModal,
  ChangePasswordModal,
  ChangeIdentityModal,
  AccountErasureModal
} from '../components/customer/CustomerModals';

export const CustomerPortal: React.FC = () => {
  const {
    customer,
    orders,
    addToCart,
    products,
    setCurrentView,
    setIsAuthModalOpen,
    setAuthModalMode,
    redeemVoucherWithPoints,
    requestCustomerOtp,
    verifyCustomerOtp,
    changeCustomerPassword,
    changeCustomerIdentityWithOtp,
    requestIdentityChangeStep1Otp,
    verifyIdentityChangeStep1Otp,
    requestIdentityChangeStep2Otp,
    confirmIdentityChangeStep2,
    requestCustomerAccountErasure,
    exportCustomerPersonalDataJson,
    uploadOrderBill,
    updateCustomerProfile,
    addSavedAddress,
    updateSavedAddress,
    deleteSavedAddress,
    setDefaultSavedAddress,
    featureFlags,
    savedCollectionProducts,
    toggleProductInCollection,
    setSelectedProduct,
    settings,
    showToast
  } = useStore();

  const [activeTab, setActiveTab] = useState<'orders' | 'collection' | 'rewards' | 'privacy'>(() => {
    if (typeof window !== 'undefined') {
      try {
        const target = window.sessionStorage.getItem('vv_customer_target_tab');
        if (target === 'collection' && featureFlags.canUseCollection) {
          window.sessionStorage.removeItem('vv_customer_target_tab');
          return 'collection';
        }
      } catch {}
    }
    return featureFlags.canUseCart ? 'orders' : featureFlags.canUseCollection ? 'collection' : 'privacy';
  });

  useEffect(() => {
    const handleOpenCollectionTab = () => {
      if (featureFlags.canUseCollection) {
        setActiveTab('collection');
      }
    };
    window.addEventListener('vv-open-customer-collection', handleOpenCollectionTab);
    return () => window.removeEventListener('vv-open-customer-collection', handleOpenCollectionTab);
  }, [featureFlags.canUseCollection]);

  useEffect(() => {
    if (activeTab === 'orders' && !featureFlags.canUseCart) {
      setActiveTab(featureFlags.canUseCollection ? 'collection' : featureFlags.canUseVouchers ? 'rewards' : 'privacy');
    } else if (activeTab === 'collection' && !featureFlags.canUseCollection) {
      setActiveTab(featureFlags.canUseCart ? 'orders' : featureFlags.canUseVouchers ? 'rewards' : 'privacy');
    } else if (activeTab === 'rewards' && !featureFlags.canUseVouchers) {
      setActiveTab(featureFlags.canUseCollection ? 'collection' : featureFlags.canUseCart ? 'orders' : 'privacy');
    }
  }, [activeTab, featureFlags.canUseCart, featureFlags.canUseCollection, featureFlags.canUseVouchers]);
  const [statusFilter, setStatusFilter] = useState<'ALL' | OrderStatus>('ALL');

  // Modal display states
  const [isEditProfileModalOpen, setIsEditProfileModalOpen] = useState(false);
  const [isAddressBookModalOpen, setIsAddressBookModalOpen] = useState(false);
  const [isAddEditAddressFormOpen, setIsAddEditAddressFormOpen] = useState(false);
  const [isOtpModalOpen, setIsOtpModalOpen] = useState(false);
  const [otpInput, setOtpInput] = useState('');
  const [pendingRedeemPromoId, setPendingRedeemPromoId] = useState<string | null>(null);
  const [isChangePassOpen, setIsChangePassOpen] = useState(false);
  const [oldPass, setOldPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [isChangeIdentityOpen, setIsChangeIdentityOpen] = useState<'phone' | 'email' | null>(null);
  const [isAccountErasureOpen, setIsAccountErasureOpen] = useState(false);

  // Profile Form States
  const [editFullName, setEditFullName] = useState(customer?.fullName || '');
  const [editAddress, setEditAddress] = useState(customer?.address || '');
  const [editBirthday, setEditBirthday] = useState(customer?.birthday || '');
  const [editNotes, setEditNotes] = useState(customer?.notes || '');

  // Address Book Form States
  const [editingAddressId, setEditingAddressId] = useState<string | null>(null);
  const [addrName, setAddrName] = useState('');
  const [addrRecipientName, setAddrRecipientName] = useState('');
  const [addrRecipientPhone, setAddrRecipientPhone] = useState('');
  const [addrRecipientAddress, setAddrRecipientAddress] = useState('');
  const [addrDistanceKm, setAddrDistanceKm] = useState(2);
  const [addrIsDefault, setAddrIsDefault] = useState(false);

  useEffect(() => {
    if (customer) {
      setEditFullName(customer.fullName || '');
      setEditAddress(customer.address || '');
      setEditBirthday(customer.birthday || '');
      setEditNotes(customer.notes || '');
    }
  }, [customer?.fullName, customer?.address, customer?.birthday, customer?.notes]);

  if (!customer) {
    return (
      <div className="container py-8 sm:py-12 max-w-5xl mx-auto space-y-6 animate-in fade-in">
        {/* Khung mời đăng nhập gọn */}
        <div className="glass-panel p-5 sm:p-7 rounded-[28px] shadow-md flex flex-col sm:flex-row items-center justify-between gap-4 border border-emerald-200/70 dark:border-emerald-400/20">
          <div className="flex items-center gap-3.5 text-center sm:text-left flex-col sm:flex-row">
            <div className="w-12 h-12 flex items-center justify-center shrink-0">
              <img src="/icons/clay/icon-user-bright-3d.webp" alt="Thành viên" className="w-11 h-11 object-contain drop-shadow-sm" />
            </div>
            <div className="space-y-1">
              <h2 className="text-base sm:text-lg font-bold text-slate-800">Cổng Thành Viên &amp; Bộ Sưu Tập Riêng</h2>
              <p className="text-xs text-slate-500 leading-relaxed max-w-xl">
                {featureFlags.canUseCart
                  ? 'Đăng nhập để đồng bộ Bộ sưu tập mẫu hoa, xem điểm thưởng và theo dõi đơn hàng trên mọi thiết bị.'
                  : 'Đăng nhập để lưu vĩnh viễn Bộ sưu tập mẫu hoa yêu thích vào tài khoản của bạn.'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setAuthModalMode('customer');
              setIsAuthModalOpen(true);
            }}
            className="btn-primary text-xs py-2.5 px-5 rounded-xl shadow-md cursor-pointer shrink-0 whitespace-nowrap"
          >
            Đăng Nhập / Đăng Ký
          </button>
        </div>

        {/* Bộ sưu tập lưu trên Cookie trình duyệt cho khách chưa đăng nhập */}
        {featureFlags.canUseCollection && (
          <div className="space-y-4">
            <div className="p-5 rounded-3xl bg-white/95 dark:bg-[#0d221d]/95 backdrop-blur-md border border-rose-200/80 dark:border-rose-400/25 shadow-xs flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-1">
                <h3 className="font-bold text-base text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Heart className="w-4.5 h-4.5 text-rose-500 fill-rose-500" />
                  <span>Bộ Sưu Tập Trên Trình Duyệt ({savedCollectionProducts.length})</span>
                </h3>
                <p className="text-xs text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/50 border border-amber-200/70 dark:border-amber-500/25 rounded-xl px-3 py-1.5 inline-block font-medium">
                  Lưu tạm bằng Cookie trình duyệt — dữ liệu sẽ mất nếu xóa app hoặc xóa dữ liệu/cookie. Đăng nhập để lưu vĩnh viễn.
                </p>
              </div>
              {savedCollectionProducts.length > 0 && (
                <a
                  href={`https://zalo.me/${(settings.hotline || '').replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-xs transition-colors"
                >
                  <img src="/icons/clay/icon-chat-3d.webp" alt="" className="w-4 h-4 object-contain" />
                  <span>Gửi Tư Vấn Qua Zalo</span>
                </a>
              )}
            </div>

            {savedCollectionProducts.length === 0 ? (
              <div className="text-center py-12 rounded-3xl bg-white/80 dark:bg-[#0d221d]/85 border border-dashed border-slate-300 dark:border-emerald-400/25 space-y-3">
                <img src="/icons/clay/icon-heart-clay-3d.webp" alt="Bộ sưu tập" className="w-12 h-12 object-contain mx-auto drop-shadow-xs" />
                <div className="font-bold text-sm text-slate-700">Chưa có mẫu hoa nào trong Bộ sưu tập</div>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Nhấn biểu tượng tim / &quot;Bộ sưu tập&quot; ở mẫu hoa bất kỳ để lưu ngay vào Cookie trình duyệt mà không cần đăng nhập.
                </p>
                <button
                  type="button"
                  onClick={() => setCurrentView('store')}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm cursor-pointer"
                >
                  Xem Mẫu Hoa
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mob-odd-center mob-cols-1-sm-2">
                {savedCollectionProducts.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl bg-white dark:bg-[#132b25] border border-slate-200/80 dark:border-emerald-400/20 shadow-xs overflow-hidden flex flex-col justify-between p-3 gap-3"
                  >
                    <div className="flex gap-3">
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-20 h-24 object-cover rounded-xl bg-slate-100 shrink-0 cursor-pointer"
                        onClick={() => setSelectedProduct(item)}
                      />
                      <div className="min-w-0 flex-1 flex flex-col justify-between">
                        <div>
                          <h4
                            onClick={() => setSelectedProduct(item)}
                            className="font-bold text-sm text-slate-900 line-clamp-2 cursor-pointer hover:text-emerald-700"
                          >
                            {item.name}
                          </h4>
                          <div className="text-sm font-black text-[#ee4d2d] mt-1">
                            {item.price > 0
                              ? new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.price)
                              : 'Liên hệ để tham khảo'}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setSelectedProduct(item)}
                          className="text-[11px] font-semibold text-emerald-700 hover:underline flex items-center gap-1 w-fit cursor-pointer"
                        >
                          <img src="/icons/2d-clean/icon-eye-2d.webp" alt="" className="w-3.5 h-3.5 object-contain" /> Xem chi tiết
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => toggleProductInCollection(item.id)}
                        className="flex-1 py-2 px-3 rounded-xl border border-slate-200 hover:bg-rose-50 hover:text-rose-700 text-slate-600 text-xs font-bold flex items-center justify-center gap-1 cursor-pointer transition-colors"
                      >
                        <img src="/icons/2d-clean/icon-trash-2d.webp" alt="" className="w-3.5 h-3.5 object-contain" /> Bỏ lưu
                      </button>
                      {featureFlags.canUseCart && item.price > 0 ? (
                        <button
                          type="button"
                          onClick={() => addToCart(item, 1, 'Đỏ Ruby', '', false)}
                          className="flex-1 py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-1 cursor-pointer transition-colors"
                        >
                          <img src="/icons/clay/icon-cart-3d.webp" alt="" className="w-3.5 h-3.5 object-contain" /> Thêm giỏ
                        </button>
                      ) : (
                        <a
                          href={`https://zalo.me/${(settings.hotline || '').replace(/[^0-9]/g, '')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 py-2 px-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold flex items-center justify-center gap-1 transition-colors"
                        >
                          <img src="/icons/clay/icon-chat-3d.webp" alt="" className="w-3.5 h-3.5 object-contain" /> Tư vấn
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  };

  const defaultSavedAddress =
    customer.savedAddresses?.find((a) => a.isDefault) || customer.savedAddresses?.[0];

  const customerOrders = orders.filter((o) => {
    const isCustomerOrder =
      o.senderPhone === customer.phone ||
      o.recipientPhone === customer.phone ||
      (customer.email && (o.senderPhone === customer.email || o.recipientPhone === customer.email));
    if (statusFilter === 'ALL') return isCustomerOrder;
    return isCustomerOrder && o.status === statusFilter;
  });

  const handleReorder = (productId: string, ribbonColor: string, cardMessage: string) => {
    const product = products.find((p) => p.id === productId);
    if (product) {
      addToCart(product, 1, ribbonColor, cardMessage);
      setCurrentView('store');
    } else {
      showToast('Mẫu hoa này hiện tạm hết, vui lòng chọn mẫu khác!', 'error');
    }
  };

  const handleVerifyOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!otpInput.trim()) return;
    const ok = verifyCustomerOtp(otpInput.trim());
    if (ok) {
      if (pendingRedeemPromoId) {
        redeemVoucherWithPoints(pendingRedeemPromoId);
        setPendingRedeemPromoId(null);
      }
      setIsOtpModalOpen(false);
      setOtpInput('');
    }
  };

  const handleRequestHighValueOtp = (promoId: string) => {
    setPendingRedeemPromoId(promoId);
    requestCustomerOtp();
    setIsOtpModalOpen(true);
  };

  const handleChangePassSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!oldPass || !newPass) return;
    const ok = changeCustomerPassword(oldPass, newPass);
    if (ok) {
      setIsChangePassOpen(false);
      setOldPass('');
      setNewPass('');
    }
  };

  const handleUploadOrderBill = async (orderId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const compressedDataUrl = await compressImage(file, 1000, 1000, 0.72);
        uploadOrderBill(orderId, compressedDataUrl);
      } catch (err) {
        console.error('Lỗi nén ảnh biên lai', err);
        showToast('Không thể nén ảnh biên lai, vui lòng thử lại!', 'error');
      }
    }
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editFullName.trim()) {
      showToast('Vui lòng nhập họ và tên!', 'error');
      return;
    }
    updateCustomerProfile({
      fullName: editFullName.trim(),
      address: editAddress.trim(),
      birthday: editBirthday.trim() || undefined,
      notes: editNotes.trim() || undefined
    });
    setIsEditProfileModalOpen(false);
  };

  const handleOpenAddAddress = () => {
    const currentCount = customer?.savedAddresses?.length || 0;
    if (currentCount >= 5) {
      showToast('Sổ địa chỉ đã đạt tối đa 5 địa chỉ! Vui lòng xóa bớt để thêm mới.', 'error');
      return;
    }
    setEditingAddressId(null);
    setAddrName('Nhà riêng');
    setAddrRecipientName(customer?.fullName || '');
    setAddrRecipientPhone(customer?.phone || '');
    setAddrRecipientAddress(customer?.address || '');
    setAddrDistanceKm(2);
    setAddrIsDefault(currentCount === 0);
    setIsAddEditAddressFormOpen(true);
  };

  const handleOpenEditAddress = (addr: SavedAddress) => {
    setEditingAddressId(addr.id);
    setAddrName(addr.name);
    setAddrRecipientName(addr.recipientName);
    setAddrRecipientPhone(addr.recipientPhone);
    setAddrRecipientAddress(addr.recipientAddress);
    setAddrDistanceKm(addr.distanceKm || 2);
    setAddrIsDefault(!!addr.isDefault);
    setIsAddEditAddressFormOpen(true);
  };

  const handleSaveAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addrName.trim() || !addrRecipientName.trim() || !addrRecipientPhone.trim() || !addrRecipientAddress.trim()) {
      showToast('Vui lòng điền đủ thông tin địa chỉ người nhận!', 'error');
      return;
    }

    if (editingAddressId) {
      updateSavedAddress(editingAddressId, {
        name: addrName.trim(),
        recipientName: addrRecipientName.trim(),
        recipientPhone: addrRecipientPhone.trim(),
        recipientAddress: addrRecipientAddress.trim(),
        distanceKm: addrDistanceKm,
        isDefault: addrIsDefault
      });
    } else {
      addSavedAddress({
        name: addrName.trim(),
        recipientName: addrRecipientName.trim(),
        recipientPhone: addrRecipientPhone.trim(),
        recipientAddress: addrRecipientAddress.trim(),
        distanceKm: addrDistanceKm,
        isDefault: addrIsDefault
      });
    }
    setIsAddEditAddressFormOpen(false);
  };

  return (
    <div className="container pt-6 sm:pt-8 pb-32 sm:pb-16 space-y-6 max-w-6xl mx-auto px-4 sm:px-6">
      {/* 1. Unified Membership & Profile Card */}
      <CustomerHeroCard
        customer={customer}
        defaultSavedAddress={defaultSavedAddress}
        onOpenEditProfile={() => setIsEditProfileModalOpen(true)}
        onOpenAddressBook={() => setIsAddressBookModalOpen(true)}
        onOpenChangePass={() => setIsChangePassOpen(true)}
        onStartOtpVerification={() => {
          requestCustomerOtp();
          setIsOtpModalOpen(true);
        }}
        onOpenChangeIdentity={(mode) => {
          setIsChangeIdentityOpen(mode);
        }}
        onSwitchTab={(tab) => setActiveTab(tab)}
        activeTab={activeTab}
      />

      {/* 2. Tab Navigation Bar */}
      <div className="flex items-center justify-between flex-wrap gap-3 pb-2 border-b border-slate-200">
        <div className="flex items-center flex-wrap gap-2">
          {featureFlags.canUseCart && (
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer ${
              activeTab === 'orders'
                ? 'bg-emerald-700 text-white shadow-md shadow-emerald-700/20'
                : 'bg-white dark:bg-[#112621] text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100 border border-slate-200 dark:border-emerald-400/20'
            }`}
          >
            <img src="/icons/clay/icon-orders-3d.webp" alt="" className="w-4 h-4 object-contain" />
            <span>Theo Dõi Đơn Hoa ({customerOrders.length})</span>
          </button>
          )}

          {featureFlags.canUseCollection && (
          <button
            onClick={() => setActiveTab('collection')}
            className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer ${
              activeTab === 'collection'
                ? 'bg-rose-600 text-white shadow-md shadow-rose-600/20'
                : 'bg-white dark:bg-[#112621] text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100 border border-slate-200 dark:border-emerald-400/20'
            }`}
          >
            <Heart className="w-4 h-4" />
            <span>Bộ Sưu Tập Đã Lưu ({savedCollectionProducts.length})</span>
          </button>
          )}

          {featureFlags.canUseVouchers && (
          <button
            onClick={() => setActiveTab('rewards')}
            className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer ${
              activeTab === 'rewards'
                ? 'bg-emerald-700 text-white shadow-md shadow-emerald-700/20'
                : 'bg-white dark:bg-[#112621] text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100 border border-slate-200 dark:border-emerald-400/20'
            }`}
          >
            <img src="/icons/clay/icon-gift-3d.webp" alt="" className="w-4 h-4 object-contain" />
            <span>Đổi Quà Freeship</span>
          </button>
          )}

          <button
            onClick={() => setActiveTab('privacy')}
            className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer ${
              activeTab === 'privacy'
                ? 'bg-emerald-700 text-white shadow-md shadow-emerald-700/20'
                : 'bg-white dark:bg-[#112621] text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100 border border-slate-200 dark:border-emerald-400/20'
            }`}
          >
            <img src="/icons/clay/icon-shield-3d.webp" alt="" className="w-4 h-4 object-contain" />
            <span>Quyền Riêng Tư (NĐ 13/2023)</span>
          </button>
        </div>
      </div>

      {/* 3. Tab Contents */}
      {activeTab === 'orders' && featureFlags.canUseCart && (
        <CustomerOrdersTab
          orders={customerOrders}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          formatPrice={formatPrice}
          onReorder={handleReorder}
          onUploadBill={handleUploadOrderBill}
          onGoToStore={() => setCurrentView('store')}
        />
      )}

      {activeTab === 'collection' && featureFlags.canUseCollection && (
        <div className="space-y-4 animate-in fade-in">
          <div className="p-5 rounded-3xl bg-white/95 dark:bg-[#0d221d]/95 backdrop-blur-md border border-rose-200/80 dark:border-rose-400/25 shadow-xs flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-bold text-base text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Heart className="w-4.5 h-4.5 text-rose-500 fill-rose-500" />
                <span>Bộ Sưu Tập Mẫu Hoa Yêu Thích ({savedCollectionProducts.length})</span>
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Danh sách riêng tư chỉ xem trong Tài khoản của bạn. Bạn có thể gửi nhanh danh sách qua Zalo để Florist tư vấn chi tiết.
              </p>
            </div>
            {savedCollectionProducts.length > 0 && (
              <a
                href={`https://zalo.me/${(settings.hotline || '').replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-xs transition-colors"
              >
                <img src="/icons/clay/icon-chat-3d.webp" alt="" className="w-4 h-4 object-contain" />
                <span>Gửi Tư Vấn Qua Zalo</span>
              </a>
            )}
          </div>

          {savedCollectionProducts.length === 0 ? (
            <div className="text-center py-14 rounded-3xl bg-white/80 dark:bg-[#0d221d]/85 border border-dashed border-slate-300 dark:border-emerald-400/25 space-y-3">
              <Heart className="w-10 h-10 text-rose-300 mx-auto" />
              <div className="font-bold text-sm text-slate-700 dark:text-slate-200">Bộ sưu tập của bạn đang trống</div>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                Nhấn nút "Bộ sưu tập" ở bất kỳ mẫu hoa nào để lưu lại tham khảo hoặc gửi tư vấn sau.
              </p>
              <button
                type="button"
                onClick={() => setCurrentView('store')}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm cursor-pointer"
              >
                Khám Phá Mẫu Hoa Ngay
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mob-odd-center mob-cols-1-sm-2">
              {savedCollectionProducts.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl bg-white dark:bg-[#132b25] border border-slate-200/80 dark:border-emerald-400/20 shadow-xs overflow-hidden flex flex-col justify-between p-3 gap-3"
                >
                  <div className="flex gap-3">
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-20 h-24 object-cover rounded-xl bg-slate-100 shrink-0 cursor-pointer"
                      onClick={() => setSelectedProduct(item)}
                    />
                    <div className="min-w-0 flex-1 flex flex-col justify-between">
                      <div>
                        <h4
                          onClick={() => setSelectedProduct(item)}
                          className="font-bold text-sm text-slate-900 line-clamp-2 cursor-pointer hover:text-emerald-700"
                        >
                          {item.name}
                        </h4>
                        <div className="text-sm font-black text-[#ee4d2d] mt-1">
                          {formatPrice(item.price)}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(item)}
                        className="text-[11px] font-semibold text-emerald-700 hover:underline flex items-center gap-1 w-fit cursor-pointer"
                      >
                        <img src="/icons/2d-clean/icon-eye-2d.webp" alt="" className="w-3.5 h-3.5 object-contain" /> Xem chi tiết mẫu
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => toggleProductInCollection(item.id)}
                      className="flex-1 py-2 px-3 rounded-xl border border-slate-200 hover:bg-rose-50 hover:text-rose-700 text-slate-600 text-xs font-bold flex items-center justify-center gap-1 cursor-pointer transition-colors"
                    >
                      <img src="/icons/2d-clean/icon-trash-2d.webp" alt="" className="w-3.5 h-3.5 object-contain" /> Bỏ lưu
                    </button>
                    {featureFlags.canUseCart ? (
                      <button
                        type="button"
                        onClick={() => addToCart(item, 1, 'Đỏ Ruby', '', false)}
                        className="flex-1 py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-1 cursor-pointer transition-colors"
                      >
                        <img src="/icons/clay/icon-cart-3d.webp" alt="" className="w-3.5 h-3.5 object-contain" /> Thêm giỏ
                      </button>
                    ) : (
                      <a
                        href={`https://zalo.me/${(settings.hotline || '').replace(/[^0-9]/g, '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-2 px-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold flex items-center justify-center gap-1 transition-colors"
                      >
                        <img src="/icons/clay/icon-chat-3d.webp" alt="" className="w-3.5 h-3.5 object-contain" /> Tư vấn
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'rewards' && featureFlags.canUseVouchers && (
        <CustomerRewardsTab
          customer={customer}
          redeemVoucherWithPoints={redeemVoucherWithPoints}
          onRequestHighValueOtp={handleRequestHighValueOtp}
          formatPrice={formatPrice}
        />
      )}

      {activeTab === 'privacy' && (
        <div className="space-y-4 animate-in fade-in">
          {/* Header Card */}
          <div className="p-5 sm:p-6 rounded-3xl bg-white/95 backdrop-blur-md border border-emerald-200/80 shadow-xs relative overflow-hidden space-y-2.5">
            <div className="relative z-10 space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold">
                <img src="/icons/clay/icon-shield-3d.webp" alt="" className="w-4 h-4 object-contain" />
                <span>Nghị định 13/2023/NĐ-CP về Bảo vệ Dữ liệu Cá nhân</span>
              </div>
              <h2 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight">
                Minh Bạch &amp; Kiểm Soát Dữ Liệu Cá Nhân
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
                {featureFlags.canUseCart ? 'Tiệm Hoa Tươi Nghệ Thuật V&V Florielle' : 'V&V Florielle'} cam kết bảo vệ dữ liệu cá nhân của quý khách theo các tiêu chuẩn pháp lý cao nhất của Việt Nam. Dữ liệu tài khoản của bạn được niêm phong chữ ký điện tử HMAC-SHA256 chống can thiệp trái phép.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Card 1: Right to Data Portability */}
            <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="w-11 h-11 rounded-2xl bg-emerald-50/75 flex items-center justify-center">
                  <img src="/icons/clay/icon-orders-3d.webp" alt="Xuất dữ liệu" className="w-7 h-7 object-contain" />
                </div>
                <h3 className="font-extrabold text-sm text-slate-900">Quyền Trích Xuất Dữ Liệu Cá Nhân (Data Portability)</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {featureFlags.canUseCart
                    ? 'Tải về bản sao toàn bộ dữ liệu cá nhân của bạn đang lưu trữ trên hệ thống dưới định dạng JSON chuẩn: Hồ sơ hội viên, điểm thưởng, kho voucher, và toàn bộ lịch sử đơn đặt hoa.'
                    : 'Tải về bản sao toàn bộ dữ liệu cá nhân của bạn đang lưu trữ trên hệ thống dưới định dạng JSON chuẩn: Hồ sơ hội viên và Bộ sưu tập mẫu đã lưu.'}
                </p>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={exportCustomerPersonalDataJson}
                  className="w-full py-2.5 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-xs cursor-pointer transition-all"
                >
                  <img src="/icons/2d-clean/icon-download-2d.webp" alt="" className="w-4 h-4 object-contain" />
                  <span>Tải Dữ Liệu (.JSON)</span>
                </button>
              </div>
            </div>

            {/* Card 2: Right to Erasure */}
            <div className="p-5 rounded-3xl bg-white border border-rose-100 shadow-sm space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="w-11 h-11 rounded-2xl bg-rose-50/75 flex items-center justify-center">
                  <img src="/icons/clay/icon-lock-3d.webp" alt="Xóa dữ liệu" className="w-7 h-7 object-contain" />
                </div>
                <h3 className="font-extrabold text-sm text-slate-900">Quyền Xóa / Rút Lại Đồng Ý (Right to Erasure)</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Xóa toàn bộ hồ sơ nhận diện cá nhân (Họ tên, SĐT, Email, Sổ địa chỉ). Dữ liệu sẽ được ẩn danh hóa vĩnh viễn theo Điều 16 Nghị định 13/2023/NĐ-CP. Thao tác này yêu cầu xác thực OTP chính chủ.
                </p>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setIsAccountErasureOpen(true)}
                  className="w-full py-2.5 px-4 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-all"
                >
                  <img src="/icons/2d-clean/icon-trash-2d.webp" alt="" className="w-4 h-4 object-contain" />
                  <span>Xóa/ Ẩn Tài Khoản</span>
                </button>
              </div>
            </div>
          </div>

          {/* Privacy Commitments */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-1.5">
            <div className="flex items-center gap-1.5 font-bold text-slate-800">
              <img src="/icons/clay/icon-book-open-3d.webp" alt="" className="w-4 h-4 object-contain" />
              <span>Cam kết tuân thủ Nghị định 13/2023/NĐ-CP của V&amp;V Florielle:</span>
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              {featureFlags.canUseCart
                ? '1. Tiệm hoa chỉ thu thập thông tin cần thiết phục vụ giao nhận hoa tươi, thanh toán VietQR và chăm sóc hội viên.'
                : '1. V&V Florielle chỉ thu thập thông tin cần thiết phục vụ quản lý tài khoản hội viên, lưu Bộ sưu tập yêu thích và hỗ trợ tư vấn khách hàng.'}
              <br />
              2. Không chia sẻ, buôn bán dữ liệu cá nhân cho bên thứ ba dưới bất kỳ hình thức nào.
              {featureFlags.canUseCart && (
                <>
                  <br />
                  3. Chứng từ đơn hoa được lưu trữ phục vụ nghĩa vụ hóa đơn tài chính theo Luật Quản lý Thuế Việt Nam với các trường thông tin cá nhân được bảo vệ nghiêm ngặt.
                </>
              )}
            </p>
          </div>
        </div>
      )}

      {/* 4. Modals */}
      <EditProfileModal
        isOpen={isEditProfileModalOpen}
        onClose={() => setIsEditProfileModalOpen(false)}
        customer={customer}
        editFullName={editFullName}
        setEditFullName={setEditFullName}
        editBirthday={editBirthday}
        setEditBirthday={setEditBirthday}
        editAddress={editAddress}
        setEditAddress={setEditAddress}
        editNotes={editNotes}
        setEditNotes={setEditNotes}
        onSave={handleSaveProfile}
        onOpenChangePass={() => {
          setIsEditProfileModalOpen(false);
          setIsChangePassOpen(true);
        }}
        onOpenChangePhone={() => {
          setIsEditProfileModalOpen(false);
          setIsChangeIdentityOpen('phone');
        }}
        onOpenChangeEmail={() => {
          setIsEditProfileModalOpen(false);
          setIsChangeIdentityOpen('email');
        }}
      />

      <AddressBookModal
        isOpen={isAddressBookModalOpen}
        onClose={() => setIsAddressBookModalOpen(false)}
        savedAddresses={customer.savedAddresses}
        onSetDefault={(id) => setDefaultSavedAddress(id)}
        onEditAddress={handleOpenEditAddress}
        onDeleteAddress={(id) => deleteSavedAddress(id)}
        onOpenAddAddress={handleOpenAddAddress}
      />

      <AddEditAddressModal
        isOpen={isAddEditAddressFormOpen}
        onClose={() => setIsAddEditAddressFormOpen(false)}
        isEditing={!!editingAddressId}
        addrName={addrName}
        setAddrName={setAddrName}
        addrRecipientName={addrRecipientName}
        setAddrRecipientName={setAddrRecipientName}
        addrRecipientPhone={addrRecipientPhone}
        setAddrRecipientPhone={setAddrRecipientPhone}
        addrRecipientAddress={addrRecipientAddress}
        setAddrRecipientAddress={setAddrRecipientAddress}
        addrDistanceKm={addrDistanceKm}
        setAddrDistanceKm={setAddrDistanceKm}
        addrIsDefault={addrIsDefault}
        setAddrIsDefault={setAddrIsDefault}
        onSave={handleSaveAddressSubmit}
      />

      <CustomerOtpModal
        isOpen={isOtpModalOpen}
        onClose={() => {
          setIsOtpModalOpen(false);
          setPendingRedeemPromoId(null);
          setOtpInput('');
        }}
        otpInput={otpInput}
        setOtpInput={setOtpInput}
        onSubmit={handleVerifyOtpSubmit}
      />

      <ChangePasswordModal
        isOpen={isChangePassOpen}
        onClose={() => setIsChangePassOpen(false)}
        oldPass={oldPass}
        setOldPass={setOldPass}
        newPass={newPass}
        setNewPass={setNewPass}
        onSubmit={handleChangePassSubmit}
      />

      <ChangeIdentityModal
        isOpen={isChangeIdentityOpen}
        onClose={() => setIsChangeIdentityOpen(null)}
        currentValue={isChangeIdentityOpen === 'phone' ? customer.phone : customer.email}
        onRequestStep1Otp={requestIdentityChangeStep1Otp}
        onVerifyStep1Otp={verifyIdentityChangeStep1Otp}
        onRequestStep2Otp={requestIdentityChangeStep2Otp}
        onConfirmStep2={confirmIdentityChangeStep2}
      />

      <AccountErasureModal
        isOpen={isAccountErasureOpen}
        onClose={() => setIsAccountErasureOpen(false)}
        customerAccountCode={customer.accountCode}
        customerTargetInfo={customer.phone || customer.email || 'bạn'}
        onRequestOtp={() => requestCustomerOtp()}
        onConfirmErasure={(otp) => requestCustomerAccountErasure(otp)}
      />
    </div>
  );
};
