import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  Lock,
  KeyRound,
  Mail,
  Building2,
  QrCode,
  Upload,
  ShieldCheck,
  CheckCircle2,
  RefreshCw,
  Image as ImageIcon,
  Copy,
  ExternalLink,
  ShieldAlert,
  AlertTriangle,
  History,
  Timer,
  Download,
  Laptop,
  Smartphone,
  X,
  Eye,
  EyeOff,
  ArrowLeft,
  Bot,
  Sparkles,
  Cpu,
  Trash2,
  Infinity as InfinityIcon
} from 'lucide-react';
import { useStore } from '../../../context/StoreContext';
import { ShopSettings } from '../../../types';
import { VIETNAMESE_BANKS } from '../../../data/mockData';
import { compressImage } from '../../../utils/imageCompressor';
import { useBodyScrollLock } from '../../../utils/scrollLock';
import { maskEmail } from '../../../utils/formatters';
import {
  clearAllTrustedDevices,
  ensureCurrentDeviceTrusted,
  getDeviceDefaultLabel,
  getDeviceFingerprint,
  isDevice2FaEnabled,
  listTrustedDevices,
  removeTrustedDevice,
  setDevice2FaEnabled,
  trustCurrentDevice,
  TrustedDeviceDuration,
  TrustedDeviceView,
  updateTrustedDeviceDuration
} from '../../../utils/security';

interface SecuritySubpageProps {
  onBackToDashboard: () => void;
  adminEmail: string;
  changeAdminCredentials: (oldPass: string, oldPin?: string, newPass?: string, newPin?: string) => boolean;
  saveGmailConfig: (email: string, appPass: string) => void;
  requestPinResetOtp: (email: string) => void;
  showToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
  title?: string;
  settings?: ShopSettings;
  updateSettings?: (newSettings: Partial<ShopSettings>) => void;
}

export const SecuritySubpage: React.FC<SecuritySubpageProps> = ({
  onBackToDashboard,
  adminEmail,
  changeAdminCredentials,
  saveGmailConfig,
  requestPinResetOtp,
  showToast,
  title = 'Bảo Mật PIN Cấp 2, Mật Khẩu & Tài Khoản Ngân Hàng',
  settings,
  updateSettings
}) => {
  const {
    requestBankChangeOtp,
    verifyBankChangeAndSave,
    securityAuditLogs,
    isSecurityUnlocked,
    unlockSecurityWithPin,
    lockSecurity
  } = useStore();

  const [securityPinInput, setSecurityPinInput] = useState('');
  const [showPinInput, setShowPinInput] = useState(false);
  const [pinErrorMsg, setPinErrorMsg] = useState('');
  const pinInputRef = useRef<HTMLInputElement>(null);

  useBodyScrollLock(!isSecurityUnlocked);

  useEffect(() => {
    if (!isSecurityUnlocked) {
      setSecurityPinInput('');
      setPinErrorMsg('');
      const timer = setTimeout(() => {
        pinInputRef.current?.focus();
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [isSecurityUnlocked]);

  const handleUnlockSecurity = (e: React.FormEvent) => {
    e.preventDefault();
    const pin = securityPinInput.trim();
    if (!pin) {
      setPinErrorMsg('Vui lòng nhập Mã Bảo Mật Cấp 2!');
      pinInputRef.current?.focus();
      return;
    }
    const success = unlockSecurityWithPin(pin);
    if (success) {
      setSecurityPinInput('');
      setPinErrorMsg('');
    } else {
      setPinErrorMsg('Mã Bảo Mật Cấp 2 không chính xác! Vui lòng thử lại.');
      pinInputRef.current?.select();
    }
  };

  // Password and PIN tab switch state
  const [activeCredTab, setActiveCredTab] = useState<'PASSWORD' | 'PIN'>('PASSWORD');

  // Password state
  const [currentPassForPass, setCurrentPassForPass] = useState('');
  const [newPasswordInput, setNewPasswordInput] = useState('');
  const [confirmPasswordInput, setConfirmPasswordInput] = useState('');

  // PIN state
  const [currentPassForPin, setCurrentPassForPin] = useState('');
  const [currentPinForPin, setCurrentPinForPin] = useState('');
  const [newPinInput, setNewPinInput] = useState('');
  const [confirmPinInput, setConfirmPinInput] = useState('');

  // Gmail config state: Phân định rành mạch giữa hòm thư gửi tiệm (vvflorielle) và hòm thư nhận admin (traivuho)
  const [editSenderEmail, setEditSenderEmail] = useState(() => localStorage.getItem('vvf_sender_email') || 'vvflorielle@gmail.com');
  const [editAdminEmail, setEditAdminEmail] = useState(adminEmail);
  const [editAppPassword, setEditAppPassword] = useState(() => localStorage.getItem('vvf_gmail_app_pw') || '');
  const [editWebhookUrl, setEditWebhookUrl] = useState(() => settings?.googleDriveWebhookUrl || '');

  useEffect(() => {
    if (settings?.googleDriveWebhookUrl !== undefined) {
      setEditWebhookUrl(settings.googleDriveWebhookUrl);
    }
  }, [settings?.googleDriveWebhookUrl]);

  // Google Gemini AI Key State (Security Level 2)
  const [geminiApiKeyInput, setGeminiApiKeyInput] = useState<string>(settings?.geminiApiKey || '');
  const [showApiKey, setShowApiKey] = useState<boolean>(false);
  const [isTestingKey, setIsTestingKey] = useState<boolean>(false);
  const [testKeyResult, setTestKeyResult] = useState<{ success: boolean; message: string } | null>(null);

  useEffect(() => {
    if (settings?.geminiApiKey !== undefined) {
      setGeminiApiKeyInput(settings.geminiApiKey);
    }
  }, [settings?.geminiApiKey]);

  const handleTestGeminiKey = async () => {
    const key = geminiApiKeyInput.trim();
    if (!key) {
      setTestKeyResult({ success: false, message: 'Vui lòng dán mã API Key trước khi kiểm tra!' });
      return;
    }
    setIsTestingKey(true);
    setTestKeyResult(null);

    const testModels = ['gemini-2.5-flash', 'gemini-2.5-flash-lite', 'gemini-flash-latest', 'gemini-3.5-flash-lite', 'gemini-3.1-flash-lite', 'gemini-3.8-flash'];
    let connectedModel = '';
    let lastErrorMsg = '';

    for (const model of testModels) {
      try {
        const resp = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: 'Ping test. Reply with OK' }] }]
            })
          }
        );
        if (resp.ok) {
          connectedModel = model;
          break;
        } else {
          const errJson = await resp.json().catch(() => ({}));
          lastErrorMsg = errJson?.error?.message || `Lỗi HTTP ${resp.status}`;
        }
      } catch (e: any) {
        lastErrorMsg = e.message || 'Không thể gọi tới Google API';
      }
    }

    if (connectedModel) {
      setTestKeyResult({
        success: true,
        message: `Khóa API hoạt động hoàn hảo! Đã kết nối thành công với Google Gemini (${connectedModel}).`
      });
      showToast(`Kết nối Google Gemini AI (${connectedModel}) thành công!`, 'success');
    } else {
      setTestKeyResult({
        success: false,
        message: `Không thể kết nối: ${lastErrorMsg || 'Khóa API không hợp lệ hoặc bị giới hạn'}`
      });
    }

    setIsTestingKey(false);
  };

  const handleSaveGeminiKey = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanKey = geminiApiKeyInput.trim();
    updateSettings?.({ geminiApiKey: cleanKey });
    showToast(cleanKey ? 'Đã lưu Khóa Google Gemini AI thành công!' : 'Đã xóa Khóa Google Gemini AI', 'success');
  };

  // Bank & VietQR Protected Configuration state
  const [bankId, setBankId] = useState<string>(settings?.bankId || 'VCB');
  const [bankName, setBankName] = useState<string>(settings?.bankName || 'Vietcombank');
  const [bankAccount, setBankAccount] = useState<string>(settings?.bankAccount || '1029384756');
  const [bankHolder, setBankHolder] = useState<string>(settings?.bankHolder || 'V&V FLORIELLE');
  const [bankQrImageUrl, setBankQrImageUrl] = useState<string>(settings?.bankQrImageUrl || '');
  const [useAutoVietQr, setUseAutoVietQr] = useState<boolean>(
    settings?.useAutoVietQr !== undefined ? settings.useAutoVietQr : true
  );
  const [testAmount, setTestAmount] = useState<number>(340000);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // 2FA Bank Protection State (PIN + OTP Gmail)
  const [isBank2FaModalOpen, setIsBank2FaModalOpen] = useState(false);
  const [bankPinInput, setBankPinInput] = useState('');
  const [bankOtpInput, setBankOtpInput] = useState('');
  const [bankOtpCooldown, setBankOtpCooldown] = useState(0);

  useBodyScrollLock(isBank2FaModalOpen);

  useEffect(() => {
    if (bankOtpCooldown <= 0) return;
    const timer = setInterval(() => {
      setBankOtpCooldown((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [bankOtpCooldown]);

  // Audit Trail Filter & Export (Remediation)
  const [auditSeverityFilter, setAuditSeverityFilter] = useState<'ALL' | 'CRITICAL' | 'WARNING' | 'INFO'>('ALL');
  const [auditSearch, setAuditSearch] = useState('');

  const filteredAuditLogs = securityAuditLogs.filter((log) => {
    const matchSeverity = auditSeverityFilter === 'ALL' || log.severity === auditSeverityFilter;
    const matchSearch =
      !auditSearch.trim() ||
      log.actor.toLowerCase().includes(auditSearch.toLowerCase()) ||
      log.eventType.toLowerCase().includes(auditSearch.toLowerCase()) ||
      log.description.toLowerCase().includes(auditSearch.toLowerCase());
    return matchSeverity && matchSearch;
  });

  const handleExportAuditLogsCsv = () => {
    if (filteredAuditLogs.length === 0) return;
    const headers = ['Mã Bản Ghi', 'Thời Gian', 'Mức Độ', 'Loại Sự Kiện', 'Tác Nhân', 'Nội Dung Chi Tiết'];
    const rows = filteredAuditLogs.map((log) => [
      `"${log.id}"`,
      `"${log.timestamp}"`,
      `"${log.severity}"`,
      `"${log.eventType}"`,
      `"${log.actor}"`,
      `"${log.description.replace(/"/g, '""')}"`
    ].join(','));

    const csvContent = '\uFEFF' + [headers.join(','), ...rows].join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Nhat_Ky_An_Ninh_VVFlorielle_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('Đã xuất file nhật ký an ninh CSV thành công!', 'success');
  };

  const [device2FaEnabled, setDevice2FaEnabledState] = useState<boolean>(() => isDevice2FaEnabled());
  const [trustedDevices, setTrustedDevices] = useState<TrustedDeviceView[]>(() => listTrustedDevices());
  const [currentDeviceNameInput, setCurrentDeviceNameInput] = useState('');
  const currentFingerprint = getDeviceFingerprint();
  const currentTrustedDevice = trustedDevices.find((d) => d.isCurrent);

  const refreshTrustedDevices = () => {
    setTrustedDevices(listTrustedDevices());
    setDevice2FaEnabledState(isDevice2FaEnabled());
  };

  useEffect(() => {
    if (isSecurityUnlocked) {
      ensureCurrentDeviceTrusted(getDeviceDefaultLabel('Máy Quản Trị'));
      refreshTrustedDevices();
    }
  }, [isSecurityUnlocked]);

  const handleToggleDevice2Fa = () => {
    const next = !device2FaEnabled;
    setDevice2FaEnabled(next);
    refreshTrustedDevices();
    if (next) {
      showToast(
        'Đã BẬT xác thực OTP 2FA cho thiết bị lạ và tự động lưu tin cậy 90 ngày cho thiết bị này!',
        'success'
      );
    } else {
      showToast(
        'Đã TẮT yêu cầu OTP 2FA thiết bị mới (đăng nhập trực tiếp bằng Tài khoản + Mật khẩu + PIN).',
        'info'
      );
    }
  };

  const handleTrustCurrentDeviceAs = (duration: TrustedDeviceDuration) => {
    const label =
      currentDeviceNameInput.trim() ||
      currentTrustedDevice?.deviceName ||
      getDeviceDefaultLabel('Máy Quản Trị');
    trustCurrentDevice(duration, label);
    setCurrentDeviceNameInput('');
    refreshTrustedDevices();
    showToast(
      `Đã lưu tin cậy 2FA cho "${label}" (${duration === 'permanent' ? 'Vĩnh viễn' : `${duration} ngày`}, đồng bộ V&V Hoa & Quán Ăn Vặt)!`,
      'success'
    );
  };

  const handleChangeDeviceDuration = (fingerprint: string, duration: TrustedDeviceDuration) => {
    updateTrustedDeviceDuration(fingerprint, duration);
    refreshTrustedDevices();
    showToast(
      `Đã đổi thời hạn tin cậy 2FA thành ${duration === 'permanent' ? 'Vĩnh viễn' : `${duration} ngày`} (đồng bộ cả 2 web)!`,
      'success'
    );
  };

  const handleRemoveSingleDevice = (fingerprint: string) => {
    removeTrustedDevice(fingerprint);
    refreshTrustedDevices();
    showToast('Đã gỡ quyền tin cậy 2FA của thiết bị này.', 'info');
  };

  const handleRevokeTrustedDevices = () => {
    clearAllTrustedDevices();
    refreshTrustedDevices();
    showToast('Đã thu hồi mọi thiết bị tin cậy! Mọi phiên đăng nhập sau sẽ bắt buộc xác thực OTP 2FA.', 'success');
  };

  const handleBankSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selected = VIETNAMESE_BANKS.find((b) => b.id === e.target.value);
    if (selected) {
      setBankId(selected.id);
      setBankName(selected.shortName);
    }
  };

  const handleQrFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        showToast('Ảnh không được vượt quá 10MB!', 'error');
        return;
      }
      try {
        const compressed = await compressImage(file, {
          maxWidth: 1000,
          maxHeight: 1000,
          quality: 0.85,
          maxSizeBytes: 150 * 1024
        });
        setBankQrImageUrl(compressed);
        setUseAutoVietQr(false);
        showToast('Đã tải và tối ưu ảnh mã QR thành công!', 'success');
      } catch {
        const reader = new FileReader();
        reader.onload = (evt) => {
          const result = evt.target?.result as string;
          setBankQrImageUrl(result);
          setUseAutoVietQr(false);
          showToast('Đã tải ảnh mã QR lên thành công!', 'success');
        };
        reader.readAsDataURL(file);
      }
    }
  };

  const handleSaveBankConfig = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bankAccount.trim()) {
      showToast('Vui lòng nhập số tài khoản ngân hàng!', 'error');
      return;
    }
    if (!bankHolder.trim()) {
      showToast('Vui lòng nhập tên chủ tài khoản!', 'error');
      return;
    }
    // Open 2FA Verification Modal for Level 2 Protection!
    setIsBank2FaModalOpen(true);
  };

  const handleRequestBankOtp = () => {
    if (bankOtpCooldown > 0) return;
    const success = requestBankChangeOtp();
    if (success) {
      setBankOtpCooldown(60);
    }
  };

  const handleConfirmBank2FaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bankPinInput.trim()) {
      showToast('Vui lòng nhập mã PIN bảo mật quản trị!', 'error');
      return;
    }
    if (!bankOtpInput.trim()) {
      showToast('Vui lòng nhập mã OTP 6 số xác thực!', 'error');
      return;
    }
    const newConfig: Partial<ShopSettings> = {
      bankId,
      bankName,
      bankAccount: bankAccount.trim(),
      bankHolder: bankHolder.trim().toUpperCase(),
      bankQrImageUrl: bankQrImageUrl.trim(),
      useAutoVietQr
    };
    const success = verifyBankChangeAndSave(bankPinInput.trim(), bankOtpInput.trim(), newConfig);
    if (success) {
      setIsBank2FaModalOpen(false);
      setBankPinInput('');
      setBankOtpInput('');
    }
  };

  const demoMemo = 'VVF 849201 0906721442';
  const safePreviewAccount = isSecurityUnlocked ? (bankAccount.trim() || '1029384756') : '0000000000';
  const safePreviewHolder = isSecurityUnlocked ? (bankHolder.trim() || 'V&V FLORIELLE') : 'LOCKED';
  const autoVietQrPreviewUrl = isSecurityUnlocked
    ? `https://img.vietqr.io/image/${bankId}-${safePreviewAccount}-compact2.png?amount=${testAmount}&addInfo=${encodeURIComponent(
        demoMemo
      )}&accountName=${encodeURIComponent(safePreviewHolder)}`
    : '';
  const currentQrPreview = !isSecurityUnlocked ? '' : (!useAutoVietQr && bankQrImageUrl ? bankQrImageUrl : autoVietQrPreviewUrl);

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header căn giữa */}
      <div className="relative flex items-center justify-between min-h-[44px] pb-3 border-b border-slate-200/80">
        <button
          type="button"
          onClick={onBackToDashboard}
          className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-emerald-50 text-slate-600 hover:text-emerald-700 flex items-center justify-center border border-slate-200/80 transition-all cursor-pointer shrink-0 shadow-2xs"
          title="Trở về Bàn làm việc"
          aria-label="Trở về Bàn làm việc"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div className="text-center mx-auto px-2">
          <small className="block text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-emerald-800">
            Hệ Thống &amp; An Toàn
          </small>
          <h2 className="font-extrabold text-sm sm:text-lg text-slate-900 tracking-tight">
            {title}
          </h2>
        </div>
        <div className="w-auto sm:w-28 shrink-0 flex items-center justify-end">
          {isSecurityUnlocked && (
            <button
              type="button"
              onClick={lockSecurity}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs shadow-sm transition-all cursor-pointer"
              title="Khóa lại khu vực an ninh ngay lập tức"
            >
              <img src="/icons/clay/icon-lock-3d.webp" alt="" className="w-3.5 h-3.5 object-contain" />
              <span className="hidden sm:inline">Khóa Lại</span>
            </button>
          )}
        </div>
      </div>

      {/* POPUP NỔI XÁC THỰC MÃ BẢO MẬT CẤP 2 (MODAL POPUP OVERLAY) */}
      {!isSecurityUnlocked && typeof document !== 'undefined' && createPortal(
        <div className="glass-overlay z-[100000]" onClick={onBackToDashboard}>
          <div
            className="glass-modal-content max-w-sm sm:max-w-md w-full mx-4 rounded-[28px] sm:rounded-[32px] border border-white/80 bg-white/95 shadow-2xl p-6 sm:p-8 text-center animate-in fade-in zoom-in-95 duration-200 relative select-none"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onBackToDashboard}
              className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
              title="Đóng popup và quay lại Dashboard"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Shield Icon */}
            <div className="w-14 h-14 flex items-center justify-center mx-auto mb-3">
              <img src="/icons/clay/icon-lock-3d.webp" alt="An ninh" className="w-12 h-12 object-contain drop-shadow-sm" />
            </div>

            {/* Header Tag & Title */}
            <div className="space-y-1.5 mb-5">
              <h3 className="text-lg font-black text-slate-900 tracking-tight pr-4">
                Xác Thực Mã Bảo Mật Cấp 2
              </h3>
              <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed">
                Vui lòng nhập Mã Bảo Mật Cấp 2 trên bàn phím để truy cập cấu hình Mật khẩu, Tài khoản VietQR &amp; Gmail OTP.
              </p>
            </div>

            {/* Clean Keyboard Input Form - NO ON-SCREEN NUMPAD */}
            <form onSubmit={handleUnlockSecurity} className="space-y-4">
              <div className="space-y-1.5 text-left">
                <div className="relative">
                  <img src="/icons/2d-clean/icon-key-2d.webp" alt="" className="w-4 h-4 object-contain absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    ref={pinInputRef}
                    type={showPinInput ? 'text' : 'password'}
                    value={securityPinInput}
                    onChange={(e) => {
                      setSecurityPinInput(e.target.value);
                      if (pinErrorMsg) setPinErrorMsg('');
                    }}
                    placeholder="Nhập mã bảo mật cấp 2..."
                    className="w-full !pl-10 !pr-14 py-3 rounded-2xl bg-slate-50 border border-slate-300 text-center font-mono font-black tracking-widest text-slate-900 text-base focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 shadow-xs transition-all"
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={() => setShowPinInput(!showPinInput)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-500 hover:text-emerald-700 cursor-pointer p-1 rounded"
                    title={showPinInput ? 'Ẩn mã PIN' : 'Hiện mã PIN'}
                  >
                    {showPinInput ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>

                {pinErrorMsg && (
                  <p className="text-xs text-rose-600 font-bold text-center animate-in fade-in">
                    {pinErrorMsg}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={onBackToDashboard}
                  className="w-1/2 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors cursor-pointer"
                >
                  Hủy Bỏ
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-black text-xs shadow-md hover:shadow-lg transition-all cursor-pointer"
                >
                  Mở Khóa
                </button>
              </div>
            </form>
          </div>
        </div>,
        document.body
      )}

      {/* SUBPAGE CONTENT (Blurred/Protected when locked, Full interactive when unlocked) */}
      <div className={`space-y-6 transition-all duration-300 ${!isSecurityUnlocked ? 'filter blur-md pointer-events-none select-none opacity-40' : ''}`}>

      {/* CARD 1: CẤU HÌNH TÀI KHOẢN NGÂN HÀNG & MÃ VIETQR */}
      <form onSubmit={handleSaveBankConfig} className="glass-panel p-5 sm:p-6 space-y-5 rounded-[28px] border-2 border-emerald-400/50 shadow-lg">
        <div className="border-b border-slate-200 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold mb-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
              <span>Tài Khoản Thụ Hưởng</span>
            </div>
            <h3 className="font-bold text-base text-slate-900 flex items-center gap-2">
              <Building2 className="w-4 h-4 text-emerald-700" />
              <span>Tài Khoản Ngân Hàng &amp; Mã QR Thanh Toán</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Cấu hình thông tin tài khoản thụ hưởng và mã QR chuyển khoản khi khách đặt hoa.
            </p>
          </div>
          <div className="shrink-0 flex items-center gap-2">
            <span className="text-[11px] font-bold text-slate-500">Mã ngân hàng:</span>
            <span className="px-2.5 py-1 rounded-xl bg-slate-900 text-white font-mono text-xs font-bold">{bankId}</span>
          </div>
        </div>

        {/* 3 Columns for Bank Credentials */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 text-xs">
          <div>
            <label className="text-[11px] font-bold text-slate-700 block mb-1">
              Ngân hàng thụ hưởng <span className="text-rose-500">*</span>
            </label>
            <select
              value={bankId}
              onChange={handleBankSelect}
              className="glass-input w-full text-xs py-2 rounded-xl bg-white font-medium cursor-pointer"
            >
              {VIETNAMESE_BANKS.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.shortName} ({b.id}) - {b.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-700 block mb-1">
              Số tài khoản ngân hàng <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              disabled={!isSecurityUnlocked}
              value={isSecurityUnlocked ? bankAccount : '••••••••••'}
              onChange={(e) => setBankAccount(e.target.value)}
              placeholder="Ví dụ: 1029384756"
              className="glass-input w-full text-xs py-2 font-mono font-bold rounded-xl text-slate-900 bg-white"
            />
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-700 block mb-1">
              Tên chủ tài khoản (In hoa không dấu) <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              disabled={!isSecurityUnlocked}
              value={isSecurityUnlocked ? bankHolder : '••••••••••••'}
              onChange={(e) => setBankHolder(e.target.value.toUpperCase())}
              placeholder="Ví dụ: V&V FLORIELLE"
              className="glass-input w-full text-xs py-2 uppercase font-bold rounded-xl text-slate-900 bg-white"
            />
          </div>
        </div>

        {/* QR Mode Selection: Auto VietQR vs Custom Upload */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <img src="/icons/clay/icon-qr-3d.webp" alt="" className="w-3.5 h-3.5 object-contain" />
                <span>Phương Thức Hiển Thị Mã QR Cho Người Mua Quét Cọc</span>
              </span>
              <p className="text-[11px] text-slate-500">
                Lựa chọn cơ chế sinh mã QR khi khách bấm đặt hoa tại giỏ hàng
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setUseAutoVietQr(true)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  useAutoVietQr
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <span>⚡ Mã VietQR Tự Động (Khuyên dùng)</span>
              </button>
              <button
                type="button"
                onClick={() => setUseAutoVietQr(false)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  !useAutoVietQr
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <span>🖼️ Ảnh Mã QR Tải Lên</span>
              </button>
            </div>
          </div>

          {/* Mode Details & Upload */}
          {!useAutoVietQr ? (
            <div className="pt-2 border-t border-slate-200/80 space-y-3 animate-in fade-in duration-150">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <input
                  type="file"
                  ref={fileInputRef}
                  accept="image/*"
                  onChange={handleQrFileUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                >
                  <img src="/icons/clay/icon-upload-image-3d.webp" alt="" className="w-3.5 h-3.5 object-contain" />
                  <span>Chọn Ảnh Mã QR Từ Máy Tính / Điện Thoại</span>
                </button>
                <div className="text-[11px] text-slate-500 flex-1">
                  Hoặc dán URL ảnh mã QR:
                  <input
                    type="url"
                    value={bankQrImageUrl}
                    onChange={(e) => setBankQrImageUrl(e.target.value)}
                    placeholder="https://example.com/qr-bank.png"
                    className="glass-input w-full text-xs py-1.5 px-3 rounded-xl mt-1 font-mono"
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="pt-2 border-t border-slate-200/80 text-[11px] text-emerald-800 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>
                Cơ chế tự động: Khi khách đặt hàng, hệ thống tự động sinh mã VietQR Napas 247 chính xác tuyệt đối với <strong>đúng STK, đúng số tiền cọc 50%</strong> và <strong>nội dung mã đơn hàng</strong>. Khách quét là chuyển ngay không lo sai sót.
              </span>
            </div>
          )}
        </div>

        {/* Live Preview Box & Simulator */}
        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col md:flex-row items-center gap-5">
          <div className="shrink-0 text-center space-y-2">
            <span className="text-[10px] font-extrabold text-slate-500 uppercase tracking-wider block">
              BẢN XEM TRƯỚC MÃ QR TRÊN WEBSITE
            </span>
            <div className="w-48 h-48 sm:w-52 sm:h-52 bg-slate-50 rounded-2xl border-2 border-dashed border-emerald-400 p-2 flex items-center justify-center relative overflow-hidden">
              {currentQrPreview ? (
                <img
                  src={currentQrPreview}
                  alt="QR Code Preview"
                  className="w-full h-full object-contain rounded-xl"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
              ) : (
                <div className="text-center p-3 text-slate-400 text-xs">
                  <ImageIcon className="w-8 h-8 mx-auto mb-1 opacity-50" />
                  <span>Chưa có ảnh mã QR</span>
                </div>
              )}
            </div>
            <span className="text-[10px] text-slate-400 block font-mono">
              {useAutoVietQr ? 'VietQR Live API (Napas 247)' : 'Ảnh tĩnh tùy chỉnh'}
            </span>
          </div>

          <div className="flex-1 space-y-3 w-full text-xs">
            <div className="space-y-1">
              <div className="text-xs font-bold text-slate-900">Mô phỏng thông tin hiển thị tại Giỏ hàng:</div>
              <p className="text-[11px] text-slate-500">Khách hàng sẽ nhìn thấy các thông tin sau kèm nút 1 chạm sao chép:</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-[10px] text-slate-400 block">Ngân hàng:</span>
                <strong className="text-slate-800">{bankName} ({bankId})</strong>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-[10px] text-slate-400 block">Số tài khoản:</span>
                <strong className="text-slate-800 font-mono">{bankAccount || 'Chưa nhập'}</strong>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-[10px] text-slate-400 block">Chủ tài khoản:</span>
                <strong className="text-slate-800">{bankHolder || 'Chưa nhập'}</strong>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-[10px] text-slate-400 block">Cú pháp mẫu:</span>
                <strong className="text-emerald-700 font-mono">{demoMemo}</strong>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <span className="text-[11px] text-slate-500">Thử nghiệm số tiền cọc:</span>
              <input
                type="number"
                step="10000"
                value={testAmount}
                onChange={(e) => setTestAmount(Number(e.target.value) || 0)}
                className="glass-input w-32 text-xs py-1 px-2 font-mono font-bold rounded-lg"
              />
              <span className="text-[11px] font-bold text-emerald-700">₫</span>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-[11px] text-rose-700 font-medium flex items-center gap-1.5">
            <ShieldAlert className="w-4 h-4 shrink-0 text-rose-600" />
            <span>Khu vực tử huyệt dòng tiền: Mọi thay đổi STK thụ hưởng bắt buộc xác thực cấp 2 (Mã PIN + OTP qua Gmail).</span>
          </p>
          <button
            type="submit"
            className="btn-primary text-xs py-2.5 px-6 rounded-xl cursor-pointer flex items-center justify-center gap-2 shadow-md hover:shadow-lg font-bold shrink-0 bg-emerald-700 hover:bg-emerald-800"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Xác Thực Cấp 2 &amp; Lưu STK VietQR</span>
          </button>
        </div>
      </form>

      {/* 2FA MODAL XÁC THỰC THAY ĐỔI TÀI KHOẢN NGÂN HÀNG VIETQR (Dùng createPortal vào document.body) */}
      {isBank2FaModalOpen && typeof document !== 'undefined' && createPortal(
        <div
          className="fixed inset-0 z-[100050] flex items-center justify-center p-3 sm:p-5 bg-slate-950/70 backdrop-blur-sm select-none animate-in fade-in duration-200"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsBank2FaModalOpen(false);
          }}
        >
          <div
            className="relative bg-white rounded-[32px] max-w-md w-full p-5 sm:p-6 shadow-2xl border border-emerald-100 space-y-4 max-h-[92dvh] sm:max-h-[88vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsBank2FaModalOpen(false)}
              className="absolute right-4 top-4 p-1.5 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
              title="Đóng"
            >
              ✕
            </button>

            <div className="text-center space-y-1.5 pb-2 border-b border-slate-100">
              <div className="w-12 h-12 mx-auto flex items-center justify-center">
                <img src="/icons/clay/icon-shield-3d.webp" alt="Bảo mật" className="w-10 h-10 object-contain drop-shadow-xs" />
              </div>
              <h3 className="font-extrabold text-base text-slate-900 tracking-tight">
                Bảo Mật Cấp 2 - Xác Thực Thay Đổi STK
              </h3>
              <p className="text-xs text-slate-500">
                Xác minh bảo mật nghiêm ngặt trước khi cập nhật số tài khoản nhận tiền
              </p>
            </div>

            <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-amber-900 text-xs space-y-1">
              <p className="font-bold flex items-center gap-1.5">
                <img src="/icons/clay/icon-lock-3d.webp" alt="" className="w-4 h-4 object-contain" />
                <span>Bảo Vệ Tử Huyệt Dòng Tiền V&amp;V Florielle</span>
              </p>
              <p className="text-[11px] text-amber-800 leading-relaxed">
                Để bảo vệ an toàn tuyệt đối cho số tài khoản thụ hưởng nhận cọc của tiệm, thao tác này bắt buộc xác thực qua <strong>Mã PIN Quản Trị</strong> và <strong>Mã OTP gửi về Gmail an ninh</strong> (traivuho@gmail.com).
              </p>
            </div>

            <form onSubmit={handleConfirmBank2FaSubmit} className="space-y-4 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  1. Mã PIN Quản Trị (6 số) *
                </label>
                <input
                  type="password"
                  required
                  maxLength={8}
                  placeholder="••••••"
                  value={bankPinInput}
                  onChange={(e) => setBankPinInput(e.target.value)}
                  className="glass-input w-full text-center font-mono tracking-widest text-sm py-2.5 rounded-xl"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="font-bold text-slate-700">
                    2. Mã Xác Thực OTP 2FA (6 số) *
                  </label>
                  <button
                    type="button"
                    onClick={handleRequestBankOtp}
                    disabled={bankOtpCooldown > 0}
                    className={`text-[11px] font-bold px-2 py-0.5 rounded-lg transition-all ${
                      bankOtpCooldown > 0
                        ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                        : 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200 cursor-pointer'
                    }`}
                  >
                    {bankOtpCooldown > 0 ? `Gửi lại sau (${bankOtpCooldown}s)` : 'Gửi mã OTP qua Gmail'}
                  </button>
                </div>
                <input
                  type="text"
                  required
                  maxLength={6}
                  placeholder="••••••"
                  value={bankOtpInput}
                  onChange={(e) => setBankOtpInput(e.target.value)}
                  className="glass-input w-full text-center font-mono tracking-widest text-sm py-2.5 rounded-xl"
                />
                <span className="text-[10px] text-slate-500 block mt-1">
                  Mã OTP có hiệu lực trong 5 phút. Vui lòng kiểm tra hộp thư đến của traivuho@gmail.com.
                </span>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsBank2FaModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 font-semibold cursor-pointer"
                >
                  Hủy bỏ
                </button>
                <button
                  type="submit"
                  className="btn-primary py-2 px-5 rounded-xl text-xs font-bold bg-emerald-700 hover:bg-emerald-800 flex items-center gap-1.5 shadow-md cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Xác Nhận &amp; Cập Nhật STK</span>
                </button>
              </div>
            </form>
          </div>
        </div>,
        document.body
      )}

      {/* CARD 2 & 3: ĐỔI MẬT KHẨU & MÃ PIN (GỌN 2 TAB CON THÔNG MINH) */}
      <div className="glass-panel p-5 sm:p-6 space-y-4 rounded-[28px]">
        <div className="border-b border-slate-200 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="font-bold text-base text-slate-900 flex items-center gap-2">
              <img src="/icons/2d-clean/icon-key-2d.webp" alt="" className="w-4 h-4 object-contain" />
              <span>Đổi Mật Khẩu Đăng Nhập &amp; Mã PIN Cấp 2</span>
            </h3>
            <p className="text-xs text-slate-500">Chuyển đổi giữa 2 tab để cập nhật thông tin bảo mật quản trị</p>
          </div>
          <div className="flex items-center gap-1.5 p-1 bg-slate-100/90 rounded-2xl border border-slate-200/80">
            <button
              type="button"
              onClick={() => setActiveCredTab('PASSWORD')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeCredTab === 'PASSWORD'
                  ? 'bg-white text-purple-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              🔑 Đổi Mật Khẩu
            </button>
            <button
              type="button"
              onClick={() => setActiveCredTab('PIN')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeCredTab === 'PIN'
                  ? 'bg-white text-purple-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              🔢 Đổi Mã PIN
            </button>
          </div>
        </div>

        {activeCredTab === 'PASSWORD' ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (newPasswordInput !== confirmPasswordInput) {
                showToast('Mật khẩu xác nhận không khớp!', 'error');
                return;
              }
              const success = changeAdminCredentials(currentPassForPass, undefined, newPasswordInput);
              if (success) {
                setCurrentPassForPass('');
                setNewPasswordInput('');
                setConfirmPasswordInput('');
              }
            }}
            className="space-y-4 pt-1"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div>
                <label className="text-[11px] text-slate-500 block mb-1">Mật khẩu hiện tại</label>
                <input
                  type="password"
                  required
                  value={currentPassForPass}
                  onChange={(e) => setCurrentPassForPass(e.target.value)}
                  className="glass-input w-full text-xs py-2 rounded-xl"
                />
              </div>
              <div>
                <label className="text-[11px] text-slate-500 block mb-1">Mật khẩu mới</label>
                <input
                  type="password"
                  required
                  value={newPasswordInput}
                  onChange={(e) => setNewPasswordInput(e.target.value)}
                  className="glass-input w-full text-xs py-2 rounded-xl"
                />
              </div>
              <div>
                <label className="text-[11px] text-slate-500 block mb-1">Xác nhận mật khẩu mới</label>
                <input
                  type="password"
                  required
                  value={confirmPasswordInput}
                  onChange={(e) => setConfirmPasswordInput(e.target.value)}
                  className="glass-input w-full text-xs py-2 rounded-xl"
                />
              </div>
            </div>
            <div>
              <button type="submit" className="btn-primary text-xs py-2 px-5 rounded-xl cursor-pointer">
                Cập Nhật Mật Khẩu
              </button>
            </div>
          </form>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (newPinInput.length !== 8 && newPinInput.length !== 6) {
                showToast('Mã PIN gồm 6 hoặc 8 chữ số!', 'error');
                return;
              }
              if (newPinInput !== confirmPinInput) {
                showToast('Mã PIN xác nhận không khớp!', 'error');
                return;
              }
              const success = changeAdminCredentials(currentPassForPin, currentPinForPin, undefined, newPinInput);
              if (success) {
                setCurrentPassForPin('');
                setCurrentPinForPin('');
                setNewPinInput('');
                setConfirmPinInput('');
              }
            }}
            className="space-y-4 pt-1"
          >
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
              <div>
                <label className="text-[11px] text-slate-500 block mb-1">Mật khẩu quản trị</label>
                <input
                  type="password"
                  required
                  value={currentPassForPin}
                  onChange={(e) => setCurrentPassForPin(e.target.value)}
                  className="glass-input w-full text-xs py-2 rounded-xl"
                />
              </div>
              <div>
                <label className="text-[11px] text-slate-500 block mb-1">Mã PIN hiện tại</label>
                <input
                  type="password"
                  required
                  value={currentPinForPin}
                  onChange={(e) => setCurrentPinForPin(e.target.value)}
                  className="glass-input w-full text-xs py-2 font-mono rounded-xl"
                />
              </div>
              <div>
                <label className="text-[11px] text-slate-500 block mb-1">Mã PIN mới</label>
                <input
                  type="password"
                  required
                  value={newPinInput}
                  onChange={(e) => setNewPinInput(e.target.value)}
                  className="glass-input w-full text-xs py-2 font-mono rounded-xl"
                />
              </div>
              <div>
                <label className="text-[11px] text-slate-500 block mb-1">Xác nhận PIN mới</label>
                <input
                  type="password"
                  required
                  value={confirmPinInput}
                  onChange={(e) => setConfirmPinInput(e.target.value)}
                  className="glass-input w-full text-xs py-2 font-mono rounded-xl"
                />
              </div>
            </div>
            <div>
              <button type="submit" className="btn-primary text-xs py-2 px-5 rounded-xl cursor-pointer">
                Cập Nhật Mã PIN
              </button>
            </div>
          </form>
        )}
      </div>

      {/* CARD 4: CẤU HÌNH GMAIL APP PASSWORD & WEBHOOK PHÁT THƯ TỰ ĐỘNG */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          localStorage.setItem('vvf_sender_email', editSenderEmail.trim());
          localStorage.setItem('vvf_gmail_app_pw', editAppPassword.trim());
          saveGmailConfig(editAdminEmail.trim(), editAppPassword.trim());
          if (updateSettings) {
            updateSettings({ googleDriveWebhookUrl: editWebhookUrl.trim() });
          }
          showToast('Đã lưu cấu hình email và Webhook của tiệm!', 'success');
        }}
        className="glass-panel p-5 sm:p-6 space-y-4 rounded-[28px]"
      >
        <div className="border-b border-slate-200 pb-3">
          <h3 className="font-bold text-base text-slate-900 flex items-center gap-2">
            <Mail className="w-4 h-4 text-purple-700" />
            <span>Hệ Thống Gửi Email Tự Động (Tổng Đài Tiệm vvflorielle@gmail.com)</span>
          </h3>
          <p className="text-xs text-slate-500">
            Dùng tài khoản Gmail của tiệm để phát mã OTP xác thực và thông báo đơn hàng cho khách &amp; chủ quán
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 text-xs">
          <div>
            <label className="text-[11px] text-slate-500 block mb-1 font-bold">1. Hộp thư phát tự động (Của tiệm)</label>
            <input
              type={isSecurityUnlocked ? 'email' : 'text'}
              disabled={!isSecurityUnlocked}
              value={isSecurityUnlocked ? editSenderEmail : maskEmail(editSenderEmail)}
              onChange={(e) => setEditSenderEmail(e.target.value)}
              className="glass-input w-full text-xs py-2 rounded-xl bg-purple-50/50 font-medium"
              placeholder="vvflorielle@gmail.com"
            />
          </div>
          <div>
            <label className="text-[11px] text-slate-500 block mb-1 font-bold">2. Mật khẩu ứng dụng 16 ký tự</label>
            <input
              type="password"
              disabled={!isSecurityUnlocked}
              value={isSecurityUnlocked ? editAppPassword : (editAppPassword ? '••••••••••••••••' : '')}
              onChange={(e) => setEditAppPassword(e.target.value)}
              className="glass-input w-full text-xs py-2 font-mono rounded-xl"
              placeholder="xxxx xxxx xxxx xxxx"
            />
          </div>
          <div>
            <label className="text-[11px] text-slate-500 block mb-1 font-bold">3. Hộp thư nhận OTP Quản trị (Chủ tiệm)</label>
            <input
              type={isSecurityUnlocked ? 'email' : 'text'}
              disabled={!isSecurityUnlocked}
              value={isSecurityUnlocked ? editAdminEmail : maskEmail(editAdminEmail)}
              onChange={(e) => setEditAdminEmail(e.target.value)}
              className="glass-input w-full text-xs py-2 rounded-xl bg-emerald-50/50 font-bold text-emerald-900"
              placeholder="traivuho@gmail.com"
            />
          </div>
          <div className="sm:col-span-3">
            <label className="text-[11px] text-slate-600 block mb-1 font-bold">
              4. Đường link Webhook Google Apps Script (Bắt đầu bằng https://script.google.com/.../exec)
            </label>
            <input
              type="text"
              disabled={!isSecurityUnlocked}
              value={isSecurityUnlocked ? editWebhookUrl : (editWebhookUrl ? 'https://script.google.com/macros/s/••••••••••••••••/exec' : '')}
              onChange={(e) => setEditWebhookUrl(e.target.value)}
              className="glass-input w-full text-xs py-2.5 font-mono rounded-xl bg-purple-50/30"
              placeholder="https://script.google.com/macros/s/AKfycb.../exec"
            />
            <span className="text-[10px] text-slate-400 mt-1 block">
              Dán toàn bộ đường link nhận được ở Bước 4 (dài dạng https://.../exec, không cắt ngắn). Webhook này dùng để gửi thư thật từ vvflorielle@gmail.com và sao lưu bill lên Google Drive.
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <button type="submit" className="btn-primary text-xs py-2 px-5 rounded-xl cursor-pointer">
            Lưu Cấu Hình Email &amp; Webhook
          </button>
          <button
            type="button"
            onClick={() => {
              if (editWebhookUrl.trim() && updateSettings && editWebhookUrl.trim() !== settings?.googleDriveWebhookUrl) {
                updateSettings({ googleDriveWebhookUrl: editWebhookUrl.trim() });
              }
              requestPinResetOtp(editAdminEmail);
            }}
            className="btn-secondary text-xs py-2 px-4 rounded-xl cursor-pointer flex items-center gap-1.5"
          >
            <Mail className="w-3.5 h-3.5 text-purple-700" />
            <span>Gửi Thử Nghiệm OTP Tới Chủ Quán</span>
          </button>
        </div>
      </form>

      {/* CARD 4.5: CẤU HÌNH KHÓA GOOGLE GEMINI AI (DUYỆT CỌC TỰ ĐỘNG & TRỢ LÝ FLORI) */}
      <form
        onSubmit={handleSaveGeminiKey}
        className="glass-panel p-5 sm:p-6 space-y-4 rounded-[28px] border-2 border-purple-200/80 shadow-md bg-gradient-to-br from-white via-purple-50/20 to-white"
      >
        <div className="border-b border-slate-200/80 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="font-bold text-base text-slate-900 flex items-center gap-2">
              <img src="/icons/clay/icon-bot-ai-3d.webp" alt="AI" className="w-6 h-6 object-contain shrink-0" />
              <span>Khóa Bảo Mật Google Gemini AI (Duyệt Cọc Tự Động &amp; Trợ Lý Flori)</span>
            </h3>
            <p className="text-xs text-slate-500">
              Chỉ khi mở khóa bảo mật cấp 2 mới có quyền cấu hình, đổi hoặc xóa khóa API
            </p>
          </div>
          <div className="flex items-center gap-1.5 self-start sm:self-auto">
            <span
              className={`text-[10.5px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 ${
                geminiApiKeyInput.trim()
                  ? 'bg-purple-100 text-purple-800 border border-purple-200'
                  : 'bg-slate-100 text-slate-600 border border-slate-200'
              }`}
            >
              <img src="/icons/clay/icon-sparkles-3d.webp" alt="" className="w-3.5 h-3.5 object-contain" />
              <span>{geminiApiKeyInput.trim() ? 'Đã Cấu Hình Khóa' : 'Chưa Có Khóa'}</span>
            </span>
          </div>
        </div>

        <div className="space-y-3">
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-[11px] font-semibold text-slate-600 flex items-center gap-1">
                <Cpu className="w-3.5 h-3.5 text-purple-600" />
                <span>Mã API Key Google Gemini (Bắt đầu bằng AIzaSy...)</span>
              </label>
              <a
                href="https://aistudio.google.com/app/apikey"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] font-bold text-purple-700 hover:text-purple-900 flex items-center gap-0.5 hover:underline"
              >
                <span>Lấy khóa miễn phí (Google AI Studio)</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <div className="relative">
              <input
                type={isSecurityUnlocked && showApiKey ? 'text' : 'password'}
                disabled={!isSecurityUnlocked}
                value={isSecurityUnlocked ? geminiApiKeyInput : (geminiApiKeyInput ? '••••••••••••••••••••••••' : '')}
                onChange={(e) => {
                  setGeminiApiKeyInput(e.target.value);
                  setTestKeyResult(null);
                }}
                className="glass-input w-full text-xs py-2.5 pl-3 pr-10 font-mono rounded-xl border border-purple-200 focus:border-purple-500"
                placeholder="Dán mã API Key tại đây (ví dụ: AIzaSy...)"
              />
              <button
                type="button"
                onClick={() => setShowApiKey(!showApiKey)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
                title={showApiKey ? 'Ẩn mã' : 'Hiện mã'}
              >
                {showApiKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            <span className="text-[10px] text-slate-400 mt-1 block">
              Khóa này được dùng chung cho cả 2 tính năng: <strong>AI đọc biên lai tự duyệt cọc</strong> và <strong>Trợ lý ảo Flori tư vấn hoa thông minh</strong> (Hạn mức miễn phí: 1.500 lượt/ngày).
            </span>
          </div>

          {/* Test Result Message */}
          {testKeyResult && (
            <div
              className={`p-3 rounded-xl border text-xs flex items-center gap-2 animate-in fade-in duration-200 ${
                testKeyResult.success
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-rose-50 border-rose-200 text-rose-900'
              }`}
            >
              {testKeyResult.success ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              ) : (
                <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
              )}
              <span className="font-medium">{testKeyResult.message}</span>
            </div>
          )}

          {/* Công Tắc Bật Nhanh Tự Động Duyệt Cọc Bằng Gemini AI */}
          <div className="p-3.5 rounded-2xl bg-purple-100/60 border border-purple-200 flex items-center justify-between gap-3">
            <div className="space-y-0.5">
              <label htmlFor="quickAutoApproveToggle" className="text-xs font-bold text-purple-950 flex items-center gap-1.5 cursor-pointer">
                <img src="/icons/clay/icon-bot-ai-3d.webp" alt="" className="w-4 h-4 object-contain" />
                <span>Bật AI Tự Động Quét Bill &amp; Duyệt Cọc VietQR</span>
              </label>
              <p className="text-[11px] text-purple-800/80">
                Khi khách hàng tải ảnh biên lai VietQR, Gemini AI sẽ tự động đọc ảnh và chuyển đơn sang &quot;Đang cắm hoa&quot;
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer shrink-0">
              <input
                type="checkbox"
                id="quickAutoApproveToggle"
                checked={settings?.enableAutoApproveDeposit ?? false}
                onChange={(e) => {
                  updateSettings?.({ enableAutoApproveDeposit: e.target.checked });
                  showToast(e.target.checked ? '🤖 Đã BẬT AI tự động duyệt cọc VietQR!' : 'Đã TẮT tự động duyệt cọc AI', 'info');
                }}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
            </label>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <button
            type="submit"
            className="btn-primary text-xs py-2 px-5 rounded-xl cursor-pointer bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white shadow-sm flex items-center gap-1.5"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Lưu Khóa AI</span>
          </button>
          <button
            type="button"
            onClick={handleTestGeminiKey}
            disabled={isTestingKey}
            className="btn-secondary text-xs py-2 px-4 rounded-xl cursor-pointer border border-purple-200 hover:bg-purple-50 text-purple-800 flex items-center gap-1.5"
          >
            {isTestingKey ? (
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <img src="/icons/clay/icon-sparkles-3d.webp" alt="" className="w-3.5 h-3.5 object-contain" />
            )}
            <span>{isTestingKey ? 'Đang kiểm tra kết nối...' : 'Kiểm Tra Kết Nối AI'}</span>
          </button>
          {geminiApiKeyInput && (
            <button
              type="button"
              onClick={() => {
                setGeminiApiKeyInput('');
                updateSettings?.({ geminiApiKey: '' });
                setTestKeyResult(null);
                showToast('Đã xóa Khóa Google Gemini AI', 'info');
              }}
              className="text-xs text-rose-600 hover:text-rose-800 hover:underline py-2 px-3 ml-auto cursor-pointer font-medium"
            >
              Xóa Khóa
            </button>
          )}
        </div>
      </form>

      {/* CARD 5: QUẢN LÝ THIẾT BỊ TIN CẬY 2FA (DÙNG CHUNG HOA & ĂN VẶT) */}
      <div className="glass-panel p-5 sm:p-6 space-y-4 rounded-[28px] border border-sky-200 bg-sky-50/30">
        <div className="border-b border-sky-200/80 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-bold text-base text-slate-900 flex items-center gap-2 flex-wrap">
              <Laptop className="w-4 h-4 text-sky-700" />
              <span>Quản Lý Thiết Bị Tin Cậy 2FA ({trustedDevices.length})</span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                Đồng bộ Hoa ↔ Ăn Vặt
              </span>
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              Xác thực OTP 1 lần bên Hoa hoặc Quán Ăn Vặt sẽ tự tin cậy sang bên còn lại (mặc định <strong>90 ngày</strong>). Có thể nâng cấp lên <strong>180 ngày</strong> hoặc <strong>Vĩnh viễn</strong> cho thiết bị riêng.
            </p>
          </div>
          {trustedDevices.length > 0 && (
            <button
              type="button"
              onClick={handleRevokeTrustedDevices}
              className="btn-secondary py-1.5 px-3 text-xs rounded-xl flex items-center gap-1.5 cursor-pointer text-rose-700 bg-rose-50 border border-rose-200 hover:bg-rose-100 transition-colors shadow-2xs font-bold shrink-0"
            >
              <img src="/icons/2d-clean/icon-trash-2d.webp" alt="" className="w-3.5 h-3.5 object-contain" />
              <span>Thu Hồi Tất Cả</span>
            </button>
          )}
        </div>

        {/* Công tắc Bật / Tắt Xác thực OTP 2FA Thiết bị mới */}
        <div
          className={`rounded-2xl p-4 border flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors ${
            device2FaEnabled
              ? 'bg-emerald-50/75 border-emerald-200'
              : 'bg-amber-50/70 border-amber-200'
          }`}
        >
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <ShieldCheck
                className={`w-4 h-4 ${device2FaEnabled ? 'text-emerald-700' : 'text-amber-700'}`}
              />
              <span className="font-bold text-xs sm:text-sm text-slate-900">
                Yêu Cầu OTP 2FA Khi Đăng Nhập Từ Thiết Bị Mới / Lạ
              </span>
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                  device2FaEnabled
                    ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                    : 'bg-amber-100 text-amber-800 border-amber-300'
                }`}
              >
                {device2FaEnabled ? 'ĐANG BẬT (Bảo vệ 2 lớp)' : 'ĐANG TẮT (Mặc định)'}
              </span>
            </div>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              {device2FaEnabled
                ? 'Thiết bị lạ bắt buộc nhập OTP qua Gmail. Thiết bị hiện tại đang mở Bảo mật cấp 2 đã tự động được tin cậy (không hỏi lại).'
                : 'Đang tạm tắt yêu cầu OTP khi đăng nhập thiết bị mới để vào Quản trị nhanh hơn. Khi bật lại, máy hiện tại tự động được tính là thiết bị tin cậy.'}
            </p>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={device2FaEnabled}
            onClick={handleToggleDevice2Fa}
            className={`inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-all cursor-pointer shrink-0 shadow-2xs ${
              device2FaEnabled
                ? 'bg-emerald-600 text-white border-emerald-700 hover:bg-emerald-700'
                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
            }`}
          >
            <span
              className={`w-10 h-5 p-0.5 rounded-full inline-flex items-center transition-colors shrink-0 overflow-hidden ${
                device2FaEnabled ? 'bg-emerald-800/55 justify-end' : 'bg-slate-300 justify-start'
              }`}
            >
              <span className="w-4 h-4 rounded-full bg-white shadow-xs block" />
            </span>
            <span>{device2FaEnabled ? 'Đang Bật 2FA' : 'Đang Tắt 2FA'}</span>
          </button>
        </div>

        {/* Thiết lập nhanh cho thiết bị hiện tại */}
        <div className="bg-white/90 border border-sky-200 rounded-2xl p-4 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-bold text-slate-800">Thiết bị hiện tại đang dùng:</span>
              <code className="text-[11px] px-2 py-0.5 rounded-lg bg-slate-100 text-slate-700 border border-slate-200">
                ID: {currentFingerprint.slice(0, 10).toUpperCase()}
              </code>
              {currentTrustedDevice ? (
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  {currentTrustedDevice.isPermanent
                    ? 'Đang tin cậy Vĩnh viễn'
                    : `Còn ${Math.max(1, Math.ceil((currentTrustedDevice.expiresAt - Date.now()) / (24 * 60 * 60 * 1000)))} ngày`}
                </span>
              ) : (
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-200">
                  Chưa lưu tin cậy
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-2.5 lg:items-center">
            <input
              type="text"
              value={currentDeviceNameInput}
              onChange={(e) => setCurrentDeviceNameInput(e.target.value)}
              placeholder={currentTrustedDevice?.deviceName || 'Đặt tên máy (VD: Laptop Quán, iPhone Chủ Shop...)'}
              className="glass-input flex-1 text-xs py-2 rounded-xl"
            />
            <div className="flex items-center gap-1.5 flex-wrap shrink-0">
              {([90, 180, 'permanent'] as TrustedDeviceDuration[]).map((dur) => {
                const isActive =
                  currentTrustedDevice &&
                  (dur === 'permanent'
                    ? Boolean(currentTrustedDevice.isPermanent)
                    : !currentTrustedDevice.isPermanent && currentTrustedDevice.durationDays === dur);
                return (
                  <button
                    key={String(dur)}
                    type="button"
                    onClick={() => handleTrustCurrentDeviceAs(dur)}
                    className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center gap-1 ${
                      isActive
                        ? dur === 'permanent'
                          ? 'bg-emerald-600 text-white border-emerald-700 shadow-xs'
                          : 'bg-sky-600 text-white border-sky-700 shadow-xs'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-sky-50 hover:border-sky-300'
                    }`}
                  >
                    {dur === 'permanent' && <InfinityIcon className="w-3.5 h-3.5" />}
                    <span>{dur === 'permanent' ? 'Vĩnh viễn' : `${dur} ngày`}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Danh sách các thiết bị đã tin cậy */}
        {trustedDevices.length === 0 ? (
          <div className="bg-white/70 border border-dashed border-slate-300 rounded-2xl p-4 text-center text-xs text-slate-500">
            Chưa có thiết bị nào được lưu tin cậy 2FA. Hãy bấm <strong>90 ngày</strong>, <strong>180 ngày</strong> hoặc <strong>Vĩnh viễn</strong> ở trên để lưu thiết bị này.
          </div>
        ) : (
          <div className="space-y-2">
            {trustedDevices.map((device) => {
              const remainDays = device.isPermanent
                ? null
                : Math.max(1, Math.ceil((device.expiresAt - Date.now()) / (24 * 60 * 60 * 1000)));
              return (
                <div
                  key={device.fingerprint}
                  className="bg-white/90 border border-slate-200 rounded-2xl p-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-xs text-slate-900">
                        {device.deviceName || 'Thiết bị Quản Trị'}
                      </span>
                      {device.isCurrent && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-100 text-purple-800 border border-purple-200">
                          Thiết bị này
                        </span>
                      )}
                      {device.isPermanent ? (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200 flex items-center gap-1">
                          <InfinityIcon className="w-3 h-3" />
                          <span>Vĩnh viễn</span>
                        </span>
                      ) : (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-100 text-sky-800 border border-sky-200">
                          Còn {remainDays} ngày ({device.durationDays || 90} ngày)
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-slate-500 flex items-center gap-2 flex-wrap">
                      <span>ID: {device.fingerprint.slice(0, 10).toUpperCase()}</span>
                      <span>•</span>
                      <span>Xác thực lúc: {new Date(device.trustedAt).toLocaleString('vi-VN')}</span>
                      {device.trustedFromStore && (
                        <>
                          <span>•</span>
                          <span>Từ: {device.trustedFromStore}</span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 flex-wrap shrink-0">
                    {([90, 180, 'permanent'] as TrustedDeviceDuration[]).map((dur) => {
                      const active =
                        dur === 'permanent'
                          ? Boolean(device.isPermanent)
                          : !device.isPermanent && (device.durationDays || 90) === dur;
                      return (
                        <button
                          key={String(dur)}
                          type="button"
                          onClick={() => handleChangeDeviceDuration(device.fingerprint, dur)}
                          className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
                            active
                              ? dur === 'permanent'
                                ? 'bg-emerald-600 text-white border-emerald-700'
                                : 'bg-sky-600 text-white border-sky-700'
                              : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {dur === 'permanent' ? 'Vĩnh viễn' : `${dur} ngày`}
                        </button>
                      );
                    })}
                    <button
                      type="button"
                      onClick={() => handleRemoveSingleDevice(device.fingerprint)}
                      title="Gỡ thiết bị này khỏi danh sách tin cậy 2FA"
                      className="p-1.5 rounded-lg border border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100 transition-colors cursor-pointer"
                    >
                      <img src="/icons/2d-clean/icon-trash-2d.webp" alt="" className="w-3.5 h-3.5 object-contain" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* CARD 6: NHẬT KÝ AN NINH & KIỂM TOÁN HỆ THỐNG (SECURITY AUDIT TRAIL) */}
      <div className="glass-panel p-5 sm:p-6 space-y-4 rounded-[28px] border border-slate-200">
        <div className="border-b border-slate-200 pb-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-bold text-base text-slate-900 flex items-center gap-2">
              <History className="w-4 h-4 text-emerald-700" />
              <span>Nhật Ký An Ninh &amp; Kiểm Toán Hệ Thống (Security Audit Trail)</span>
            </h3>
            <p className="text-xs text-slate-500">
              Ghi nhận tự động mọi biến động bảo mật, đăng nhập và thay đổi cấu hình trọng yếu
            </p>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={handleExportAuditLogsCsv}
              disabled={filteredAuditLogs.length === 0}
              className={`btn-secondary py-1.5 px-3 text-xs rounded-xl flex items-center gap-1.5 cursor-pointer text-emerald-800 bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 transition-colors shadow-2xs ${
                filteredAuditLogs.length === 0 ? 'opacity-50 cursor-not-allowed' : ''
              }`}
              title="Xuất file nhật ký an ninh ra CSV"
            >
              <img src="/icons/2d-clean/icon-download-2d.webp" alt="" className="w-3.5 h-3.5 object-contain" />
              <span className="font-bold">Xuất CSV ({filteredAuditLogs.length})</span>
            </button>

            <button
              type="button"
              onClick={handleRevokeTrustedDevices}
              className="btn-secondary py-1.5 px-3 text-xs rounded-xl flex items-center gap-1.5 cursor-pointer text-rose-700 bg-rose-50 border border-rose-200 hover:bg-rose-100 transition-colors shadow-2xs font-bold"
              title="Xóa bộ nhớ thiết bị tin cậy trên trình duyệt, buộc xác thực OTP 2FA cho phiên tiếp theo"
            >
              <Laptop className="w-3.5 h-3.5 text-rose-600" />
              <span>Thu Hồi Thiết Bị 2FA</span>
            </button>
          </div>
        </div>

        {/* Severity Filter & Search Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 pb-2 border-b border-slate-100 text-xs">
          <div className="flex items-center gap-1.5 flex-wrap">
            {(['ALL', 'CRITICAL', 'WARNING', 'INFO'] as const).map((sev) => (
              <button
                key={sev}
                type="button"
                onClick={() => setAuditSeverityFilter(sev)}
                className={`px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer text-[11px] ${
                  auditSeverityFilter === sev
                    ? sev === 'CRITICAL'
                      ? 'bg-rose-600 text-white shadow-2xs'
                      : sev === 'WARNING'
                      ? 'bg-amber-600 text-white shadow-2xs'
                      : sev === 'INFO'
                      ? 'bg-emerald-600 text-white shadow-2xs'
                      : 'bg-purple-700 text-white shadow-2xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {sev === 'ALL' && `Tất cả (${securityAuditLogs.length})`}
                {sev === 'CRITICAL' && '🔴 Báo động (CRITICAL)'}
                {sev === 'WARNING' && '🟡 Cảnh báo (WARNING)'}
                {sev === 'INFO' && '🟢 Thông tin (INFO)'}
              </button>
            ))}
          </div>

          <div className="w-full sm:w-64">
            <input
              type="text"
              placeholder="Tìm theo tác nhân, sự kiện..."
              value={auditSearch}
              onChange={(e) => setAuditSearch(e.target.value)}
              className="glass-input w-full text-xs py-1.5 px-3 rounded-xl"
            />
          </div>
        </div>

        <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
          {!isSecurityUnlocked ? (
            [1, 2, 3].map((idx) => (
              <div
                key={`locked-log-${idx}`}
                className="p-3 rounded-xl bg-slate-50/90 border border-slate-200/80 text-xs flex items-center justify-between gap-2"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full border bg-slate-100 text-slate-500 border-slate-200">
                      LOCKED
                    </span>
                    <span className="font-mono text-[11px] text-slate-400">[ENCRYPTED_AUDIT_LOG]</span>
                  </div>
                  <p className="text-[11px] text-slate-400">••••••••••••••••••••••••••••••••••••</p>
                </div>
                <span className="text-[10px] text-slate-400 font-mono">••/••/••••</span>
              </div>
            ))
          ) : filteredAuditLogs.length === 0 ? (
            <div className="text-center py-6 text-xs text-slate-400">
              Không tìm thấy bản ghi an ninh nào phù hợp với bộ lọc.
            </div>
          ) : (
            filteredAuditLogs.map((log) => {
              const badgeColor =
                log.severity === 'CRITICAL'
                  ? 'bg-rose-100 text-rose-800 border-rose-200'
                  : log.severity === 'WARNING'
                  ? 'bg-amber-100 text-amber-800 border-amber-200'
                  : 'bg-emerald-100 text-emerald-800 border-emerald-200';

              return (
                <div
                  key={log.id}
                  className="p-3 rounded-xl bg-slate-50/90 border border-slate-200/80 text-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 hover:bg-slate-100/70 transition-colors"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${badgeColor}`}>
                        {log.severity}
                      </span>
                      <span className="font-semibold text-slate-800 font-mono text-[11px]">
                        [{log.eventType}]
                      </span>
                      <span className="text-[11px] text-slate-500 font-medium">
                        Tác nhân: <strong className="text-slate-700">{log.actor}</strong>
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 leading-snug">{log.description}</p>
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono shrink-0 whitespace-nowrap self-end sm:self-center">
                    {log.timestamp}
                  </span>
                </div>
              );
            })
          )}
        </div>
      </div>
      </div>
    </div>
  );
};
