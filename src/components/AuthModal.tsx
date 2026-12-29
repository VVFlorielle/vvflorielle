import React, { useState, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import {
  X,
  User,
  ShieldCheck,
  Lock,
  Phone,
  Sparkles,
  ArrowLeft,
  Mail,
  Send,
  CheckCircle2,
  Eye,
  EyeOff,
  UserPlus,
  KeyRound,
  RefreshCw
} from 'lucide-react';
import { useBodyScrollLock } from '../utils/scrollLock';
import { isValidVietnamesePhone, maskEmail } from '../utils/formatters';
import {
  isDeviceTrusted,
  isDevice2FaEnabled,
  ensureCurrentDeviceTrusted,
  trustCurrentDevice,
  sendAdmin2FaOtpWebhook,
  isStoreAdminAccount,
  isStoreAdminPasswordValid
} from '../utils/security';

export const AuthModal: React.FC = () => {
  const {
    isAuthModalOpen,
    setIsAuthModalOpen,
    authModalMode,
    setAuthModalMode,
    loginCustomer,
    registerCustomer,
    requestCustomerOtp,
    resetCustomerPasswordWithOtp,
    verifyAdminPin,
    loginAdmin,
    setCurrentView,
    showToast,
    settings,
    adminEmail,
    logSecurityEvent,
    featureFlags
  } = useStore();

  useBodyScrollLock(isAuthModalOpen);

  // Logo secret trigger for Admin
  const [logoClicks, setLogoClicks] = useState(0);

  // Customer Login Form State
  const [loginIdentifier, setLoginIdentifier] = useState(''); // Phone or Email
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);

  // Customer Register Form State
  const [regFullName, setRegFullName] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [agreedToPolicy, setAgreedToPolicy] = useState(true);

  // Forgot Password State
  const [forgotIdentifier, setForgotIdentifier] = useState('');
  const [forgotOtp, setForgotOtp] = useState('');
  const [forgotNewPassword, setForgotNewPassword] = useState('');
  const [isForgotOtpSent, setIsForgotOtpSent] = useState(false);

  // 2-Step Admin Login State (Step 1: PIN, Step 2: Account & Password, Step 3: 2FA Device Check)
  const [adminStep, setAdminStep] = useState<'pin' | 'login' | 'device_2fa'>('pin');
  const [adminPinInput, setAdminPinInput] = useState('');
  const [showAdminPin, setShowAdminPin] = useState(false);
  const [adminUsernameInput, setAdminUsernameInput] = useState('');
  const [adminPasswordInput, setAdminPasswordInput] = useState('');
  const [showAdminPassword, setShowAdminPassword] = useState(false);
  const [keepSession, setKeepSession] = useState(true);
  const [rememberLogin, setRememberLogin] = useState(false);
  const [syncAcrossStores, setSyncAcrossStores] = useState(false);
  const [isUsingRememberedAuth, setIsUsingRememberedAuth] = useState(false);
  const [device2FaOtp, setDevice2FaOtp] = useState<{ code: string; expiresAt: number; password: string } | null>(null);
  const [device2FaInput, setDevice2FaInput] = useState('');
  const [trustDeviceChecked, setTrustDeviceChecked] = useState(true);
  const [isSending2FaOtp, setIsSending2FaOtp] = useState(false);
  const [otpDeliveryNotice, setOtpDeliveryNotice] = useState<{ ok: boolean; text: string } | null>(null);
  const [resendCooldown, setResendCooldown] = useState(0);

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const t = setTimeout(() => setResendCooldown((prev) => Math.max(0, prev - 1)), 1000);
    return () => clearTimeout(t);
  }, [resendCooldown]);

  const dispatchAuthModal2FaOtp = async (code: string) => {
    const targetEmail = adminEmail || 'traivuho@gmail.com';
    setIsSending2FaOtp(true);
    setOtpDeliveryNotice(null);
    setResendCooldown(15);
    const result = await sendAdmin2FaOtpWebhook({
      webhookUrl: settings?.googleDriveWebhookUrl,
      recipient: targetEmail,
      otpCode: code,
      storeName: settings?.name || 'V&V Florielle',
      storeHotline: settings?.hotline || '0973.973.161',
      storeAddress: settings?.address || '105 Doãn Kế Thiện, Phú Diễn, Hà Nội',
      defaultDomain: typeof window !== 'undefined' ? window.location.origin : 'https://vvflorielle.pages.dev',
      logoVerticalUrl: settings?.logoVerticalUrl,
      customDomain: settings?.customDomain,
      subjectPrefix: '✿'
    });
    setIsSending2FaOtp(false);
    setOtpDeliveryNotice({ ok: result.ok, text: result.message });
    if (result.ok) {
      showToast(`Thiết bị mới! Đã gửi mã OTP 2FA tới ${maskEmail(targetEmail)}. Vui lòng kiểm tra Gmail.`, 'info');
    } else {
      showToast(result.message, 'error');
    }
  };

  // Load remembered credentials on entering admin mode
  useEffect(() => {
    if (authModalMode === 'admin') {
      const hasRemembered = localStorage.getItem('vvf_admin_has_remembered') === 'true';
      if (hasRemembered) {
        setRememberLogin(true);
        const savedUser = localStorage.getItem('vvf_admin_remembered_user') || '';
        setAdminUsernameInput(savedUser);
        setAdminPasswordInput('••••••••');
        setIsUsingRememberedAuth(true);
      }
    }
  }, [authModalMode]);

  if (!isAuthModalOpen) return null;

  // Secret 3-click trigger to access Admin Login
  const handleLogoSecretClick = () => {
    const next = logoClicks + 1;
    if (next >= 3) {
      setLogoClicks(0);
      setAuthModalMode('admin');
      showToast('Đã kích hoạt lối vào Quản Trị Hệ Thống!', 'info');
    } else {
      setLogoClicks(next);
      setTimeout(() => setLogoClicks(0), 1200);
    }
  };

  // Customer Login Submit
  const handleCustomerLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginIdentifier.trim()) {
      showToast('Vui lòng nhập Số điện thoại hoặc Gmail!', 'error');
      return;
    }
    const success = loginCustomer(loginIdentifier.trim(), loginPassword || undefined);
    if (success) {
      setIsAuthModalOpen(false);
      setLoginIdentifier('');
      setLoginPassword('');
    }
  };

  // Customer Register Submit
  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regFullName.trim() || !regPhone.trim()) {
      showToast('Vui lòng nhập đầy đủ Họ tên và Số điện thoại!', 'error');
      return;
    }
    if (!isValidVietnamesePhone(regPhone)) {
      showToast('Số điện thoại không hợp lệ! Vui lòng nhập lại', 'error');
      return;
    }
    if (regPassword.length < 6) {
      showToast('Mật khẩu đăng ký tối thiểu 6 ký tự!', 'error');
      return;
    }
    if (regPassword !== regConfirmPassword) {
      showToast('Mật khẩu xác nhận không khớp nhau!', 'error');
      return;
    }
    if (!agreedToPolicy) {
      showToast(
        featureFlags.canUseCart
          ? 'Vui lòng đồng ý chính sách bảo mật & mua hàng!'
          : 'Vui lòng đồng ý chính sách bảo mật thông tin!',
        'error'
      );
      return;
    }

    const success = registerCustomer(regFullName, regPhone, regEmail || undefined, regPassword);
    if (success) {
      setIsAuthModalOpen(false);
      setCurrentView('customer');
      setRegFullName('');
      setRegPhone('');
      setRegEmail('');
      setRegPassword('');
      setRegConfirmPassword('');
    }
  };

  // Forgot Password: Send OTP
  const handleSendForgotOtp = () => {
    if (!forgotIdentifier.trim()) {
      showToast('Vui lòng nhập SĐT hoặc Gmail để nhận OTP!', 'error');
      return;
    }
    requestCustomerOtp(forgotIdentifier.trim());
    setIsForgotOtpSent(true);
  };

  // Forgot Password: Submit Reset
  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotIdentifier.trim() || !forgotOtp.trim() || !forgotNewPassword.trim()) {
      showToast('Vui lòng nhập đầy đủ thông tin mã OTP và mật khẩu mới!', 'error');
      return;
    }
    const success = resetCustomerPasswordWithOtp(forgotIdentifier.trim(), forgotOtp.trim(), forgotNewPassword.trim());
    if (success) {
      setAuthModalMode('customer');
      setLoginIdentifier(forgotIdentifier.trim());
      setIsForgotOtpSent(false);
      setForgotOtp('');
      setForgotNewPassword('');
    }
  };

  // Step 1: Submit PIN Verification
  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminPinInput.trim()) {
      showToast('Vui lòng nhập Mã PIN bảo mật cấp 2!', 'error');
      return;
    }
    const isValid = verifyAdminPin(adminPinInput.trim());
    if (isValid) {
      setAdminStep('login');
      showToast('Xác thực PIN thành công! Vui lòng nhập tài khoản & mật khẩu.', 'success');
    } else {
      showToast('Mã PIN bảo mật cấp 2 không chính xác!', 'error');
    }
  };

  // Step 2: Submit Account & Password Login (kèm kiểm tra thiết bị tin cậy & OTP 2FA)
  const handleAdminSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanUser = adminUsernameInput.trim();
    if (!cleanUser) {
      showToast('Vui lòng nhập Tên tài khoản quản trị!', 'error');
      return;
    }

    let passwordToUse = adminPasswordInput;
    if (isUsingRememberedAuth) {
      const stored = localStorage.getItem('vvf_admin_remembered_auth');
      if (stored) {
        try {
          passwordToUse = atob(stored);
        } catch {
          passwordToUse = adminPasswordInput;
        }
      }
    }

    if (!passwordToUse.trim()) {
      showToast('Vui lòng nhập Mật khẩu quản trị!', 'error');
      return;
    }

    const cleanPass = passwordToUse.trim();
    const isPinValid = verifyAdminPin(adminPinInput.trim());
    const isValidCredential =
      isStoreAdminAccount(cleanUser) && isStoreAdminPasswordValid('vvf_', cleanUser, cleanPass) && isPinValid;

    if (isValidCredential && isDevice2FaEnabled() && !isDeviceTrusted()) {
      const code = Math.floor(100000 + Math.random() * 900000).toString();
      setDevice2FaOtp({ code, expiresAt: Date.now() + 5 * 60 * 1000, password: cleanPass });
      setDevice2FaInput('');
      setAdminStep('device_2fa');
      logSecurityEvent(cleanUser, 'LOGIN_FAILED', 'WARNING', 'Phát hiện đăng nhập quản trị qua AuthModal từ thiết bị mới. Đã yêu cầu 2FA OTP.');
      void dispatchAuthModal2FaOtp(code);
      return;
    }

    const success = loginAdmin(
      cleanUser,
      cleanPass,
      adminPinInput.trim(),
      keepSession,
      rememberLogin,
      syncAcrossStores
    );

    if (success) {
      ensureCurrentDeviceTrusted(cleanUser === 'admin' ? 'Máy Admin' : 'Máy Chủ Quán');
      setIsAuthModalOpen(false);
      setAdminStep('pin');
      setAdminPinInput('');
      if (!rememberLogin) {
        setAdminUsernameInput('');
        setAdminPasswordInput('');
        setIsUsingRememberedAuth(false);
      }
    }
  };

  const handleAuthModalDevice2FaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!device2FaOtp || Date.now() > device2FaOtp.expiresAt) {
      showToast('Mã OTP 2FA đã hết hạn!', 'error');
      return;
    }
    if (device2FaOtp.code !== device2FaInput.trim()) {
      showToast('Mã OTP xác thực 2FA không chính xác!', 'error');
      return;
    }
    if (trustDeviceChecked) {
      trustCurrentDevice(90, adminUsernameInput.trim() === 'admin' ? 'Máy Admin' : 'Máy Chủ Quán');
    }
    const success = loginAdmin(
      adminUsernameInput.trim(),
      device2FaOtp.password,
      adminPinInput.trim(),
      keepSession,
      rememberLogin,
      syncAcrossStores
    );
    if (success) {
      setIsAuthModalOpen(false);
      setAdminStep('pin');
      setAdminPinInput('');
      setDevice2FaOtp(null);
      setDevice2FaInput('');
      if (!rememberLogin) {
        setAdminUsernameInput('');
        setAdminPasswordInput('');
        setIsUsingRememberedAuth(false);
      }
    }
  };

  return (
    <div className="glass-overlay z-[100000]" onClick={() => setIsAuthModalOpen(false)}>
      <div
        className="glass-modal-content max-w-sm sm:max-w-md w-full relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Fixed Header with Tab Switcher (Customer / Register) & Discreet Admin Mode */}
        <div className="glass-modal-header">
          {authModalMode === 'admin' ? (
            <div className="flex items-center gap-2 flex-1 mr-3">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-600 animate-pulse" />
              <span className="text-xs font-black text-purple-900 dark:text-purple-300 uppercase tracking-wider">
                Xác Thực Quản Trị Hệ Thống
              </span>
              <button
                type="button"
                onClick={() => setAuthModalMode('customer')}
                className="ml-auto text-[11px] text-slate-500 dark:text-slate-400 hover:text-emerald-700 dark:hover:text-emerald-300 font-semibold"
              >
                Về Khách Hàng
              </button>
            </div>
          ) : (
            <div className="flex p-1 bg-slate-100/90 dark:bg-[#0d221d]/90 rounded-2xl border border-white/80 dark:border-emerald-400/20 flex-1 mr-3">
              <button
                type="button"
                onClick={() => setAuthModalMode('customer')}
                className={`flex-1 py-1.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  authModalMode === 'customer' || authModalMode === 'forgot'
                    ? 'bg-white dark:bg-[#15312a] text-emerald-800 dark:text-emerald-200 shadow-sm'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                <img src="/icons/clay/icon-user-bright-3d.webp" alt="" className="w-3.5 h-3.5 object-contain" />
                <span>Đăng Nhập</span>
              </button>
              <button
                type="button"
                onClick={() => setAuthModalMode('register')}
                className={`flex-1 py-1.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  authModalMode === 'register'
                    ? 'bg-white dark:bg-[#15312a] text-emerald-800 dark:text-emerald-200 shadow-sm'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>Đăng Ký Mới</span>
              </button>
            </div>
          )}

          <button
            onClick={() => setIsAuthModalOpen(false)}
            className="p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100/80 transition-colors cursor-pointer"
            title="Đóng cửa sổ"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Modal Body */}
        <div className="glass-modal-body p-5 sm:p-6">
          {/* 1. CUSTOMER LOGIN MODE */}
          {authModalMode === 'customer' && (
          <div>
            <div className="text-center mb-5">
              <div
                onClick={handleLogoSecretClick}
                className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-100/85 via-white to-teal-50/75 mx-auto flex items-center justify-center cursor-pointer select-none transition-transform hover:scale-105 active:scale-95 border border-white/95 shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.95),0_6px_16px_rgba(5,150,105,0.14)]"
                title="V&V Florielle Member"
              >
                <img src="/icons/clay/icon-user-bright-3d.webp" alt="Thành viên" className="w-10 h-10 object-contain" />
              </div>
              <h3 className="font-bold text-base text-slate-900 mt-3">Đăng Nhập Thành Viên</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Nhập Số điện thoại hoặc Gmail để theo dõi đơn và tích lũy điểm
              </p>
            </div>

            <form onSubmit={handleCustomerLoginSubmit} className="space-y-3.5">
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">
                  Số điện thoại hoặc Gmail
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    placeholder="VD: 0912345678 hoặc email@gmail.com"
                    value={loginIdentifier}
                    onChange={(e) => setLoginIdentifier(e.target.value)}
                    className="glass-input w-full text-xs py-2.5 !pl-10 rounded-xl"
                  />
                  <img src="/icons/2d-clean/icon-phone-2d.webp" alt="" className="w-4 h-4 object-contain absolute left-3 top-2.5 pointer-events-none" />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-semibold text-slate-700">Mật khẩu</label>
                  <button
                    type="button"
                    onClick={() => setAuthModalMode('forgot')}
                    className="text-[11px] text-emerald-700 hover:underline font-medium"
                  >
                    Quên mật khẩu?
                  </button>
                </div>
                <div className="relative">
                  <input
                    type={showLoginPassword ? 'text' : 'password'}
                    placeholder="Nhập mật khẩu của bạn"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="glass-input w-full text-xs py-2.5 !pl-10 !pr-10 rounded-xl"
                  />
                  <img src="/icons/clay/icon-lock-3d.webp" alt="" className="w-4 h-4 object-contain absolute left-3 top-2.5 pointer-events-none" />
                  <button
                    type="button"
                    onClick={() => setShowLoginPassword(!showLoginPassword)}
                    className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600"
                  >
                    {showLoginPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="btn-primary w-full py-2.5 text-xs font-semibold rounded-xl shadow-md"
                >
                  Đăng Nhập Ngay
                </button>
              </div>

              <div className="text-center pt-2.5 border-t border-slate-100">
                <p className="text-xs text-slate-500">
                  Chưa có tài khoản?{' '}
                  <button
                    type="button"
                    onClick={() => setAuthModalMode('register')}
                    className="text-emerald-700 font-bold hover:underline"
                  >
                    Đăng ký thành viên mới
                  </button>
                </p>
              </div>
            </form>
          </div>
        )}

        {/* 2. CUSTOMER REGISTRATION MODE */}
        {authModalMode === 'register' && (
          <div>
            <div className="text-center mb-4">
              <div className="w-12 h-12 mx-auto flex items-center justify-center mb-2 shrink-0">
                <img src="/icons/clay/icon-user-bright-3d.webp" alt="Đăng ký" className="w-11 h-11 object-contain drop-shadow-sm" />
              </div>
              <h3 className="font-bold text-base text-slate-900">Đăng Ký Thành Viên V&V</h3>
              <div className="mt-1 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-semibold text-emerald-800">
                <img src="/icons/clay/icon-sparkles-3d.webp" alt="" className="w-3.5 h-3.5 object-contain" />
                <span>
                  {featureFlags.canUseVouchers
                    ? 'Tặng 10 điểm khởi đầu & Voucher FREESHIP30K'
                    : 'Lưu bộ sưu tập hoa yêu thích & ưu đãi thành viên'}
                </span>
              </div>
            </div>

            <form onSubmit={handleRegisterSubmit} className="space-y-2.5">
              <div>
                <label className="text-[11px] font-semibold text-slate-700 block mb-0.5">
                  Họ và tên <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="VD: Nguyễn Thu Thảo"
                  value={regFullName}
                  onChange={(e) => setRegFullName(e.target.value)}
                  className="glass-input w-full text-xs py-2 px-3 rounded-xl"
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-slate-700 block mb-0.5">
                  Số điện thoại (Định danh chính) <span className="text-rose-500">*</span>
                </label>
                <input
                  type="tel"
                  required
                  placeholder="VD: 0987654321"
                  value={regPhone}
                  onChange={(e) => setRegPhone(e.target.value)}
                  className="glass-input w-full text-xs py-2 px-3 rounded-xl"
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-slate-700 block mb-0.5">
                  Gmail (Để nhận thông báo đơn & OTP)
                </label>
                <input
                  type="email"
                  placeholder="VD: thuthao@gmail.com"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  className="glass-input w-full text-xs py-2 px-3 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[11px] font-semibold text-slate-700 block mb-0.5">
                    Mật khẩu <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type={showRegPassword ? 'text' : 'password'}
                      required
                      minLength={6}
                      placeholder="Tối thiểu 6 ký tự"
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      className="glass-input w-full text-xs py-2 px-3 pr-8 rounded-xl"
                    />
                    <button
                      type="button"
                      onClick={() => setShowRegPassword(!showRegPassword)}
                      className="absolute right-2 top-2 text-slate-400"
                    >
                      {showRegPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-semibold text-slate-700 block mb-0.5">
                    Xác nhận mật khẩu <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type={showRegPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    placeholder="Nhập lại mật khẩu"
                    value={regConfirmPassword}
                    onChange={(e) => setRegConfirmPassword(e.target.value)}
                    className="glass-input w-full text-xs py-2 px-3 rounded-xl"
                  />
                </div>
              </div>

              {/* Checkbox Chấp nhận Chính sách bảo mật và chính sách mua hàng */}
              <div className="pt-1">
                <label className="flex items-start gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    required
                    checked={agreedToPolicy}
                    onChange={(e) => setAgreedToPolicy(e.target.checked)}
                    className="mt-0.5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer w-3.5 h-3.5 shrink-0"
                  />
                  <span className="text-[11px] text-slate-600 leading-snug">
                    Tôi đồng ý với{' '}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        if (typeof window !== 'undefined') {
                          window.dispatchEvent(new CustomEvent('open-policy-modal'));
                        }
                      }}
                      className="text-emerald-700 hover:text-emerald-900 font-bold underline underline-offset-2 inline-block cursor-pointer"
                    >
                      {featureFlags.canUseCart ? 'chính sách bảo mật và chính sách mua hàng' : 'chính sách bảo mật thông tin khách hàng'}
                    </button>
                    {' '}(<button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        if (typeof window !== 'undefined') {
                          window.dispatchEvent(new CustomEvent('open-policy-modal'));
                        }
                      }}
                      className="text-emerald-700 hover:text-emerald-900 font-semibold underline inline-block cursor-pointer"
                    >
                      Xem chi tiết
                    </button>)
                  </span>
                </label>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="btn-primary w-full py-2.5 text-xs font-semibold rounded-xl shadow-md"
                >
                  Đăng Ký Ngay
                </button>
              </div>

              <div className="text-center pt-2.5 border-t border-slate-100">
                <p className="text-xs text-slate-500">
                  Đã có tài khoản?{' '}
                  <button
                    type="button"
                    onClick={() => setAuthModalMode('customer')}
                    className="text-emerald-700 font-bold hover:underline"
                  >
                    Đăng nhập
                  </button>
                </p>
              </div>
            </form>
          </div>
        )}

        {/* 3. FORGOT PASSWORD MODE */}
        {authModalMode === 'forgot' && (
          <div>
            <button
              onClick={() => setAuthModalMode('customer')}
              className="inline-flex items-center gap-1.5 text-xs text-emerald-700 hover:text-emerald-900 font-semibold mb-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Quay lại đăng nhập</span>
            </button>

            <div className="text-center mb-4">
              <div className="w-12 h-12 mx-auto flex items-center justify-center mb-2 shrink-0">
                <img src="/icons/clay/icon-lock-3d.webp" alt="Quên mật khẩu" className="w-11 h-11 object-contain drop-shadow-sm" />
              </div>
              <h3 className="font-bold text-base text-slate-900">Quên Mật Khẩu</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Nhận mã OTP 6 số để đặt lại mật khẩu mới
              </p>
            </div>

            <form onSubmit={handleForgotSubmit} className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">
                  Số điện thoại hoặc Gmail tài khoản
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    placeholder="Nhập SĐT hoặc Gmail"
                    value={forgotIdentifier}
                    onChange={(e) => setForgotIdentifier(e.target.value)}
                    className="glass-input flex-1 text-xs py-2 px-3 rounded-xl"
                  />
                  <button
                    type="button"
                    onClick={handleSendForgotOtp}
                    className="px-3 py-2 bg-emerald-100 text-emerald-800 hover:bg-emerald-200 rounded-xl text-xs font-semibold shrink-0"
                  >
                    {isForgotOtpSent ? 'Gửi lại' : 'Lấy mã OTP'}
                  </button>
                </div>
              </div>

              {isForgotOtpSent && (
                <div className="p-2 rounded-xl bg-emerald-50 border border-emerald-200 text-[11px] text-emerald-800 flex items-center gap-1.5">
                  <img src="/icons/2d-clean/icon-check-circle-2d.webp" alt="" className="w-4 h-4 object-contain shrink-0" />
                  <span>Mã OTP đã được gửi tới hộp thư/SMS của bạn. Vui lòng kiểm tra để nhập mã.</span>
                </div>
              )}

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">
                  Mã OTP 6 số
                </label>
                <input
                  type="text"
                  required
                  maxLength={6}
                  placeholder="Nhập 6 số OTP"
                  value={forgotOtp}
                  onChange={(e) => setForgotOtp(e.target.value)}
                  className="glass-input w-full text-center text-sm font-mono tracking-widest py-2 rounded-xl"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">
                  Mật khẩu mới
                </label>
                <input
                  type="password"
                  required
                  minLength={6}
                  placeholder="Nhập mật khẩu mới"
                  value={forgotNewPassword}
                  onChange={(e) => setForgotNewPassword(e.target.value)}
                  className="glass-input w-full text-xs py-2 px-3 rounded-xl"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="btn-primary w-full py-2.5 text-xs font-semibold rounded-xl shadow-md"
                >
                  Đặt Lại Mật Khẩu
                </button>
              </div>
            </form>
          </div>
        )}

        {/* 4. ADMIN LOGIN MODE (2-Step Verification: PIN -> Account & Password) */}
        {authModalMode === 'admin' && (
          <div>
            {adminStep === 'pin' ? (
              /* Step 1: Mã PIN bảo mật cấp 2 */
              <div>
                <div className="flex items-center justify-between mb-4">
                  <button
                    type="button"
                    onClick={() => {
                      setAuthModalMode('customer');
                      setAdminPinInput('');
                    }}
                    className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-800 font-semibold cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Trở về</span>
                  </button>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    Bước 1 / 2: Mã PIN
                  </span>
                </div>

                <div className="text-center mb-5">
                  <div className="w-12 h-12 mx-auto flex items-center justify-center mb-2 shrink-0">
                    <img src="/icons/clay/icon-lock-3d.webp" alt="Mã PIN" className="w-11 h-11 object-contain drop-shadow-sm" />
                  </div>
                  <h3 className="font-bold text-base text-slate-900">Xác Thực Mã PIN Quản Trị</h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Vui lòng nhập mã PIN để tiếp tục
                  </p>
                </div>

                <form onSubmit={handlePinSubmit} className="space-y-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1.5 text-center">
                      Mã PIN Bảo Mật
                    </label>
                    <div className="relative max-w-[260px] mx-auto">
                      <input
                        type={showAdminPin ? 'text' : 'password'}
                        required
                        autoFocus
                        maxLength={8}
                        placeholder="••••••••"
                        value={adminPinInput}
                        onChange={(e) => setAdminPinInput(e.target.value)}
                        className="glass-input w-full text-center text-lg font-mono tracking-[0.35em] py-2.5 px-9 rounded-xl shadow-inner border border-slate-300 focus:border-purple-600 focus:ring-2 focus:ring-purple-200"
                      />
                      <button
                        type="button"
                        onClick={() => setShowAdminPin(!showAdminPin)}
                        className="absolute right-3 top-3 text-slate-400 hover:text-slate-600 cursor-pointer"
                        title={showAdminPin ? 'Ẩn mã PIN' : 'Hiện mã PIN'}
                      >
                        {showAdminPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-700 to-teal-700 hover:from-emerald-800 hover:to-teal-800 text-white text-xs font-bold transition-all shadow-md shadow-emerald-700/20 active:scale-[0.99] cursor-pointer flex items-center justify-center gap-2 border border-white/20"
                    >
                      <span>Xác Nhận & Tiếp Tục</span>
                      <ArrowLeft className="w-3.5 h-3.5 rotate-180" />
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              /* Step 2: Tài khoản & Mật khẩu Quản trị */
              <div>
                <div className="flex items-center justify-between mb-4">
                  <button
                    type="button"
                    onClick={() => setAdminStep('pin')}
                    className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-800 font-semibold cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Nhập lại PIN</span>
                  </button>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1">
                    <img src="/icons/2d-clean/icon-check-circle-2d.webp" alt="" className="w-3 h-3 object-contain shrink-0" />
                    <span>PIN Hợp Lệ</span>
                  </span>
                </div>

                <div className="text-center mb-4">
                  <div className="w-12 h-12 mx-auto flex items-center justify-center mb-2 shrink-0">
                    <img src="/icons/clay/icon-shield-3d.webp" alt="Quản trị" className="w-11 h-11 object-contain drop-shadow-sm" />
                  </div>
                  <h3 className="font-bold text-base text-slate-900">Đăng Nhập Quản Trị V&V</h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Nhập tài khoản và mật khẩu quản trị hệ thống
                  </p>
                </div>

                <form onSubmit={handleAdminSubmit} className="space-y-3">
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">
                      Tài khoản Quản trị
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        required
                        placeholder="Nhập tên tài khoản"
                        value={adminUsernameInput}
                        onChange={(e) => {
                          setAdminUsernameInput(e.target.value);
                          if (isUsingRememberedAuth) {
                            setIsUsingRememberedAuth(false);
                            setAdminPasswordInput('');
                          }
                        }}
                        className="glass-input w-full text-xs py-2.5 !pl-10 rounded-xl font-mono"
                      />
                      <img src="/icons/clay/icon-user-bright-3d.webp" alt="" className="w-4 h-4 object-contain absolute left-3 top-2.5 pointer-events-none" />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-xs font-semibold text-slate-700">
                        Mật khẩu Quản trị
                      </label>
                      {isUsingRememberedAuth && (
                        <span className="text-[10px] text-emerald-600 font-medium">
                          Đã nạp mật khẩu đã lưu
                        </span>
                      )}
                    </div>
                    <div className="relative">
                      <input
                        type={showAdminPassword && !isUsingRememberedAuth ? 'text' : 'password'}
                        required
                        placeholder="Nhập mật khẩu"
                        value={adminPasswordInput}
                        onChange={(e) => {
                          setAdminPasswordInput(e.target.value);
                          setIsUsingRememberedAuth(false);
                        }}
                        className="glass-input w-full text-xs py-2.5 !pl-10 !pr-10 rounded-xl font-mono"
                      />
                      <img src="/icons/clay/icon-lock-3d.webp" alt="" className="w-4 h-4 object-contain absolute left-3 top-2.5 pointer-events-none" />
                      <button
                        type="button"
                        onClick={() => {
                          if (isUsingRememberedAuth) {
                            showToast('Mật khẩu đã ghi nhớ được che kín an toàn.', 'info');
                            return;
                          }
                          setShowAdminPassword(!showAdminPassword);
                        }}
                        className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600 cursor-pointer"
                        title={showAdminPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                      >
                        {showAdminPassword && !isUsingRememberedAuth ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Checkboxes: Duy trì đăng nhập, Ghi nhớ đăng nhập & Đồng bộ đăng nhập */}
                  <div className="space-y-2.5 pt-1.5 border-t border-slate-100">
                    <label className="flex items-center gap-2.5 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={keepSession}
                        onChange={(e) => setKeepSession(e.target.checked)}
                        className="w-4 h-4 text-purple-600 rounded border-slate-300 focus:ring-purple-500 cursor-pointer"
                      />
                      <span className="text-xs font-semibold text-slate-800">
                        Duy trì đăng nhập
                      </span>
                    </label>

                    <label className="flex items-center gap-2.5 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={rememberLogin}
                        onChange={(e) => setRememberLogin(e.target.checked)}
                        className="w-4 h-4 text-purple-600 rounded border-slate-300 focus:ring-purple-500 cursor-pointer"
                      />
                      <span className="text-xs font-semibold text-slate-800">
                        Ghi nhớ đăng nhập
                      </span>
                    </label>

                    <label className="flex items-center gap-2.5 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={syncAcrossStores}
                        onChange={(e) => setSyncAcrossStores(e.target.checked)}
                        className="w-4 h-4 text-emerald-600 rounded border-slate-300 focus:ring-emerald-500 cursor-pointer"
                      />
                      <span className="text-xs font-semibold text-slate-800">
                        Đồng bộ đăng nhập cho cả 2 cửa hàng
                      </span>
                    </label>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs font-bold transition-all shadow-md hover:shadow-purple-700/20 active:scale-[0.99] cursor-pointer"
                    >
                      Đăng Nhập Quản Trị Hệ Thống
                    </button>
                  </div>
                </form>
              </div>
            )}

            {adminStep === 'device_2fa' && (
              <form onSubmit={handleAuthModalDevice2FaSubmit} className="space-y-3 text-left">
                <button
                  type="button"
                  onClick={() => setAdminStep('login')}
                  className="inline-flex items-center gap-1.5 text-xs text-purple-700 hover:text-purple-900 font-semibold cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Quay lại</span>
                </button>
                <div className="p-3 rounded-xl bg-sky-50 border border-sky-200 text-xs text-sky-900 space-y-1">
                  <strong className="block">Xác thực Thiết bị mới (2FA)</strong>
                  <p className="text-[11px] text-slate-600">
                    Mã OTP 6 số đang được gửi tới hòm thư <strong>{maskEmail(adminEmail || 'traivuho@gmail.com')}</strong>.
                  </p>
                  {isSending2FaOtp && (
                    <p className="text-[11px] font-semibold text-sky-700 flex items-center gap-1 pt-0.5">
                      <RefreshCw className="w-3 h-3 animate-spin" />
                      <span>Đang gửi mã xác thực...</span>
                    </p>
                  )}
                  {otpDeliveryNotice && (
                    <p className={`text-[11px] font-semibold pt-0.5 ${otpDeliveryNotice.ok ? 'text-emerald-700' : 'text-rose-600'}`}>
                      {otpDeliveryNotice.text}
                    </p>
                  )}
                </div>
                <div className="flex items-center justify-between text-xs">
                  <label className="font-bold text-slate-700">Mã OTP 6 số *</label>
                  <button
                    type="button"
                    disabled={isSending2FaOtp || resendCooldown > 0}
                    onClick={() => {
                      if (!device2FaOtp) return;
                      const code = Math.floor(100000 + Math.random() * 900000).toString();
                      setDevice2FaOtp({ code, expiresAt: Date.now() + 5 * 60 * 1000, password: device2FaOtp.password });
                      void dispatchAuthModal2FaOtp(code);
                    }}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-purple-700 hover:text-purple-900 disabled:text-slate-400 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <RefreshCw className={`w-3 h-3 ${isSending2FaOtp ? 'animate-spin' : ''}`} />
                    <span>{resendCooldown > 0 ? `Gửi lại (${resendCooldown}s)` : 'Gửi lại mã OTP'}</span>
                  </button>
                </div>
                <input
                  type="text"
                  required
                  maxLength={6}
                  placeholder="••••••"
                  value={device2FaInput}
                  onChange={(e) => setDevice2FaInput(e.target.value)}
                  className="glass-input w-full text-center font-mono tracking-widest text-base py-2.5 rounded-xl"
                />
                <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={trustDeviceChecked}
                    onChange={(e) => setTrustDeviceChecked(e.target.checked)}
                    className="rounded text-purple-600 focus:ring-purple-500 w-4 h-4"
                  />
                  <span>Tin cậy thiết bị này 90 ngày</span>
                </label>
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs font-bold shadow-md cursor-pointer"
                >
                  Xác Thực &amp; Đăng Nhập
                </button>
              </form>
            )}
          </div>
        )}
        </div>

        {/* Stealth Admin Entrance (Faint, discreet trigger at bottom-right corner) */}
        {authModalMode !== 'admin' && (
          <button
            type="button"
            onClick={() => {
              setAuthModalMode('admin');
              setAdminStep('pin');
            }}
            className="absolute bottom-2.5 right-3 p-1 rounded text-slate-400 hover:text-slate-600 transition-opacity cursor-pointer focus:outline-none select-none"
            style={{ opacity: 0.12 }}
            aria-label="system-trigger"
            title=""
          >
            <span className="inline-block w-2.5 h-2.5 rounded-full border border-slate-400/80" />
          </button>
        )}
      </div>
    </div>
  );
};
