import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  Lock,
  KeyRound,
  Mail,
  ShieldCheck,
  Save,
  Truck,
  DollarSign,
  Gift,
  Sparkles,
  CheckCircle2,
  Phone,
  Eye,
  Camera,
  Layers,
  Check,
  Copy,
  Upload,
  Image as ImageIcon,
  Link as LinkIcon,
  Percent,
  Trash2,
  Pencil,
  Tag,
  AlertCircle,
  RotateCcw,
  Flower2,
  Plus,
  AlertTriangle,
  UserPlus,
  UserCheck,
  User,
  Award,
  HelpCircle,
  Edit3,
  Cloud,
  ExternalLink,
  HardDrive,
  RefreshCw,
  Bot
} from 'lucide-react';
import { ShopSettings, PromotionItem, Order, CustomerUser, FlowerProduct, CategoryId, ContactChannel, FlowerCategory, CustomerTier, FlowerFulfillmentType } from '../../types';
import { AVAILABLE_MASCOTS } from '../../data/mockData';
import { useBodyScrollLock } from '../../utils/scrollLock';
import { compressImage } from '../../utils/imageCompressor';
import { useStore } from '../../context/StoreContext';

// 0. UNIVERSAL IN-APP ACTION CONFIRM MODAL (NO BROWSER DIALOGS!)
export interface ActionConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  type?: 'danger' | 'warning' | 'info';
}

export const ActionConfirmModal: React.FC<ActionConfirmModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title = 'Xác Nhận Hành Động',
  message,
  confirmText = 'Xác Nhận',
  cancelText = 'Hủy Bỏ',
  type = 'danger'
}) => {
  useBodyScrollLock(isOpen);
  if (!isOpen) return null;
  if (typeof document === 'undefined') return null;

  return createPortal(
    <div className="glass-overlay z-[100000]" onClick={onClose}>
      <div
        className="glass-modal-content max-w-sm rounded-[28px] sm:rounded-[32px] border border-white/80 bg-white/95 shadow-2xl p-6 text-center animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-14 h-14 mx-auto flex items-center justify-center mb-3">
          {type === 'danger' ? (
            <img src="/icons/clay/icon-trash-3d.webp" alt="Xóa" className="w-12 h-12 object-contain drop-shadow-sm" />
          ) : type === 'warning' ? (
            <img src="/icons/clay/icon-alert-3d.webp" alt="Cảnh báo" className="w-12 h-12 object-contain drop-shadow-sm" />
          ) : (
            <img src="/icons/clay/icon-check-3d.webp" alt="Xác nhận" className="w-12 h-12 object-contain drop-shadow-sm" />
          )}
        </div>

        <h3 className="font-bold text-base sm:text-lg text-slate-900 mb-2">{title}</h3>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6 px-1">{message}</p>

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 px-4 rounded-xl border border-slate-200 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors cursor-pointer"
          >
            {cancelText}
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className={`w-full py-2.5 px-4 rounded-xl text-white font-bold text-xs shadow-md transition-all cursor-pointer ${
              type === 'danger'
                ? 'bg-rose-600 hover:bg-rose-700 shadow-rose-600/30'
                : 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/30'
            }`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

// 1. ADMIN & OWNER SECURITY MODAL
export interface SecurityModalProps {
  isOpen: boolean;
  onClose: () => void;
  roleTitle?: string;
  onSaveCredentials: (oldPass: string, oldPin: string, newPass: string, newPin: string) => boolean;
  adminEmail?: string;
  onSaveEmailConfig?: (email: string, appPass: string) => void;
}

export const SecurityModal: React.FC<SecurityModalProps> = ({
  isOpen,
  onClose,
  roleTitle = 'Quản Trị Viên',
  onSaveCredentials,
  adminEmail = 'traivuho@gmail.com',
  onSaveEmailConfig
}) => {
  const [oldPassword, setOldPassword] = useState('');
  const [oldPin, setOldPin] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [newPin, setNewPin] = useState('');
  const [email, setEmail] = useState(adminEmail);
  const [appPassword, setAppPassword] = useState('');

  useBodyScrollLock(isOpen);
  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = onSaveCredentials(oldPassword, oldPin, newPassword, newPin);
    if (ok) {
      if (onSaveEmailConfig && email) {
        onSaveEmailConfig(email, appPassword);
      }
      onClose();
    }
  };

  return createPortal(
    <div
      className="glass-overlay z-[100000]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="glass-panel w-full max-w-lg md:max-w-2xl bg-white/95 backdrop-blur-2xl rounded-[28px] sm:rounded-[36px] shadow-2xl border border-white/90 overflow-hidden flex flex-col max-h-[92dvh] sm:max-h-[88vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative p-5 pb-3 border-b border-slate-100 flex flex-col items-center text-center shrink-0 bg-white/80">
          <button
            onClick={onClose}
            className="absolute right-4 top-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors cursor-pointer"
            title="Đóng modal"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="w-11 h-11 rounded-2xl bg-amber-50 flex items-center justify-center shadow-xs mb-2 border border-white">
            <img src="/icons/clay/icon-lock-3d.webp" alt="Bảo mật" className="w-7 h-7 object-contain" />
          </div>
          <h3 className="font-extrabold text-base sm:text-lg text-slate-800 tracking-tight">
            Bảo Mật &amp; Đổi Mật Khẩu ({roleTitle})
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">Quản lý mật khẩu đăng nhập, PIN cấp 2 và Gmail</p>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 text-xs no-scrollbar flex flex-col justify-between">
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Mật khẩu hiện tại *</label>
                <input
                  type="password"
                  required
                  placeholder="Nhập mật khẩu cũ..."
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                  className="glass-input w-full py-2 px-3 rounded-xl"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Mã PIN cũ (nếu có)</label>
                <input
                  type="password"
                  placeholder="Nhập PIN cũ..."
                  value={oldPin}
                  onChange={(e) => setOldPin(e.target.value)}
                  className="glass-input w-full py-2 px-3 rounded-xl"
                />
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
              <h4 className="font-bold text-slate-700 flex items-center gap-1.5">
                <img src="/icons/2d-clean/icon-key-2d.webp" alt="" className="w-3.5 h-3.5 object-contain" />
                <span>Thiết lập thông tin bảo mật mới</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Mật khẩu mới</label>
                  <input
                    type="password"
                    placeholder="Để trống nếu không đổi"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="glass-input w-full py-2 px-3 rounded-xl"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Mã PIN mới (6 - 8 số)</label>
                  <input
                    type="password"
                    maxLength={8}
                    placeholder="Để trống nếu không đổi"
                    value={newPin}
                    onChange={(e) => setNewPin(e.target.value)}
                    className="glass-input w-full py-2 px-3 rounded-xl font-mono text-center tracking-widest"
                  />
                </div>
              </div>
            </div>

            {onSaveEmailConfig && (
              <div className="p-3 rounded-2xl bg-sky-50 border border-sky-100 space-y-2">
                <h4 className="font-bold text-sky-800 flex items-center gap-1.5">
                  <img src="/icons/2d-clean/icon-mail-2d.webp" alt="" className="w-3.5 h-3.5 object-contain" />
                  <span>Gmail nhận mã OTP khôi phục</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">Hòm thư Gmail</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="traivuho@gmail.com"
                      className="glass-input w-full py-2 px-3 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">Mật khẩu ứng dụng (16 ký tự)</label>
                    <input
                      type="password"
                      placeholder="xxxx xxxx xxxx xxxx"
                      value={appPassword}
                      onChange={(e) => setAppPassword(e.target.value)}
                      className="glass-input w-full py-2 px-3 rounded-xl"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="flex justify-end gap-2 pt-4 border-t border-slate-100 shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 font-semibold cursor-pointer"
            >
              Hủy bỏ
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-bold shadow-md flex items-center gap-1.5 cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Lưu Thiết Lập</span>
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
};

// 2. SHIPPING & FREESHIP CONFIG MODAL
export interface ShippingConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: ShopSettings;
  onSave: (newSettings: ShopSettings) => void;
}

export const ShippingConfigModal: React.FC<ShippingConfigModalProps> = ({
  isOpen,
  onClose,
  settings,
  onSave
}) => {
  const [formData, setFormData] = useState<ShopSettings>(settings);

  useBodyScrollLock(isOpen);
  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  return createPortal(
    <div
      className="glass-overlay z-[100000]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="glass-panel w-full max-w-xl md:max-w-4xl lg:max-w-5xl bg-white/95 backdrop-blur-2xl rounded-[28px] sm:rounded-[36px] shadow-2xl border border-white/90 overflow-hidden flex flex-col max-h-[92dvh] sm:max-h-[88vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative p-5 pb-3 border-b border-slate-100 flex flex-col items-center text-center shrink-0 bg-white/80">
          <button
            onClick={onClose}
            className="absolute right-4 top-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors cursor-pointer"
            title="Đóng modal"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="w-11 h-11 rounded-2xl bg-sky-50 flex items-center justify-center shadow-xs mb-2 border border-white">
            <img src="/icons/clay/icon-delivery-moto-3d.webp" alt="Vận chuyển" className="w-7 h-7 object-contain" />
          </div>
          <h3 className="font-extrabold text-base sm:text-lg text-slate-800 tracking-tight">
            Cấu Hình Bảng Cước Vận Chuyển 4 Bậc &amp; Bán Kính
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">Thiết lập cước hỏa tốc từ 15 phút nội thành, 60 phút ngoại thành</p>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-4 sm:p-6 text-xs no-scrollbar flex flex-col justify-between">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {/* Left Column: Freeship & Radius Settings */}
            <div className="space-y-4">
              <div className="p-3.5 sm:p-4 rounded-2xl bg-emerald-50/70 border border-emerald-100 space-y-3">
                <h4 className="font-bold text-emerald-900 flex items-center gap-1.5 text-xs sm:text-sm">
                  <img src="/icons/clay/icon-sparkles-3d.webp" alt="" className="w-4 h-4 object-contain" />
                  <span>Chính sách Freeship &amp; Bán kính giao</span>
                </h4>
                <div className="space-y-3">
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">Đơn hoa tối thiểu để Freeship (VNĐ)</label>
                    <input
                      type="number"
                      step={50000}
                      value={formData.freeShipThreshold}
                      onChange={(e) => setFormData({ ...formData, freeShipThreshold: Number(e.target.value) })}
                      className="glass-input w-full py-2 px-3 rounded-xl font-bold font-mono text-emerald-800"
                    />
                    <span className="text-[10.5px] text-slate-500 mt-1 block">Khách đặt trên mức này sẽ được miễn cước vận chuyển tiêu chuẩn.</span>
                  </div>
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">Bán kính giao tối đa của tiệm (km)</label>
                    <input
                      type="number"
                      value={formData.maxDeliveryRadiusKm || 25}
                      onChange={(e) => setFormData({ ...formData, maxDeliveryRadiusKm: Number(e.target.value) })}
                      className="glass-input w-full py-2 px-3 rounded-xl font-bold font-mono"
                    />
                    <span className="text-[10.5px] text-slate-500 mt-1 block">Giới hạn giao hoa hỏa tốc tính từ 105 Doãn Kế Thiện, Cầu Giấy.</span>
                  </div>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                <span className="font-bold text-slate-700 block mb-1">Cam kết thời gian giao hoa</span>
                <input
                  type="text"
                  value={formData.deliveryTimeEstimate || 'Từ 15 phút nội thành, 60 phút ngoại thành'}
                  onChange={(e) => setFormData({ ...formData, deliveryTimeEstimate: e.target.value })}
                  className="glass-input w-full py-2 px-3 rounded-xl"
                />
              </div>
            </div>

            {/* Right Column: Rate Tiers */}
            <div className="space-y-4">
              <div className="p-3.5 sm:p-4 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-3">
                <h4 className="font-bold text-slate-800 text-xs sm:text-sm">Biểu Phí Giao Hàng Chuẩn</h4>
                <div className="space-y-3">
                  <div>
                    <span className="font-bold text-slate-700 block mb-1">Cước cơ bản (Dưới 2-3km)</span>
                    <input
                      type="number"
                      step={5000}
                      value={formData.standardShipFee}
                      onChange={(e) => setFormData({ ...formData, standardShipFee: Number(e.target.value) })}
                      className="glass-input w-full py-2 px-3 rounded-xl font-bold font-mono text-slate-800"
                    />
                    <span className="text-[10.5px] text-slate-500 mt-1 block">Áp dụng cho các đơn bán kính gần quanh showroom Cầu Giấy.</span>
                  </div>
                  <div>
                    <span className="font-bold text-slate-700 block mb-1">Cước phụ trội theo km (từ km thứ 3 trở đi)</span>
                    <input
                      type="number"
                      step={1000}
                      value={formData.shippingFeePerKm}
                      onChange={(e) => setFormData({ ...formData, shippingFeePerKm: Number(e.target.value) })}
                      className="glass-input w-full py-2 px-3 rounded-xl font-bold font-mono text-slate-800"
                    />
                    <span className="text-[10.5px] text-slate-500 mt-1 block">Cộng thêm mỗi km ngoài bán kính chuẩn Google Maps.</span>
                  </div>
                  <div>
                    <span className="font-bold text-slate-700 block mb-1">Bán kính áp dụng Freeship (km)</span>
                    <input
                      type="number"
                      value={formData.freeShipRadiusKm || 3}
                      onChange={(e) => setFormData({ ...formData, freeShipRadiusKm: Number(e.target.value) })}
                      className="glass-input w-full py-2 px-3 rounded-xl font-bold font-mono"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-4 border-t border-slate-100 shrink-0 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 font-semibold cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold shadow-md flex items-center gap-1.5 cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Lưu Cấu Hình Cước</span>
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
};

// 3. QUICK VOUCHER MODAL (FOR HOLIDAYS)
export interface QuickVoucherModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateVoucher: (promo: PromotionItem) => void;
}

export const QuickVoucherModal: React.FC<QuickVoucherModalProps> = ({
  isOpen,
  onClose,
  onCreateVoucher
}) => {
  const [code, setCode] = useState('');
  const [discount, setDiscount] = useState(30000);
  const [minOrder, setMinOrder] = useState(400000);
  const [badge, setBadge] = useState('DỊP LỄ');

  useBodyScrollLock(isOpen);
  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;

    const newPromo: PromotionItem = {
      id: `promo-${Date.now()}`,
      code: code.trim().toUpperCase(),
      title: `Ưu Đãi Đặc Biệt: ${code.toUpperCase()}`,
      description: `Giảm ${new Intl.NumberFormat('vi-VN').format(discount)}đ cho đơn từ ${new Intl.NumberFormat('vi-VN').format(minOrder)}đ`,
      discountAmount: Number(discount),
      minOrder: Number(minOrder),
      badge,
      validUntil: '2026-12-31',
      discountType: 'FIXED',
      isActive: true
    };
    onCreateVoucher(newPromo);
    onClose();
  };

  const handleQuickPreset = (presetCode: string, disc: number, min: number, b: string) => {
    setCode(presetCode);
    setDiscount(disc);
    setMinOrder(min);
    setBadge(b);
  };

  return createPortal(
    <div
      className="glass-overlay z-[100000]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="glass-panel w-full max-w-md md:max-w-2xl lg:max-w-3xl bg-white/95 backdrop-blur-2xl rounded-[28px] sm:rounded-[36px] shadow-2xl border border-white/90 overflow-hidden flex flex-col max-h-[92dvh] sm:max-h-[88vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative p-5 pb-3 border-b border-slate-100 flex flex-col items-center text-center shrink-0 bg-white/80">
          <button
            onClick={onClose}
            className="absolute right-4 top-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors cursor-pointer"
            title="Đóng modal"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="w-11 h-11 rounded-2xl bg-rose-50 flex items-center justify-center shadow-xs mb-2 border border-white">
            <img src="/icons/clay/icon-gift-3d.webp" alt="Voucher" className="w-7 h-7 object-contain" />
          </div>
          <h3 className="font-extrabold text-base sm:text-lg text-slate-800 tracking-tight">Tạo Nhanh Voucher Dịp Lễ</h3>
          <p className="text-xs text-slate-500 mt-0.5">Tạo mã ưu đãi cho ngày lễ trong 30 giây</p>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-4 sm:p-6 text-xs no-scrollbar flex flex-col justify-between">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Left: Quick Presets */}
            <div className="p-3.5 rounded-2xl bg-amber-50/60 border border-amber-200/70 space-y-2.5">
              <span className="text-[11px] font-bold text-amber-950 block">Gợi ý tạo nhanh cho dịp lễ:</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-2">
                <button
                  type="button"
                  onClick={() => handleQuickPreset('FLORAL83', 50000, 500000, 'QUỐC TẾ PHỤ NỮ')}
                  className="px-3 py-2 rounded-xl bg-white hover:bg-pink-50 text-pink-700 border border-pink-200 text-xs font-bold text-left transition-colors cursor-pointer flex items-center justify-between shadow-2xs"
                >
                  <span>🌸 8/3 Giảm 50K</span>
                  <span className="text-[10px] text-slate-400">Đơn &gt; 500k</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickPreset('LOVE2010', 40000, 450000, '20/10 PHỤ NỮ VN')}
                  className="px-3 py-2 rounded-xl bg-white hover:bg-rose-50 text-rose-700 border border-rose-200 text-xs font-bold text-left transition-colors cursor-pointer flex items-center justify-between shadow-2xs"
                >
                  <span>🌹 20/10 Giảm 40K</span>
                  <span className="text-[10px] text-slate-400">Đơn &gt; 450k</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickPreset('SWEET1402', 60000, 600000, 'VALENTINE')}
                  className="px-3 py-2 rounded-xl bg-white hover:bg-purple-50 text-purple-700 border border-purple-200 text-xs font-bold text-left transition-colors cursor-pointer flex items-center justify-between shadow-2xs"
                >
                  <span>💖 Valentine Giảm 60K</span>
                  <span className="text-[10px] text-slate-400">Đơn &gt; 600k</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickPreset('FREESHIP30K', 30000, 350000, 'FREESHIP')}
                  className="px-3 py-2 rounded-xl bg-white hover:bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold text-left transition-colors cursor-pointer flex items-center justify-between shadow-2xs"
                >
                  <span>🚚 Freeship 30K</span>
                  <span className="text-[10px] text-slate-400">Đơn &gt; 350k</span>
                </button>
              </div>
            </div>

            {/* Right: Form inputs */}
            <div className="space-y-3">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Mã Voucher *</label>
                <input
                  type="text"
                  required
                  placeholder="VD: VUONHOA50K"
                  value={code}
                  onChange={(e) => setCode(e.target.value.toUpperCase())}
                  className="glass-input w-full py-2 px-3 rounded-xl font-mono tracking-wider uppercase font-bold"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Mức giảm (VNĐ) *</label>
                <input
                  type="number"
                  step={5000}
                  required
                  value={discount}
                  onChange={(e) => setDiscount(Number(e.target.value))}
                  className="glass-input w-full py-2 px-3 rounded-xl font-bold font-mono text-emerald-700"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Đơn tối thiểu (VNĐ)</label>
                <input
                  type="number"
                  step={50000}
                  required
                  value={minOrder}
                  onChange={(e) => setMinOrder(Number(e.target.value))}
                  className="glass-input w-full py-2 px-3 rounded-xl font-bold font-mono"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-4 border-t border-slate-100 shrink-0 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 font-semibold cursor-pointer"
            >
              Đóng
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold shadow-md flex items-center gap-1.5 cursor-pointer"
            >
              <img src="/icons/clay/icon-gift-3d.webp" alt="" className="w-3.5 h-3.5 object-contain" />
              <span>Phát Hành Mã</span>
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
};

// 4. MASCOT SELECTOR MODAL (6 MASCOTS)
export interface MascotSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentMascotId?: string;
  onSelectMascot: (mascotId: string) => void;
}

export const MascotSelectorModal: React.FC<MascotSelectorModalProps> = ({
  isOpen,
  onClose,
  currentMascotId,
  onSelectMascot
}) => {
  if (!isOpen) return null;

  return createPortal(
    <div
      className="glass-overlay z-[100000]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="glass-panel w-full max-w-2xl md:max-w-4xl lg:max-w-5xl bg-white/95 backdrop-blur-2xl rounded-[28px] sm:rounded-[36px] shadow-2xl border border-white/90 overflow-hidden flex flex-col max-h-[92dvh] sm:max-h-[88vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative p-5 pb-3 border-b border-slate-100 flex flex-col items-center text-center shrink-0 bg-white/80">
          <button
            onClick={onClose}
            className="absolute right-4 top-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors cursor-pointer"
            title="Đóng modal"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="w-11 h-11 rounded-2xl bg-amber-50 flex items-center justify-center shadow-xs mb-2 border border-white">
            <img src="/icons/clay/icon-award-3d.webp" alt="Linh vật" className="w-7 h-7 object-contain" />
          </div>
          <h3 className="font-extrabold text-base sm:text-lg text-slate-800 tracking-tight">Chọn Linh Vật Tiệm Hoa (6 Mascot Mới)</h3>
          <p className="text-xs text-slate-500 mt-0.5">Admin có thể chọn và thay thế linh vật hiển thị trên giao diện</p>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-6 no-scrollbar">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 sm:gap-3.5">
            {AVAILABLE_MASCOTS.map((m) => {
              const isSelected = currentMascotId === m.url || currentMascotId === m.id;
              return (
                <div
                  key={m.id}
                  onClick={() => {
                    onSelectMascot(m.url);
                    onClose();
                  }}
                  className={`group relative p-2.5 sm:p-3 rounded-2xl border text-center transition-all cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-pink-50/90 border-pink-400 ring-2 ring-pink-200 shadow-md'
                      : 'bg-white/80 border-slate-200 hover:border-pink-300 hover:shadow-lg'
                  }`}
                >
                  <div className="relative w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-2 overflow-hidden rounded-xl bg-pink-50/50 flex items-center justify-center">
                    <img
                      src={m.url}
                      alt={m.name}
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        (e.target as HTMLElement).style.display = 'none';
                      }}
                    />
                    {isSelected && (
                      <span className="absolute top-1 right-1 w-5 h-5 rounded-full bg-pink-600 text-white flex items-center justify-center text-[10px] font-bold shadow-xs">
                        ✓
                      </span>
                    )}
                  </div>
                  <h4 className="font-bold text-xs text-slate-800 line-clamp-1">{m.name}</h4>
                  <button
                    type="button"
                    className={`mt-2 w-full py-1 rounded-xl text-[10.5px] font-bold transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-pink-600 text-white shadow-xs'
                        : 'bg-slate-100 group-hover:bg-pink-100 text-slate-600 group-hover:text-pink-700'
                    }`}
                  >
                    {isSelected ? 'Đang Sử Dụng' : 'Chọn'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        <div className="p-3 sm:p-4 border-t border-slate-100 flex justify-end shrink-0 bg-slate-50/90">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

// 5. QUICK BILL PREVIEW MODAL
export interface BillPreviewModalProps {
  order: Order | null;
  onClose: () => void;
  onApproveDeposit: (orderId: string) => void;
  onRejectDeposit?: (orderId: string, reason: string) => void;
  onSyncBillToDrive?: (orderId: string) => Promise<{ success: boolean; driveUrl?: string; error?: string }>;
  isDriveConfigured?: boolean;
}

export const BillPreviewModal: React.FC<BillPreviewModalProps> = ({
  order,
  onClose,
  onApproveDeposit,
  onRejectDeposit,
  onSyncBillToDrive,
  isDriveConfigured = false
}) => {
  useBodyScrollLock(Boolean(order));
  const { reanalyzeBillWithAi, settings, showToast } = useStore();
  const [rejectReason, setRejectReason] = useState('Số tiền chuyển chưa đủ 50% tiền cọc');
  const [isRejecting, setIsRejecting] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncFeedback, setSyncFeedback] = useState<string | null>(null);
  const [isScanningAi, setIsScanningAi] = useState(false);

  const handleReanalyzeWithAi = async () => {
    if (!order) return;
    if (!settings?.geminiApiKey) {
      showToast('Chưa cấu hình Khóa Google Gemini API. Vào Quản trị > Bảo mật cấp 2 để dán mã miễn phí.', 'info');
      return;
    }
    setIsScanningAi(true);
    try {
      const res = await reanalyzeBillWithAi(order.id);
      if (res.success && res.result) {
        if (res.result.decision === 'APPROVE') {
          showToast(`✓ Gemini AI: Biên lai hợp lệ (${new Intl.NumberFormat('vi-VN').format(res.result.transferredAmount || 0)}đ)!`, 'success');
        } else if (res.result.decision === 'NEEDS_REVIEW') {
          showToast(`⚠️ Gemini AI: ${res.result.summary}`, 'info');
        } else {
          showToast(`❌ Gemini AI: ${res.result.summary}`, 'error');
        }
      } else {
        showToast(res.error || 'Không thể phân tích biên lai với AI', 'error');
      }
    } catch (err: any) {
      showToast(`Lỗi phân tích: ${err?.message || 'Không thể kết nối AI'}`, 'error');
    } finally {
      setIsScanningAi(false);
    }
  };

  const handleSyncToDrive = async () => {
    if (!order || !onSyncBillToDrive) return;
    setIsSyncing(true);
    setSyncFeedback(null);
    try {
      const res = await onSyncBillToDrive(order.id);
      if (res.success) {
        setSyncFeedback('✓ Đã đồng bộ lên Google Drive thành công!');
      } else {
        setSyncFeedback(`⚠️ ${res.error || 'Lỗi đồng bộ'}`);
      }
    } catch (err: any) {
      setSyncFeedback(`⚠️ Lỗi: ${err?.message || 'Không thể đồng bộ'}`);
    } finally {
      setIsSyncing(false);
    }
  };

  if (!order) return null;

  return createPortal(
    <div
      className="glass-overlay z-[100000]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="glass-panel w-full max-w-lg md:max-w-3xl lg:max-w-4xl bg-white/95 backdrop-blur-2xl rounded-[28px] sm:rounded-[36px] shadow-2xl border border-white/90 overflow-hidden flex flex-col max-h-[92dvh] sm:max-h-[88vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative p-5 pb-3 border-b border-slate-100 flex flex-col items-center text-center shrink-0 bg-white/80">
          <button
            onClick={onClose}
            className="absolute right-4 top-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors cursor-pointer"
            title="Đóng modal"
          >
            <X className="w-4 h-4" />
          </button>
          <span className="text-[11px] font-bold text-amber-700 uppercase tracking-wider block mb-1">
            Biên Lai Đặt Cọc 50% VietQR
          </span>
          <h3 className="font-extrabold text-base sm:text-lg text-slate-800 tracking-tight">
            Đơn hàng #{order.id}
          </h3>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-6 text-xs no-scrollbar flex flex-col justify-between space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 items-start">
            {/* Left Column: Bill image & Custom Sample Image */}
            <div className="space-y-3">
              {order.isBillArchived ? (
                <div className="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-6 text-center space-y-3 shadow-inner">
                  <div className="w-12 h-12 mx-auto rounded-2xl bg-sky-50 flex items-center justify-center shadow-xs border border-white">
                    <img src="/icons/clay/icon-cloud-drive-3d.webp" alt="Google Drive" className="w-8 h-8 object-contain" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm">Biên Lai Đã Được Lưu Trữ Trên Google Drive</h4>
                    <p className="text-[11px] text-slate-500 mt-1 max-w-xs mx-auto">
                      Dữ liệu ảnh base64 tại máy đã được dọn dẹp an toàn để tối ưu bộ nhớ trình duyệt web (&lt; 2MB).
                    </p>
                    {order.billArchivedAt && (
                      <p className="text-[10px] text-slate-400 mt-1 font-mono">
                        Thời điểm lưu trữ: {new Date(order.billArchivedAt).toLocaleString('vi-VN')}
                      </p>
                    )}
                  </div>

                  {order.billDriveUrl ? (
                    <a
                      href={order.billDriveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-sm transition-colors cursor-pointer"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Mở Xem Biên Lai Trên Google Drive</span>
                    </a>
                  ) : (
                    <p className="text-[10px] text-slate-400 italic">
                      (Đã dọn dẹp dữ liệu ảnh nội bộ)
                    </p>
                  )}
                </div>
              ) : (
                <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 text-center min-h-[220px] max-h-80 flex items-center justify-center p-2 shadow-inner">
                  {order.paymentBillImage || order.billImageDataUrl ? (
                    <img
                      src={order.paymentBillImage || order.billImageDataUrl}
                      alt="Bill VietQR"
                      className="max-h-72 w-auto object-contain mx-auto rounded-xl shadow-xs"
                    />
                  ) : (
                    <div className="py-12 text-slate-400 space-y-1.5">
                      <img src="/icons/2d-clean/icon-camera-2d.webp" alt="" className="w-10 h-10 object-contain mx-auto" />
                      <p className="font-semibold text-xs">Khách hàng chưa tải ảnh biên lai lên</p>
                      <p className="text-[10px] text-slate-400">Có thể duyệt đơn trực tiếp nếu đã nhận được tiền nổi ở tài khoản</p>
                    </div>
                  )}
                </div>
              )}

              {/* AI Multimodal Vision Inspection Card */}
              {(order.paymentBillImage || order.billImageDataUrl) && (
                <div className="p-3.5 rounded-2xl border bg-gradient-to-br from-purple-50/70 via-white to-purple-50/40 border-purple-200/90 shadow-2xs space-y-2.5">
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-purple-100">
                    <div className="flex items-center gap-1.5">
                      <div className="w-6 h-6 rounded-lg bg-purple-600 text-white flex items-center justify-center shadow-xs">
                        <img src="/icons/clay/icon-bot-ai-3d.webp" alt="" className="w-3.5 h-3.5 object-contain" />
                      </div>
                      <div>
                        <h4 className="font-bold text-xs text-purple-950 flex items-center gap-1">
                          <span>Trợ Lý Google Gemini AI Thẩm Định</span>
                          <img src="/icons/clay/icon-sparkles-3d.webp" alt="" className="w-3.5 h-3.5 object-contain" />
                        </h4>
                        <span className="text-[10px] text-purple-700/80">
                          {order.aiBillAnalysis?.modelUsed ? `Mô hình: ${order.aiBillAnalysis.modelUsed}` : 'Gemini Multimodal Vision'}
                        </span>
                      </div>
                    </div>

                    {/* Re-analyze Action Button */}
                    <button
                      type="button"
                      onClick={handleReanalyzeWithAi}
                      disabled={isScanningAi || order.isAiAnalyzingBill}
                      className="px-2.5 py-1 rounded-xl bg-purple-100 hover:bg-purple-200 text-purple-800 text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-colors disabled:opacity-50"
                      title="Quét lại biên lai bằng AI"
                    >
                      <RefreshCw className={`w-3 h-3 ${isScanningAi || order.isAiAnalyzingBill ? 'animate-spin' : ''}`} />
                      <span>{isScanningAi || order.isAiAnalyzingBill ? 'Đang đọc...' : 'Quét Lại AI'}</span>
                    </button>
                  </div>

                  {/* Content */}
                  {isScanningAi || order.isAiAnalyzingBill ? (
                    <div className="py-3 text-center space-y-1.5 text-purple-800">
                      <RefreshCw className="w-5 h-5 animate-spin mx-auto text-purple-600" />
                      <p className="font-bold text-[11px]">Gemini Vision đang đọc ảnh biên lai...</p>
                      <p className="text-[10px] text-purple-600">Đang đối soát số tiền chuyển, ngân hàng và mã giao dịch</p>
                    </div>
                  ) : order.aiBillAnalysis ? (
                    <div className="space-y-2 text-xs">
                      {/* Status Badge */}
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-slate-500 text-[11px]">Kết luận AI:</span>
                        {order.aiBillAnalysis.decision === 'APPROVE' ? (
                          <span className="font-bold text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200 flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                            <span>Biên lai hợp lệ &amp; Khớp tiền cọc</span>
                          </span>
                        ) : order.aiBillAnalysis.decision === 'NEEDS_REVIEW' ? (
                          <span className="font-bold text-[11px] px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-200 flex items-center gap-1">
                            <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                            <span>Cần đối soát lại</span>
                          </span>
                        ) : (
                          <span className="font-bold text-[11px] px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-900 border border-rose-200 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5 text-rose-600" />
                            <span>Không phải biên lai hợp lệ</span>
                          </span>
                        )}
                      </div>

                      {/* Extracted Details Grid */}
                      <div className="grid grid-cols-2 gap-2 p-2 rounded-xl bg-white/80 border border-purple-100 text-[11px]">
                        <div>
                          <span className="text-slate-400 block text-[10px]">Tiền chuyển phát hiện:</span>
                          <strong className="text-slate-900 font-bold">
                            {order.aiBillAnalysis.transferredAmount
                              ? `${new Intl.NumberFormat('vi-VN').format(order.aiBillAnalysis.transferredAmount)}đ`
                              : 'Chưa rõ'}
                          </strong>
                        </div>
                        <div>
                          <span className="text-slate-400 block text-[10px]">Ngân hàng:</span>
                          <strong className="text-slate-900 font-bold truncate block">
                            {order.aiBillAnalysis.bankName || 'N/A'}
                          </strong>
                        </div>
                        <div>
                          <span className="text-slate-400 block text-[10px]">Mã GD ngân hàng:</span>
                          <strong className="text-slate-700 font-mono text-[10px] truncate block">
                            {order.aiBillAnalysis.transactionId || 'N/A'}
                          </strong>
                        </div>
                        <div>
                          <span className="text-slate-400 block text-[10px]">Độ tin cậy:</span>
                          <strong className="text-purple-700 font-bold">
                            {order.aiBillAnalysis.confidenceScore}%
                          </strong>
                        </div>
                      </div>

                      {/* AI Summary note */}
                      <p className="text-[11px] text-slate-600 bg-purple-50/50 p-2 rounded-xl border border-purple-100/60 leading-relaxed">
                        <strong className="font-semibold text-purple-900">Chi tiết: </strong>
                        {order.aiBillAnalysis.summary}
                      </p>
                    </div>
                  ) : (
                    <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-1">
                      <p className="text-[11px] text-slate-600">
                        Chưa có phân tích AI cho ảnh này. Bấm nút <strong>&quot;Quét Lại AI&quot;</strong> để thẩm định tức thì.
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Sync status / Drive action banner */}
              {!order.isBillArchived && (order.paymentBillImage || order.billImageDataUrl) && (
                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80 text-xs flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-2">
                    {order.billDriveUrl ? (
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-bold text-emerald-700 flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Đã sao lưu Google Drive</span>
                        </span>
                        <a
                          href={order.billDriveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[11px] font-semibold text-indigo-600 hover:text-indigo-800 underline flex items-center gap-0.5"
                        >
                          <ExternalLink className="w-3 h-3" />
                          <span>Mở link</span>
                        </a>
                      </div>
                    ) : (
                      <div className="flex-1 flex items-center justify-between gap-2">
                        <span className="text-[11px] text-slate-500">
                          {isDriveConfigured ? 'Ảnh đang lưu tạm tại trình duyệt.' : 'Chưa cấu hình Google Drive Webhook.'}
                        </span>
                        {isDriveConfigured && onSyncBillToDrive && (
                          <button
                            type="button"
                            onClick={handleSyncToDrive}
                            disabled={isSyncing}
                            className="py-1 px-2.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-colors disabled:opacity-50"
                          >
                            {isSyncing ? (
                              <>
                                <RefreshCw className="w-3 h-3 animate-spin" />
                                <span>Đang tải lên...</span>
                              </>
                            ) : (
                              <>
                                <Cloud className="w-3 h-3" />
                                <span>Lưu lên Drive</span>
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                  {syncFeedback && (
                    <span className="text-[10px] font-semibold text-indigo-800 block">{syncFeedback}</span>
                  )}
                </div>
              )}

              {order.customDesignSampleImage && (
                <div className="p-3 rounded-2xl bg-purple-50/80 border border-purple-200 text-left space-y-1.5">
                  <span className="font-bold text-purple-900 block text-[11px]">Ảnh mẫu hoa khách yêu cầu:</span>
                  <div className="rounded-xl overflow-hidden max-h-40 border border-purple-200 bg-white">
                    <img
                      src={order.customDesignSampleImage}
                      alt="Mẫu hoa khách yêu cầu"
                      className="w-full h-full object-contain mx-auto"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Order quick info */}
            <div className="space-y-3">
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2 text-slate-700">
                <div className="flex justify-between items-center pb-2 border-b border-slate-200/60">
                  <span className="text-slate-500">Khách đặt:</span>
                  <span className="font-bold text-slate-900">{order.senderName} ({order.senderPhone})</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b border-slate-200/60">
                  <span className="text-slate-500">Người nhận:</span>
                  <span className="font-semibold">{order.recipientName} ({order.recipientPhone})</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b border-slate-200/60">
                  <span className="text-slate-500">Cọc 50% cần duyệt:</span>
                  <span className="font-black text-emerald-700 text-sm">
                    {new Intl.NumberFormat('vi-VN').format(order.depositAmount || 0)}đ
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500">Trạng thái:</span>
                  <span className="font-bold px-2 py-0.5 rounded-md text-[11px] bg-amber-100 text-amber-800">
                    {order.status}
                  </span>
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-emerald-50/70 border border-emerald-200/70 text-emerald-950 text-[11px] leading-relaxed">
                Sau khi bấm &quot;Duyệt Cọc 1-Chạm&quot;, đơn hàng sẽ tự động chuyển sang trạng thái <strong>ĐANG CHUẨN BỊ HOA</strong> và thông báo cho thợ cắm hoa.
              </div>

              {/* Reject form if active */}
              {isRejecting && (
                <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 space-y-2 text-rose-900">
                  <span className="font-bold text-xs block">Lý do từ chối biên lai cọc:</span>
                  <select
                    value={rejectReason}
                    onChange={(e) => setRejectReason(e.target.value)}
                    className="glass-input w-full text-xs p-1.5 rounded-lg"
                  >
                    <option value="Số tiền chuyển chưa đủ 50% tiền cọc">Số tiền chuyển chưa đủ 50% tiền cọc</option>
                    <option value="Sai nội dung cú pháp chuyển khoản">Sai nội dung cú pháp chuyển khoản</option>
                    <option value="Ảnh biên lai mờ / không kiểm tra được mã GD">Ảnh biên lai mờ / không kiểm tra được mã GD</option>
                    <option value="Tài khoản tiệm chưa nhận được tiền nổi">Tài khoản tiệm chưa nhận được tiền nổi</option>
                  </select>
                  <div className="flex justify-end gap-1.5">
                    <button
                      type="button"
                      onClick={() => setIsRejecting(false)}
                      className="px-3 py-1 bg-slate-200 text-slate-700 rounded-lg text-xs"
                    >
                      Hủy
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onRejectDeposit?.(order.id, rejectReason);
                        onClose();
                      }}
                      className="px-3 py-1 bg-rose-600 text-white font-bold rounded-lg text-xs"
                    >
                      Gửi Báo Thiếu Cọc
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center justify-between gap-2 pt-4 border-t border-slate-100 shrink-0 mt-4">
            <a
              href={`tel:${order.senderPhone}`}
              className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold flex items-center gap-1.5 transition-colors"
            >
              <img src="/icons/2d-clean/icon-phone-2d.webp" alt="" className="w-3.5 h-3.5 object-contain" />
              <span>Gọi Khách Đặt</span>
            </a>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 font-semibold cursor-pointer transition-colors"
              >
                Đóng
              </button>
              {(order.status === 'PENDING' || order.status === 'WAITING_DEPOSIT') && !order.isDepositPaid && (
                <>
                  {onRejectDeposit && !isRejecting && (
                    <button
                      type="button"
                      onClick={() => setIsRejecting(true)}
                      className="px-3.5 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-semibold cursor-pointer transition-colors"
                    >
                      Báo Thiếu Cọc
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      onApproveDeposit(order.id);
                      onClose();
                    }}
                    className="px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold shadow-md flex items-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Duyệt Cọc 1-Chạm</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

// 6. EDIT ORDER SHIPPING FEE MODAL
export interface EditShippingFeeModalProps {
  order: { id: string; fee: number } | null;
  onClose: () => void;
  onSave: (orderId: string, newFee: number) => void;
}

export const EditShippingFeeModal: React.FC<EditShippingFeeModalProps> = ({ order, onClose, onSave }) => {
  const [fee, setFee] = useState<number>(order ? order.fee : 0);

  if (!order) return null;

  return createPortal(
    <div className="glass-overlay z-[100000]" onClick={onClose}>
      <div
        className="glass-modal-content max-w-sm rounded-[28px] sm:rounded-[36px] border border-white/80 bg-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="glass-modal-header">
          <h3 className="font-bold text-base text-slate-900">Điều Chỉnh Phí Vận Chuyển</h3>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="glass-modal-body space-y-4 text-xs">
          <p className="text-slate-600">
            Mã đơn hàng: <strong className="font-mono text-purple-700">#{order.id}</strong>
          </p>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">Phí vận chuyển mới (VNĐ)</label>
            <input
              type="number"
              step={5000}
              value={fee}
              onChange={(e) => setFee(Number(e.target.value))}
              className="glass-input w-full text-sm font-bold font-mono py-2.5 rounded-xl"
            />
            <span className="text-[11px] text-slate-400 mt-1 block">
              Giá tổng đơn hàng sẽ tự động cập nhật lại = Giá hoa + Phí ship mới.
            </span>
          </div>
        </div>

        <div className="glass-modal-footer">
          <button
            type="button"
            onClick={onClose}
            className="btn-secondary text-xs py-2 px-4 rounded-xl cursor-pointer"
          >
            Hủy
          </button>
          <button
            type="button"
            onClick={() => {
              onSave(order.id, fee);
              onClose();
            }}
            className="btn-primary text-xs py-2 px-4 rounded-xl cursor-pointer"
          >
            Lưu Phí Ship
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

// 7. TEMPORARY PASSWORD RESET CONFIRMATION MODAL
export interface TempPasswordModalProps {
  data: { customerName: string; pass: string } | null;
  onClose: () => void;
  showToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const TempPasswordModal: React.FC<TempPasswordModalProps> = ({ data, onClose, showToast }) => {
  if (!data) return null;

  return createPortal(
    <div className="glass-overlay z-[100000]" onClick={onClose}>
      <div
        className="glass-modal-content max-w-sm rounded-[28px] sm:rounded-[36px] border border-white/80 bg-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="glass-modal-header">
          <h3 className="font-bold text-base text-slate-900">Đã Cấp Mật Khẩu Tạm</h3>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="glass-modal-body space-y-3 text-center">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 flex items-center justify-center mx-auto mb-1 shadow-md border border-white">
            <img src="/icons/2d-clean/icon-key-2d.webp" alt="Mật khẩu" className="w-7 h-7 object-contain" />
          </div>

          <div>
            <p className="text-xs text-slate-500">
              Khách hàng: <strong className="text-slate-800">{data.customerName}</strong>
            </p>
          </div>

          <div className="my-2 p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-center space-y-1">
            <span className="text-[11px] text-amber-800 font-medium">Mật khẩu tạm thời mới:</span>
            <div className="font-mono text-xl font-extrabold text-slate-900 tracking-wider">
              {data.pass}
            </div>
          </div>

          <p className="text-[11px] text-slate-500 text-center leading-relaxed">
            Hãy sao chép và gửi mật khẩu này cho khách hàng. Sau khi đăng nhập, khách có thể đổi lại mật khẩu trong trang cá nhân.
          </p>
        </div>

        <div className="glass-modal-footer">
          <button
            type="button"
            onClick={() => {
              navigator.clipboard.writeText(data.pass);
              showToast('Đã sao chép mật khẩu tạm!', 'success');
              onClose();
            }}
            className="btn-primary w-full text-xs py-2.5 rounded-xl shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Copy className="w-4 h-4" />
            <span>Sao Chép Mật Khẩu &amp; Đóng</span>
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

// 8. ADD NEW CONTACT CHANNEL MODAL
export interface AddContactChannelModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddChannel: (channel: Omit<ContactChannel, 'id'>) => void;
  channelToEdit?: ContactChannel | null;
  onUpdateChannel?: (id: string, updates: Partial<ContactChannel>) => void;
  showToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const AddContactChannelModal: React.FC<AddContactChannelModalProps> = ({
  isOpen,
  onClose,
  onAddChannel,
  channelToEdit,
  onUpdateChannel,
  showToast
}) => {
  const isEditing = Boolean(channelToEdit && channelToEdit.id);
  const [newChannelType, setNewChannelType] = useState<ContactChannel['type']>('zalo');
  const [newChannelTitle, setNewChannelTitle] = useState('');
  const [newChannelValue, setNewChannelValue] = useState('');
  const [newChannelUrl, setNewChannelUrl] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    if (channelToEdit) {
      setNewChannelType(channelToEdit.type || 'zalo');
      setNewChannelTitle(channelToEdit.title || channelToEdit.label || '');
      setNewChannelValue(channelToEdit.value || '');
      setNewChannelUrl(channelToEdit.url || channelToEdit.link || '');
    } else {
      setNewChannelType('zalo');
      setNewChannelTitle('');
      setNewChannelValue('');
      setNewChannelUrl('');
    }
  }, [isOpen, channelToEdit]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newChannelTitle.trim() || !newChannelUrl.trim()) {
      showToast('Vui lòng nhập tên kênh và đường dẫn!', 'error');
      return;
    }

    if (isEditing && channelToEdit && onUpdateChannel) {
      onUpdateChannel(channelToEdit.id, {
        type: newChannelType,
        label: newChannelTitle.trim(),
        title: newChannelTitle.trim(),
        value: newChannelValue.trim() || newChannelTitle.trim(),
        link: newChannelUrl.trim(),
        url: newChannelUrl.trim(),
      });
      showToast(`Đã cập nhật kênh liên hệ "${newChannelTitle.trim()}"!`, 'success');
    } else {
      onAddChannel({
        type: newChannelType,
        label: newChannelTitle.trim(),
        title: newChannelTitle.trim(),
        value: newChannelValue.trim() || newChannelTitle.trim(),
        link: newChannelUrl.trim(),
        url: newChannelUrl.trim(),
        isEnabled: true,
        order: 99
      });
    }
    onClose();
  };

  return createPortal(
    <div className="glass-overlay z-[100000]" onClick={onClose}>
      <div
        className="glass-modal-content max-w-md rounded-[28px] sm:rounded-[36px] border border-white/80 bg-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="glass-modal-header">
          <h3 className="font-bold text-base text-slate-900">
            {isEditing ? 'Chỉnh Sửa Kênh Liên Hệ' : 'Thêm Kênh Liên Hệ Mới'}
          </h3>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col flex-1 min-h-0">
          <div className="glass-modal-body space-y-3.5 text-xs">
            <div>
              <label className="font-semibold text-slate-700 block mb-1">Loại kênh liên hệ</label>
              <select
                value={newChannelType}
                onChange={(e) => setNewChannelType(e.target.value as ContactChannel['type'])}
                className="glass-input w-full text-xs py-2 rounded-xl"
              >
                <option value="zalo">Zalo Chat</option>
                <option value="hotline">Hotline Gọi Ngay</option>
                <option value="tiktok">TikTok Kênh Video</option>
                <option value="facebook">Facebook Fanpage</option>
                <option value="messenger">Facebook Messenger</option>
                <option value="maps">Google Maps (Chỉ đường Showroom)</option>
                <option value="custom">Kênh Khác</option>
              </select>
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">Tên hiển thị *</label>
              <input
                type="text"
                required
                placeholder="Ví dụ: Chat Zalo Florist, Chỉ đường Showroom..."
                value={newChannelTitle}
                onChange={(e) => setNewChannelTitle(e.target.value)}
                className="glass-input w-full text-xs py-2 rounded-xl"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">Giá trị hiển thị phụ</label>
              <input
                type="text"
                placeholder="Ví dụ: 0987.654.321 hoặc @vvflorielle"
                value={newChannelValue}
                onChange={(e) => setNewChannelValue(e.target.value)}
                className="glass-input w-full text-xs py-2 rounded-xl"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">Đường dẫn liên kết (URL) *</label>
              <input
                type="text"
                required
                placeholder="https://zalo.me/... hoặc https://maps.google.com/..."
                value={newChannelUrl}
                onChange={(e) => setNewChannelUrl(e.target.value)}
                className="glass-input w-full text-xs py-2 rounded-xl font-mono"
              />
            </div>
          </div>

          <div className="glass-modal-footer">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary text-xs py-2 px-4 rounded-xl cursor-pointer"
            >
              Hủy
            </button>
            <button type="submit" className="btn-primary text-xs py-2 px-4 rounded-xl cursor-pointer">
              {isEditing ? 'Lưu Thay Đổi' : 'Thêm Kênh'}
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
};

// 9. ADD / EDIT VOUCHER MODAL
export interface AddVoucherModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddVoucher: (promo: PromotionItem) => void;
  voucherToEdit?: PromotionItem | null;
  onSaveVoucher?: (promo: PromotionItem) => void;
  formatPrice: (p: number) => string;
  showToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const AddVoucherModal: React.FC<AddVoucherModalProps> = ({
  isOpen,
  onClose,
  onAddVoucher,
  voucherToEdit,
  onSaveVoucher,
  formatPrice,
  showToast
}) => {
  const [newVoucherCode, setNewVoucherCode] = useState('');
  const [newVoucherTitle, setNewVoucherTitle] = useState('');
  const [newVoucherDesc, setNewVoucherDesc] = useState('');
  const [newVoucherDiscount, setNewVoucherDiscount] = useState(30000);
  const [newVoucherMinOrder, setNewVoucherMinOrder] = useState(300000);
  const [newVoucherBadge, setNewVoucherBadge] = useState('ƯU ĐÃI');
  const [newVoucherPoints, setNewVoucherPoints] = useState(0);
  const [newVoucherScope, setNewVoucherScope] = useState<'FLOWER' | 'SHIPPING'>('FLOWER');
  const [newCampaignType, setNewCampaignType] = useState<string>('STANDARD');
  const [newUsageLimit, setNewUsageLimit] = useState<number | ''>('');
  const [newHourlyStart, setNewHourlyStart] = useState('');
  const [newHourlyEnd, setNewHourlyEnd] = useState('');
  const [newMaxRadius, setNewMaxRadius] = useState<number | ''>('');
  const [newShowPublic, setNewShowPublic] = useState(true);

  useEffect(() => {
    if (voucherToEdit) {
      setNewVoucherCode(voucherToEdit.code);
      setNewVoucherTitle(voucherToEdit.title);
      setNewVoucherDesc(voucherToEdit.description);
      setNewVoucherDiscount(voucherToEdit.discountAmount);
      setNewVoucherMinOrder(voucherToEdit.minOrder);
      setNewVoucherBadge(voucherToEdit.badge || 'ƯU ĐÃI');
      setNewVoucherPoints(voucherToEdit.pointsToRedeem || 0);
      setNewVoucherScope(voucherToEdit.voucherScope || (voucherToEdit.discountType === 'FREESHIP' ? 'SHIPPING' : 'FLOWER'));
      setNewCampaignType(voucherToEdit.campaignType || 'STANDARD');
      setNewUsageLimit(voucherToEdit.usageLimit || '');
      setNewHourlyStart(voucherToEdit.hourlyDealStart || '');
      setNewHourlyEnd(voucherToEdit.hourlyDealEnd || '');
      setNewMaxRadius(voucherToEdit.maxShippingRadiusKm || '');
      setNewShowPublic(voucherToEdit.showOnPublicWeb !== false);
    } else {
      setNewVoucherCode('');
      setNewVoucherTitle('');
      setNewVoucherDesc('');
      setNewVoucherDiscount(30000);
      setNewVoucherMinOrder(300000);
      setNewVoucherBadge('ƯU ĐÃI');
      setNewVoucherPoints(0);
      setNewVoucherScope('FLOWER');
      setNewCampaignType('STANDARD');
      setNewUsageLimit('');
      setNewHourlyStart('');
      setNewHourlyEnd('');
      setNewMaxRadius('');
      setNewShowPublic(true);
    }
  }, [voucherToEdit, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newVoucherCode.trim() || !newVoucherTitle.trim()) {
      showToast('Vui lòng nhập mã và tiêu đề voucher!', 'error');
      return;
    }

    if (voucherToEdit && onSaveVoucher) {
      const updatedPromo: PromotionItem = {
        ...voucherToEdit,
        code: newVoucherCode.trim().toUpperCase(),
        title: newVoucherTitle.trim(),
        description:
          newVoucherDesc.trim() ||
          `Giảm ${formatPrice(newVoucherDiscount)} cho đơn từ ${formatPrice(newVoucherMinOrder)}`,
        discountAmount: newVoucherDiscount,
        minOrder: newVoucherMinOrder,
        badge: newVoucherBadge.trim() || 'ƯU ĐÃI',
        voucherScope: newVoucherScope,
        campaignType: newCampaignType as any,
        discountType: newVoucherScope === 'SHIPPING' ? 'FREESHIP' : 'FIXED',
        usageLimit: newUsageLimit !== '' ? Number(newUsageLimit) : undefined,
        hourlyDealStart: newHourlyStart.trim() || undefined,
        hourlyDealEnd: newHourlyEnd.trim() || undefined,
        maxShippingRadiusKm: newMaxRadius !== '' ? Number(newMaxRadius) : undefined,
        showOnPublicWeb: newShowPublic,
        pointsToRedeem: newVoucherPoints > 0 ? newVoucherPoints : undefined
      };
      onSaveVoucher(updatedPromo);
      showToast(`Đã lưu thay đổi voucher ${updatedPromo.code}!`, 'success');
      onClose();
      return;
    }

    const newPromo: PromotionItem = {
      id: `promo_${Date.now()}`,
      code: newVoucherCode.trim().toUpperCase(),
      title: newVoucherTitle.trim(),
      description:
        newVoucherDesc.trim() ||
        `Giảm ${formatPrice(newVoucherDiscount)} cho đơn từ ${formatPrice(newVoucherMinOrder)}`,
      discountAmount: newVoucherDiscount,
      minOrder: newVoucherMinOrder,
      badge: newVoucherBadge.trim() || 'ƯU ĐÃI',
      validUntil: '31/12/2026',
      discountType: newVoucherScope === 'SHIPPING' ? 'FREESHIP' : 'FIXED',
      voucherScope: newVoucherScope,
      campaignType: newCampaignType as any,
      usageLimit: newUsageLimit !== '' ? Number(newUsageLimit) : undefined,
      usedCount: 0,
      hourlyDealStart: newHourlyStart.trim() || undefined,
      hourlyDealEnd: newHourlyEnd.trim() || undefined,
      maxShippingRadiusKm: newMaxRadius !== '' ? Number(newMaxRadius) : undefined,
      showOnPublicWeb: newShowPublic,
      isActive: true,
      pointsToRedeem: newVoucherPoints > 0 ? newVoucherPoints : undefined
    };
    onAddVoucher(newPromo);
    showToast(`Đã tạo mới voucher ${newPromo.code}!`, 'success');
    onClose();
  };

  return createPortal(
    <div className="glass-overlay z-[100000]" onClick={onClose}>
      <div
        className="glass-modal-content max-w-lg md:max-w-xl rounded-[28px] sm:rounded-[36px] border border-white/80 bg-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative p-5 pb-3 border-b border-slate-100 flex flex-col items-center text-center shrink-0 bg-white/80">
          <button
            onClick={onClose}
            className="absolute right-4 top-4 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            title="Đóng modal"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="w-11 h-11 rounded-2xl bg-rose-50 flex items-center justify-center font-bold mb-2 shadow-xs border border-white">
            <img src="/icons/clay/icon-gift-3d.webp" alt="Voucher" className="w-7 h-7 object-contain" />
          </div>
          <h3 className="font-extrabold text-base sm:text-lg text-slate-900 tracking-tight">
            {voucherToEdit ? 'Chỉnh Sửa Mã Giảm Giá / Voucher' : 'Tạo Mã Giảm Giá / Voucher Ưu Đãi'}
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">Thiết lập điều kiện đơn hàng, mức chiết khấu và thời hạn</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col flex-1 min-h-0">
          <div className="glass-modal-body space-y-3.5 text-xs">
            {/* Phạm vi Voucher */}
            <div>
              <label className="font-bold text-slate-700 block mb-1">Phạm Vi Áp Dụng Voucher *</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setNewVoucherScope('FLOWER')}
                  className={`py-2 px-3 rounded-xl border font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    newVoucherScope === 'FLOWER'
                      ? 'bg-rose-50 border-rose-500 text-rose-700 ring-2 ring-rose-500/20 shadow-xs'
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <span>🌸 Giảm Giá Hoa Tươi</span>
                </button>
                <button
                  type="button"
                  onClick={() => setNewVoucherScope('SHIPPING')}
                  className={`py-2 px-3 rounded-xl border font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    newVoucherScope === 'SHIPPING'
                      ? 'bg-blue-50 border-blue-500 text-blue-700 ring-2 ring-blue-500/20 shadow-xs'
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <span>🚚 Giảm Phí Vận Chuyển (Freeship)</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="font-semibold text-slate-700">Mã Voucher *</label>
                  <button
                    type="button"
                    onClick={() => {
                      const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
                      let rand = '';
                      for (let i = 0; i < 8; i++) rand += chars.charAt(Math.floor(Math.random() * chars.length));
                      setNewVoucherCode(`VVF-SEC-${rand}`);
                    }}
                    className="text-[10px] font-bold text-purple-700 hover:text-purple-900 cursor-pointer underline flex items-center gap-0.5"
                    title="Sinh mã bảo mật ngẫu nhiên không thể đoán trước"
                  >
                    <span>🎲 Sinh mã bảo mật</span>
                  </button>
                </div>
                <input
                  type="text"
                  required
                  placeholder="VVF-WEEK10K hoặc VVF-SEC-..."
                  value={newVoucherCode}
                  onChange={(e) => setNewVoucherCode(e.target.value.toUpperCase())}
                  className="glass-input w-full text-xs py-2 rounded-xl font-mono font-bold"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Nhãn / Badge</label>
                <input
                  type="text"
                  placeholder="Voucher Tuần, Ngày Đôi 20K..."
                  value={newVoucherBadge}
                  onChange={(e) => setNewVoucherBadge(e.target.value)}
                  className="glass-input w-full text-xs py-2 rounded-xl"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Loại Chiến Dịch</label>
                <select
                  value={newCampaignType}
                  onChange={(e) => setNewCampaignType(e.target.value)}
                  className="glass-input w-full text-xs py-2 rounded-xl"
                >
                  <option value="STANDARD">Thông thường (STANDARD)</option>
                  <option value="WEEKLY">Voucher Tuần (Hết hạn CN)</option>
                  <option value="MONTHLY">Voucher Tháng (10 ngày đầu)</option>
                  <option value="DOUBLE_DAY">Ngày Đôi (50-210 lượt)</option>
                  <option value="FLASH_DEAL">Flash Deal (Giờ vàng)</option>
                  <option value="BIRTHDAY">Sinh Nhật Hội Viên</option>
                  <option value="LOYALTY_REDEEM">Đổi Điểm Thưởng (Hoa Xu)</option>
                  <option value="HOLIDAY">Mùng 1 / Rằm / Payday</option>
                </select>
              </div>
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Giới hạn lượt dùng (toàn web)</label>
                <input
                  type="number"
                  placeholder="Để trống = Không giới hạn"
                  value={newUsageLimit}
                  onChange={(e) => setNewUsageLimit(e.target.value === '' ? '' : Number(e.target.value))}
                  className="glass-input w-full text-xs py-2 rounded-xl"
                />
              </div>
            </div>

            {newCampaignType === 'FLASH_DEAL' && (
              <div className="grid grid-cols-2 gap-2 p-2.5 rounded-xl bg-amber-50 border border-amber-200">
                <div>
                  <label className="font-bold text-amber-900 block mb-1 text-[11px]">Giờ bắt đầu Flash Deal</label>
                  <input
                    type="time"
                    value={newHourlyStart}
                    onChange={(e) => setNewHourlyStart(e.target.value)}
                    className="glass-input w-full text-xs py-1.5 rounded-lg"
                  />
                </div>
                <div>
                  <label className="font-bold text-amber-900 block mb-1 text-[11px]">Giờ kết thúc Flash Deal</label>
                  <input
                    type="time"
                    value={newHourlyEnd}
                    onChange={(e) => setNewHourlyEnd(e.target.value)}
                    className="glass-input w-full text-xs py-1.5 rounded-lg"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="font-semibold text-slate-700 block mb-1">Tiêu đề voucher *</label>
              <input
                type="text"
                required
                placeholder="Voucher Hoa Tươi Đầu Tuần 10K..."
                value={newVoucherTitle}
                onChange={(e) => setNewVoucherTitle(e.target.value)}
                className="glass-input w-full text-xs py-2 rounded-xl"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">Mô tả điều kiện áp dụng</label>
              <textarea
                rows={2}
                placeholder="Áp dụng cho mọi đơn hoa từ 199.000đ trong tuần..."
                value={newVoucherDesc}
                onChange={(e) => setNewVoucherDesc(e.target.value)}
                className="glass-input w-full text-xs py-2 rounded-xl"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Số tiền giảm (đ)</label>
                <input
                  type="number"
                  step={5000}
                  value={newVoucherDiscount}
                  onChange={(e) => setNewVoucherDiscount(Number(e.target.value))}
                  className="glass-input w-full text-xs py-2 rounded-xl font-mono"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Đơn hoa tối thiểu</label>
                <input
                  type="number"
                  step={10000}
                  value={newVoucherMinOrder}
                  onChange={(e) => setNewVoucherMinOrder(Number(e.target.value))}
                  className="glass-input w-full text-xs py-2 rounded-xl font-mono"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Điểm đổi (nếu có)</label>
                <input
                  type="number"
                  step={50}
                  value={newVoucherPoints}
                  onChange={(e) => setNewVoucherPoints(Number(e.target.value))}
                  className="glass-input w-full text-xs py-2 rounded-xl font-mono"
                />
              </div>
            </div>

            {newVoucherScope === 'SHIPPING' && (
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Giới hạn bán kính freeship (km)</label>
                <input
                  type="number"
                  placeholder="Để trống = Không giới hạn km (VD: 20km)"
                  value={newMaxRadius}
                  onChange={(e) => setNewMaxRadius(e.target.value === '' ? '' : Number(e.target.value))}
                  className="glass-input w-full text-xs py-2 rounded-xl"
                />
              </div>
            )}

            <div className="pt-2 border-t border-slate-200">
              <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700">
                <input
                  type="checkbox"
                  checked={newShowPublic}
                  onChange={(e) => setNewShowPublic(e.target.checked)}
                  className="w-4 h-4 text-emerald-600 rounded border-slate-300 focus:ring-emerald-500"
                />
                <span>Hiển thị công khai ngoài website (Bỏ chọn nếu là voucher ẩn / Airdrop / Sinh nhật)</span>
              </label>
            </div>
          </div>

          <div className="glass-modal-footer">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary text-xs py-2 px-4 rounded-xl cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="btn-primary text-xs py-2 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 cursor-pointer"
            >
              {voucherToEdit ? 'Lưu Thay Đổi' : 'Tạo Voucher'}
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
};

// 10. PRODUCT FORM MODAL (FULL CRUD: CREATE & EDIT WITH DUAL IMAGE UPLOAD & DISCOUNT ENGINE)
export interface ProductFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  product?: FlowerProduct | null; // If passed, mode is EDIT; otherwise CREATE
  onSaveProduct: (product: FlowerProduct) => void;
  showToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
  categories?: FlowerCategory[];
}

export const ProductFormModal: React.FC<ProductFormModalProps> = ({
  isOpen,
  onClose,
  product,
  onSaveProduct,
  showToast,
  categories = []
}) => {
  useBodyScrollLock(isOpen);
  const isEditMode = Boolean(product && product.id);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState('');
  const [categoryId, setCategoryId] = useState<CategoryId>('khai-truong');
  const [originalPrice, setOriginalPrice] = useState<number>(750000);
  const [discountPercent, setDiscountPercent] = useState<number>(10);
  const [price, setPrice] = useState<number>(675000);
  const [imageMode, setImageMode] = useState<'file' | 'url'>('url');
  const [imageUrl, setImageUrl] = useState('');
  const [imageError, setImageError] = useState(false);
  const [flowers, setFlowers] = useState('Hồng Ecuador, Cẩm tú cầu, Baby trắng');
  const [meaning, setMeaning] = useState('');
  const [desc, setDesc] = useState('');
  const [tag, setTag] = useState('Mới');
  const [isAvailable, setIsAvailable] = useState(true);
  const [fulfillmentType, setFulfillmentType] = useState<FlowerFulfillmentType>('CHO_CAM');

  // Sync state whenever product or modal opens
  useEffect(() => {
    if (!isOpen) return;

    if (product) {
      setName(product.name || '');
      setCategoryId(product.categoryId || 'khai-truong');
      const baseOrig = product.originalPrice && product.originalPrice > product.price ? product.originalPrice : product.price;
      setOriginalPrice(baseOrig);
      setPrice(product.price);
      if (product.originalPrice && product.originalPrice > product.price) {
        setDiscountPercent(Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100));
      } else {
        setDiscountPercent(0);
      }
      setImageUrl(product.imageUrl || '');
      setImageError(false);
      setImageMode(product.imageUrl?.startsWith('data:') ? 'file' : 'url');
      setFlowers(product.flowerTypes?.join(', ') || '');
      setMeaning(product.meaning || '');
      setDesc(product.description || '');
      setTag(product.tag || '');
      setIsAvailable(product.isAvailable !== false);
      setFulfillmentType(product.fulfillmentType || 'CHO_CAM');
    } else {
      // Default reset for new product
      setName('');
      setCategoryId('khai-truong');
      setOriginalPrice(750000);
      setDiscountPercent(10);
      setPrice(675000);
      setImageMode('url');
      setImageUrl('');
      setImageError(false);
      setFlowers('Hồng Ecuador, Cẩm tú cầu, Baby trắng');
      setMeaning('Mang lại may mắn, khởi đầu thịnh vượng và hanh thông tài lộc.');
      setDesc('Thiết kế tuyển chọn từ hoa tươi nhập khẩu loại 1, cắm theo phong cách hiện đại sang trọng.');
      setTag('Mới');
      setIsAvailable(true);
      setFulfillmentType('CHO_CAM');
    }
  }, [isOpen, product]);

  // Recalculate price from originalPrice & discountPercent
  const handleDiscountPercentChange = (percent: number) => {
    const validPercent = Math.max(0, Math.min(90, percent));
    setDiscountPercent(validPercent);
    if (originalPrice <= 0) {
      setPrice(0);
      return;
    }
    if (validPercent === 0) {
      setPrice(originalPrice);
    } else {
      const discounted = Math.round((originalPrice * (1 - validPercent / 100)) / 1000) * 1000;
      setPrice(Math.max(0, discounted));
    }
  };

  const handleOriginalPriceChange = (orig: number) => {
    const validOrig = Number.isFinite(orig) ? Math.max(0, orig) : 0;
    setOriginalPrice(validOrig);
    if (validOrig === 0) {
      setDiscountPercent(0);
      setPrice(0);
      return;
    }
    if (discountPercent > 0) {
      const discounted = Math.round((validOrig * (1 - discountPercent / 100)) / 1000) * 1000;
      setPrice(Math.max(0, discounted));
    } else {
      setPrice(validOrig);
    }
  };

  const handlePriceChange = (newPrice: number) => {
    const validPrice = Number.isFinite(newPrice) ? Math.max(0, newPrice) : 0;
    setPrice(validPrice);
    if (validPrice === 0) {
      setDiscountPercent(0);
      return;
    }
    if (originalPrice > validPrice && validPrice > 0) {
      setDiscountPercent(Math.round(((originalPrice - validPrice) / originalPrice) * 100));
    } else {
      setDiscountPercent(0);
    }
  };

  // Handle local file upload (Tối đa 10MB, tự động nén WebP)
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      showToast('Kích thước ảnh tối đa 10MB!', 'error');
      return;
    }

    try {
      const compressedDataUrl = await compressImage(file, {
        maxWidth: 1200,
        maxHeight: 1200,
        quality: 0.85,
        maxSizeBytes: 200 * 1024
      });
      setImageUrl(compressedDataUrl);
      setImageError(false);
      showToast('Đã tối ưu và tải ảnh thiết kế lên thành công!', 'success');
    } catch {
      // Fallback to FileReader if compression fails
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        if (result) {
          setImageUrl(result);
          setImageError(false);
          showToast('Đã tải ảnh thiết kế lên thành công!', 'success');
        }
      };
      reader.onerror = () => {
        showToast('Không thể đọc file ảnh, vui lòng thử lại!', 'error');
      };
      reader.readAsDataURL(file);
    }
  };

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      showToast('Vui lòng nhập tên mẫu hoa!', 'error');
      return;
    }
    const normalizedPrice = Number.isFinite(price) && price > 0 ? price : 0;
    const finalOriginalPrice =
      normalizedPrice > 0 && discountPercent > 0 && originalPrice > normalizedPrice ? originalPrice : undefined;

    const savedProduct: FlowerProduct = {
      id: isEditMode && product ? product.id : `fl-${Date.now().toString().slice(-4)}`,
      name: name.trim(),
      categoryId,
      price: normalizedPrice,
      originalPrice: finalOriginalPrice,
      imageUrl: imageUrl.trim() || 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=800&q=80',
      description: desc.trim(),
      meaning: meaning.trim(),
      flowerTypes: flowers.split(',').map((f) => f.trim()).filter(Boolean),
      isAvailable,
      fulfillmentType,
      tag: tag.trim() || (normalizedPrice > 0 && discountPercent > 0 ? `-${discountPercent}%` : undefined),
      gradientTheme: product?.gradientTheme || {
        bg: 'from-emerald-500/10 to-teal-500/10',
        accent: '#059669',
        tagBg: '#059669'
      },
      rating: isEditMode && product?.rating ? product.rating : 5.0,
      reviewCount: isEditMode && product?.reviewCount ? product.reviewCount : 1
    };

    onSaveProduct(savedProduct);
    onClose();
    showToast(isEditMode ? `Đã lưu cập nhật mẫu hoa "${savedProduct.name}"!` : `Đã thêm mẫu hoa mới "${savedProduct.name}"!`, 'success');
  };

  return createPortal(
    <div className="glass-overlay z-[100000]" onClick={onClose}>
      <div
        className="glass-modal-content max-w-3xl lg:max-w-4xl rounded-[28px] sm:rounded-[36px] border border-white/80 bg-white shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header căn giữa chuẩn Phototiinlove */}
        <div className="relative border-b border-slate-100 bg-gradient-to-r from-emerald-50/60 to-white px-5 sm:px-6 py-4 flex flex-col items-center text-center">
          <button
            onClick={onClose}
            className="absolute right-4 top-4 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            title="Đóng modal"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="w-11 h-11 rounded-2xl bg-rose-50 flex items-center justify-center font-bold mb-2 shadow-xs border border-white">
            <img src="/icons/clay/icon-catalog-flower-3d.webp" alt="Mẫu hoa" className="w-7 h-7 object-contain" />
          </div>
          <h3 className="font-extrabold text-base sm:text-lg text-slate-900 tracking-tight">
            {isEditMode ? `Chỉnh Sửa Mẫu Hoa: ${product?.name}` : 'Thêm Mẫu Hoa Thiết Kế Mới'}
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            {isEditMode
              ? 'Cập nhật giá bán, mức giảm giá, ảnh chụp thật và hoa thành phần'
              : 'Cập nhật mẫu hoa tươi mới vào catalog bán lẻ & bảng vận hành tiệm'}
          </p>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex flex-col flex-1 min-h-0 overflow-y-auto no-scrollbar">
          <div className="p-5 sm:p-6 space-y-5 text-xs">
            {/* Top row: Name & Category */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2 space-y-1">
                <label className="font-bold text-slate-700 flex items-center gap-1.5">
                  <span>Tên Mẫu Hoa Thiết Kế *</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ví dụ: Bó Hoa Hồng Ecuador Đỏ Say Đắm..."
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="glass-input w-full text-xs py-2.5 px-3 rounded-xl font-bold border border-slate-200 focus:border-emerald-500"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Dịp / Danh Mục Hoa *</label>
                <select
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value as CategoryId)}
                  className="glass-input w-full text-xs py-2.5 px-3 rounded-xl font-medium border border-slate-200"
                >
                  <option value="khai-truong">Hoa Khai Trương</option>
                  <option value="sinh-nhat">Hoa Sinh Nhật</option>
                  <option value="tinh-yeu">Hoa Tình Yêu</option>
                  <option value="lan-ho-diep">Lan Hồ Điệp</option>
                  <option value="cam-on">Hoa Cảm Ơn &amp; Chúc Mừng</option>
                  <option value="chia-buon">Hoa Chia Buồn</option>
                </select>
              </div>
            </div>

            {/* Price & Discount Frame (Feature Highlight) */}
            <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-50/70 via-teal-50/40 to-slate-50 border border-emerald-200/80 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-emerald-600 text-white">
                    <Percent className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs sm:text-sm text-emerald-950">Giá Bán &amp; Thiết Lập Giảm Giá</h4>
                    <p className="text-[11px] text-slate-500">Tự động tính giá bán từ % giảm giá hoặc giá gốc niêm yết</p>
                  </div>
                </div>

                {discountPercent > 0 && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-rose-500 text-white text-[11px] font-extrabold shadow-sm">
                    <img src="/icons/clay/icon-sparkles-3d.webp" alt="" className="w-3.5 h-3.5 object-contain" />
                    Đang Giảm {discountPercent}%
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                {/* Original Price */}
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">Giá Gốc Niêm Yết (VNĐ)</label>
                  <input
                    type="number"
                    step={10000}
                    min={0}
                    placeholder="Để trống = Liên hệ"
                    value={originalPrice > 0 ? originalPrice : ''}
                    onChange={(e) => handleOriginalPriceChange(e.target.value === '' ? 0 : Number(e.target.value))}
                    className="glass-input w-full text-xs py-2 px-3 rounded-xl font-mono font-bold border border-slate-200"
                  />
                  <p className="text-[10px] text-slate-400">Để trống hoặc 0 = Liên hệ để tham khảo</p>
                </div>

                {/* Discount % with quick presets */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <label className="font-semibold text-slate-700">% Giảm Giá</label>
                    <span className="text-[11px] font-bold text-rose-600">{discountPercent}%</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <input
                      type="number"
                      min={0}
                      max={90}
                      value={discountPercent}
                      onChange={(e) => handleDiscountPercentChange(Number(e.target.value))}
                      className="glass-input w-20 text-xs py-2 px-2.5 rounded-xl font-mono font-bold text-center border border-slate-200"
                    />
                    <div className="flex items-center gap-1 flex-1 overflow-x-auto">
                      <button
                        type="button"
                        onClick={() => {
                          setOriginalPrice(0);
                          setDiscountPercent(0);
                          setPrice(0);
                        }}
                        className={`px-2 py-1.5 rounded-lg text-[10px] font-bold transition-all cursor-pointer whitespace-nowrap ${
                          price <= 0
                            ? 'bg-amber-500 text-white shadow-xs'
                            : 'bg-white border border-slate-200 text-slate-600 hover:bg-amber-50'
                        }`}
                      >
                        Liên hệ
                      </button>
                      {[0, 10, 15, 20, 30].map((pct) => (
                        <button
                          key={pct}
                          type="button"
                          onClick={() => handleDiscountPercentChange(pct)}
                          className={`px-2 py-1.5 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                            price > 0 && discountPercent === pct
                              ? 'bg-emerald-600 text-white shadow-xs'
                              : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          {pct === 0 ? 'Gốc' : `-${pct}%`}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Final Selling Price */}
                <div className="space-y-1">
                  <label className="font-semibold text-emerald-900 block">Giá Bán Thực Tế (VNĐ)</label>
                  <input
                    type="number"
                    step={10000}
                    min={0}
                    placeholder="Để trống = Liên hệ"
                    value={price > 0 ? price : ''}
                    onChange={(e) => handlePriceChange(e.target.value === '' ? 0 : Number(e.target.value))}
                    className="glass-input w-full text-xs py-2 px-3 rounded-xl font-mono font-black text-emerald-700 bg-white border-2 border-emerald-400/80 shadow-xs"
                  />
                  <p className="text-[10px] text-emerald-700 font-medium">
                    {price <= 0
                      ? 'Hiển thị: Liên hệ để tham khảo'
                      : discountPercent > 0
                      ? `Tiết kiệm ${(originalPrice - price).toLocaleString('vi-VN')} đ`
                      : 'Bán theo đúng giá gốc'}
                  </p>
                </div>
              </div>
            </div>

            {/* DUAL IMAGE UPLOAD (FILE OR URL) */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/90 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-xs sm:text-sm text-slate-800 flex items-center gap-1.5">
                    <ImageIcon className="w-4 h-4 text-emerald-600" />
                    <span>Ảnh Chụp Thực Tế Mẫu Hoa (Đầy đủ cả 2 cách)</span>
                  </h4>
                  <p className="text-[11px] text-slate-500">Tải file từ thiết bị hoặc dán link ảnh trực tuyến</p>
                </div>

                {/* Mode Selector */}
                <div className="inline-flex p-0.5 rounded-xl bg-slate-200/80 border border-slate-300">
                  <button
                    type="button"
                    onClick={() => setImageMode('file')}
                    className={`inline-flex items-center gap-1 px-3 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                      imageMode === 'file' ? 'bg-white text-emerald-800 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <img src="/icons/clay/icon-upload-image-3d.webp" alt="" className="w-3.5 h-3.5 object-contain" />
                    <span>Tải file ảnh</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setImageMode('url')}
                    className={`inline-flex items-center gap-1 px-3 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                      imageMode === 'url' ? 'bg-white text-emerald-800 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <LinkIcon className="w-3 h-3" />
                    <span>Dán link ảnh</span>
                  </button>
                </div>
              </div>

              {/* Upload Input Area */}
              {imageMode === 'file' ? (
                <div className="space-y-2">
                  <input
                    type="file"
                    ref={fileInputRef}
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-emerald-300 hover:border-emerald-500 rounded-2xl p-4 bg-emerald-50/50 hover:bg-emerald-50 transition-all flex flex-col items-center justify-center text-center cursor-pointer group"
                  >
                    <div className="w-10 h-10 rounded-full bg-white shadow-xs flex items-center justify-center text-emerald-600 group-hover:scale-110 transition-transform mb-1.5">
                      <img src="/icons/clay/icon-upload-image-3d.webp" alt="" className="w-5 h-5 object-contain" />
                    </div>
                    <p className="font-bold text-xs text-emerald-950">Nhấp để chọn file ảnh từ máy tính / điện thoại</p>
                    <p className="text-[10px] text-slate-500 mt-0.5">Hỗ trợ JPG, PNG, WEBP (Tối đa 10MB) • Tự động nén WebP siêu nhẹ</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-1.5">
                  <div className="relative">
                    <input
                      type="url"
                      placeholder="https://images.unsplash.com/... hoặc link ảnh bất kỳ"
                      value={imageUrl}
                      onChange={(e) => {
                        setImageUrl(e.target.value);
                        setImageError(false);
                      }}
                      className="glass-input w-full text-xs py-2.5 px-3 rounded-xl font-mono text-[11px] border border-slate-200"
                    />
                  </div>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[10px] text-slate-400">Gợi ý mẫu ảnh đẹp:</span>
                    <button
                      type="button"
                      onClick={() => {
                        setImageUrl('https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=800&q=80');
                        setImageError(false);
                      }}
                      className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md hover:bg-emerald-100 cursor-pointer font-medium"
                    >
                      Khai Trương Vàng
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setImageUrl('https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?auto=format&fit=crop&w=800&q=80');
                        setImageError(false);
                      }}
                      className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md hover:bg-emerald-100 cursor-pointer font-medium"
                    >
                      Hồng Đỏ Ecuador
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setImageUrl('https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=800&q=80');
                        setImageError(false);
                      }}
                      className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md hover:bg-emerald-100 cursor-pointer font-medium"
                    >
                      Pastel Sinh Nhật
                    </button>
                  </div>
                </div>
              )}

              {/* Preview Box */}
              {imageUrl && (
                <div className="p-2.5 rounded-xl bg-white border border-slate-200/80 flex items-center gap-3">
                  <div className="w-16 h-16 rounded-lg overflow-hidden bg-slate-100 border border-slate-200 shrink-0 relative">
                    {!imageError ? (
                      <img
                        src={imageUrl}
                        alt="Xem trước"
                        className="w-full h-full object-cover"
                        onError={() => setImageError(true)}
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-rose-50 text-rose-500 p-1 text-center">
                        <AlertCircle className="w-4 h-4 mb-0.5" />
                        <span className="text-[8px] font-bold">Lỗi ảnh</span>
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-xs text-slate-800 truncate">
                      {imageMode === 'file' ? 'Ảnh tải lên từ file thiết bị' : 'Ảnh từ link trực tuyến'}
                    </p>
                    <p className="text-[10px] text-slate-400 truncate max-w-md">{imageUrl.slice(0, 70)}...</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[10px] text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded-md">
                        ✓ Đã sẵn sàng hiển thị
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setImageUrl('');
                          if (fileInputRef.current) fileInputRef.current.value = '';
                        }}
                        className="text-[10px] text-rose-600 hover:underline cursor-pointer"
                      >
                        Gỡ ảnh này
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom details: Tag, Flowers, Meaning, Description */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-3">
                {/* Tag Presets */}
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">Huy Hiệu Nổi Bật (Tag)</label>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {['Mới', 'Bán chạy', 'Hot', 'Giảm giá', 'VIP', 'Thiết kế riêng'].map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTag(t)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                          tag === t
                            ? 'bg-emerald-600 text-white shadow-xs'
                            : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                  <input
                    type="text"
                    placeholder="Hoặc nhập tag riêng..."
                    value={tag}
                    onChange={(e) => setTag(e.target.value)}
                    className="glass-input w-full text-xs py-1.5 px-3 rounded-xl border border-slate-200 mt-1"
                  />
                </div>

                {/* Flowers Component */}
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">Hoa Thành Phần (phân cách bằng dấu phẩy)</label>
                  <input
                    type="text"
                    placeholder="Hồng Ecuador, Cẩm tú cầu, Baby trắng..."
                    value={flowers}
                    onChange={(e) => setFlowers(e.target.value)}
                    className="glass-input w-full text-xs py-2 px-3 rounded-xl border border-slate-200"
                  />
                </div>

                {/* In Stock Toggle */}
                <div className="pt-1 flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div>
                    <span className="font-bold text-xs text-slate-800 block">Tình Trạng Hoa Sẵn Sàng</span>
                    <span className="text-[10px] text-slate-500">Mẫu hoa có đủ nguyên liệu để cắm giao ngay</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsAvailable(!isAvailable)}
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                      isAvailable ? 'bg-emerald-600' : 'bg-slate-300'
                    }`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                        isAvailable ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>

                {/* Fulfillment Lead Time Badge */}
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <div>
                    <span className="font-bold text-xs text-slate-800 block">Hình Thức Chuẩn Bị &amp; Nhãn Giao Hàng</span>
                    <span className="text-[10px] text-slate-500">Hiển thị nhãn hoa đào bên phải ảnh và tính thời gian hẹn giao tối thiểu</span>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5 pt-0.5">
                    <button
                      type="button"
                      onClick={() => setFulfillmentType('CHO_CAM')}
                      className={`px-2 py-2 rounded-lg text-xs font-semibold flex flex-col items-center gap-0.5 border transition-all cursor-pointer ${
                        fulfillmentType === 'CHO_CAM'
                          ? 'bg-rose-50 border-rose-300 text-rose-700 shadow-xs ring-1 ring-rose-400'
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <span className="text-xs">🌸 Chờ Cắm</span>
                      <span className="text-[9px] text-rose-600/80 font-normal">Tối thiểu 90p</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setFulfillmentType('SAN_GIAO')}
                      className={`px-2 py-2 rounded-lg text-xs font-semibold flex flex-col items-center gap-0.5 border transition-all cursor-pointer ${
                        fulfillmentType === 'SAN_GIAO'
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-700 shadow-xs ring-1 ring-emerald-400'
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <span className="text-xs">⚡ Sẵn Giao</span>
                      <span className="text-[9px] text-emerald-600/80 font-normal">Có sẵn (15p)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setFulfillmentType('NONE')}
                      className={`px-2 py-2 rounded-lg text-xs font-semibold flex flex-col items-center gap-0.5 border transition-all cursor-pointer ${
                        fulfillmentType === 'NONE'
                          ? 'bg-slate-200 border-slate-300 text-slate-800 shadow-xs ring-1 ring-slate-400'
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <span className="text-xs">Ẩn nhãn</span>
                      <span className="text-[9px] text-slate-400 font-normal">Không gắn tag</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                {/* Meaning */}
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">Ý Nghĩa &amp; Thông Điệp Thiết Kế</label>
                  <input
                    type="text"
                    placeholder="Ví dụ: Mang lại may mắn, phát tài phát lộc..."
                    value={meaning}
                    onChange={(e) => setMeaning(e.target.value)}
                    className="glass-input w-full text-xs py-2 px-3 rounded-xl border border-slate-200"
                  />
                </div>

                {/* Description */}
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">Mô Tả Chi Tiết Mẫu Hoa</label>
                  <textarea
                    rows={3}
                    placeholder="Mô tả kích thước hoa, xuất xứ hoa tươi nhập khẩu..."
                    value={desc}
                    onChange={(e) => setDesc(e.target.value)}
                    className="glass-input w-full text-xs py-2 px-3 rounded-xl border border-slate-200 leading-relaxed"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="glass-modal-footer border-t border-slate-100 bg-slate-50/80 px-5 sm:px-6 py-3.5 flex items-center justify-between">
            <span className="text-[11px] text-slate-500">
              * Mẫu hoa sẽ được đồng bộ ngay tức thì lên website bán lẻ và thanh dock.
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="btn-secondary text-xs py-2 px-4 rounded-xl cursor-pointer"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="btn-primary text-xs py-2 px-5 rounded-xl cursor-pointer shadow-md flex items-center gap-1.5"
              >
                <Save className="w-4 h-4" />
                <span>{isEditMode ? 'Lưu Thay Đổi' : 'Thêm Mẫu Hoa'}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
};

// Backward Compatibility Wrapper for AddProductModal
export interface AddProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddProduct: (product: FlowerProduct) => void;
  showToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const AddProductModal: React.FC<AddProductModalProps> = ({
  isOpen,
  onClose,
  onAddProduct,
  showToast
}) => {
  return (
    <ProductFormModal
      isOpen={isOpen}
      onClose={onClose}
      product={null}
      onSaveProduct={onAddProduct}
      showToast={showToast}
    />
  );
};

// 10B. BULK DISCOUNT EVENT MODAL (STORE-WIDE OR CATEGORY-WIDE SALES CAMPAIGN)
export interface BulkDiscountModalProps {
  isOpen: boolean;
  onClose: () => void;
  categories: FlowerCategory[];
  products: FlowerProduct[];
  onApplyDiscount: (percent: number, categoryId?: string, eventName?: string) => void;
  onRestorePrices: (categoryId?: string) => void;
  showToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const BulkDiscountModal: React.FC<BulkDiscountModalProps> = ({
  isOpen,
  onClose,
  categories,
  products,
  onApplyDiscount,
  onRestorePrices,
  showToast
}) => {
  const [eventName, setEventName] = useState('Đại Lễ Quốc Tế Phụ Nữ 8/3');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [discountPercent, setDiscountPercent] = useState<number>(15);
  const [showRestoreConfirm, setShowRestoreConfirm] = useState(false);

  // Hook must always be called unconditionally at top level
  useBodyScrollLock(isOpen);

  if (!isOpen) return null;

  // Count products in selected scope
  const targetProducts = selectedCategory === 'all'
    ? products
    : products.filter((p) => p.categoryId === selectedCategory);

  const discountedCount = targetProducts.filter((p) => p.originalPrice && p.originalPrice > p.price).length;

  const eventPresets = [
    { name: 'Đại Lễ Quốc Tế Phụ Nữ 8/3', percent: 15, tag: '8/3' },
    { name: 'Lễ Tình Nhân Valentine 14/2', percent: 10, tag: 'Valentine' },
    { name: 'Ngày Phụ Nữ Việt Nam 20/10', percent: 20, tag: '20/10' },
    { name: 'Tri Ân Ngày Nhà Giáo 20/11', percent: 15, tag: '20/11' },
    { name: 'Flash Sale Cuối Tuần Rực Rỡ', percent: 25, tag: 'Flash Sale' }
  ];

  const handleApply = () => {
    if (discountPercent <= 0) {
      showToast('Vui lòng chọn mức giảm giá lớn hơn 0%!', 'error');
      return;
    }
    onApplyDiscount(discountPercent, selectedCategory, eventName);
    onClose();
  };

  const handleRestore = () => {
    setShowRestoreConfirm(true);
  };

  const executeRestore = () => {
    onRestorePrices(selectedCategory);
    onClose();
  };

  return createPortal(
    <div className="glass-overlay z-[100000]" onClick={onClose}>
      <div
        className="glass-modal-content max-w-xl md:max-w-2xl rounded-[28px] sm:rounded-[36px] border border-white/80 bg-white shadow-2xl overflow-hidden flex flex-col max-h-[92dvh] sm:max-h-[88vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header căn giữa chuẩn Phototiinlove */}
        <div className="relative border-b border-slate-100 bg-gradient-to-r from-rose-50/70 via-amber-50/40 to-white px-5 sm:px-6 py-4 flex flex-col items-center text-center">
          <button
            onClick={onClose}
            className="absolute right-4 top-4 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            title="Đóng modal"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="w-11 h-11 rounded-2xl bg-amber-50 flex items-center justify-center font-bold mb-2 shadow-xs border border-white">
            <img src="/icons/clay/icon-pricing-3d.webp" alt="Giảm giá" className="w-7 h-7 object-contain" />
          </div>
          <h3 className="font-extrabold text-base sm:text-lg text-slate-900 tracking-tight">Sự Kiện Giảm Giá Đồng Loạt</h3>
          <p className="text-xs text-slate-500 mt-0.5">Giảm giá % theo dịp lễ cho toàn tiệm hoặc từng danh mục</p>
        </div>

        {/* Body - Tự động cuộn mượt mà trên mobile, không đẩy lẹm chân footer */}
        <div className="glass-modal-body space-y-4 text-xs">
          {/* Quick Event Presets */}
          <div className="space-y-1.5">
            <label className="font-bold text-slate-700 flex items-center gap-1.5">
              <img src="/icons/clay/icon-sparkles-3d.webp" alt="" className="w-3.5 h-3.5 object-contain" />
              <span>Dịp Lễ &amp; Sự Kiện Phổ Biến</span>
            </label>
            <div className="flex items-center gap-1.5 flex-wrap">
              {eventPresets.map((preset) => (
                <button
                  key={preset.name}
                  type="button"
                  onClick={() => {
                    setEventName(preset.name);
                    setDiscountPercent(preset.percent);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition-all cursor-pointer ${
                    eventName === preset.name
                      ? 'bg-rose-500 text-white shadow-xs'
                      : 'bg-slate-100 hover:bg-rose-50 text-slate-700 hover:text-rose-700'
                  }`}
                >
                  {preset.name} (-{preset.percent}%)
                </button>
              ))}
            </div>
          </div>

          {/* Event Name Input */}
          <div className="space-y-1">
            <label className="font-semibold text-slate-700 block">Tên Sự Kiện / Chiến Dịch</label>
            <input
              type="text"
              value={eventName}
              onChange={(e) => setEventName(e.target.value)}
              placeholder="Ví dụ: Tuần Lễ Hoa Tươi Yêu Thương..."
              className="glass-input w-full text-xs py-2 px-3 rounded-xl font-bold border border-slate-200"
            />
          </div>

          {/* Scope Select & Discount % */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="font-semibold text-slate-700 block">Phạm Vi Áp Dụng</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="glass-input w-full text-xs py-2 px-3 rounded-xl font-medium border border-slate-200"
              >
                <option value="all">🌸 Toàn bộ kho hoa tươi ({products.length} mẫu)</option>
                <option value="khai-truong">Hoa Khai Trương</option>
                <option value="sinh-nhat">Hoa Sinh Nhật</option>
                <option value="tinh-yeu">Hoa Tình Yêu</option>
                <option value="lan-ho-diep">Lan Hồ Điệp</option>
                <option value="cam-on">Hoa Cảm Ơn &amp; Chúc Mừng</option>
                <option value="chia-buon">Hoa Chia Buồn</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-slate-700 block">Mức Giảm Giá (%)</label>
              <div className="flex items-center gap-1.5">
                <input
                  type="number"
                  min={1}
                  max={90}
                  value={discountPercent}
                  onChange={(e) => setDiscountPercent(Number(e.target.value))}
                  className="glass-input w-20 text-xs py-2 px-2.5 rounded-xl font-mono font-bold text-center border border-slate-200 shrink-0"
                />
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-1 flex-1">
                  {[5, 10, 15, 20, 25, 30].map((pct) => (
                    <button
                      key={pct}
                      type="button"
                      onClick={() => setDiscountPercent(pct)}
                      className={`py-1.5 px-0.5 rounded-lg text-[10px] font-bold transition-all text-center cursor-pointer ${
                        discountPercent === pct
                          ? 'bg-rose-600 text-white shadow-xs'
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                      }`}
                    >
                      -{pct}%
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Impact preview info box */}
          <div className="p-3.5 rounded-2xl bg-gradient-to-br from-emerald-50/80 to-teal-50/50 border border-emerald-200/80 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-emerald-950">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Xem Trước Tác Động Sự Kiện</span>
              </span>
              <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full text-[11px]">
                {targetProducts.length} mẫu hoa áp dụng
              </span>
            </div>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              Hệ thống sẽ tự động lưu giá gốc hiện tại vào mục giá niêm yết, tính giá bán mới giảm <strong>{discountPercent}%</strong> và gắn huy hiệu <strong>-{discountPercent}%</strong> cho tất cả mẫu hoa được chọn.
            </p>
            {discountedCount > 0 && (
              <p className="text-[10px] text-amber-700 font-medium">
                ⚡ Hiện có {discountedCount} mẫu đang có giá giảm, sẽ được cập nhật theo tỷ lệ mới.
              </p>
            )}
          </div>
        </div>

        {/* Footer Actions - Cố định 100%, không bao giờ bị cắt chân nút */}
        <div className="glass-modal-footer border-t border-slate-100 bg-slate-50/90 px-3 sm:px-6 py-3 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 shrink-0">
          <button
            type="button"
            onClick={handleRestore}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-xl bg-slate-200/80 hover:bg-amber-100 text-slate-700 hover:text-amber-800 text-[11px] sm:text-xs font-bold transition-colors cursor-pointer"
            title="Khôi phục về giá niêm yết ban đầu"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Khôi Phục Giá Gốc</span>
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary text-[11px] sm:text-xs py-1.5 px-3 sm:py-2 sm:px-4 rounded-xl cursor-pointer"
            >
              Đóng
            </button>
            <button
              type="button"
              onClick={handleApply}
              className="btn-primary text-[11px] sm:text-xs py-1.5 px-3 sm:py-2 sm:px-4 rounded-xl cursor-pointer shadow-md flex items-center gap-1.5 bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white font-bold"
            >
              <img src="/icons/clay/icon-sparkles-3d.webp" alt="" className="w-3.5 h-3.5 object-contain" />
              <span>Áp Dụng Sự Kiện Giảm Giá</span>
            </button>
          </div>
        </div>
      </div>

      <ActionConfirmModal
        isOpen={showRestoreConfirm}
        onClose={() => setShowRestoreConfirm(false)}
        onConfirm={executeRestore}
        title="Khôi Phục Giá Niêm Yết"
        message={`Bạn có chắc muốn khôi phục giá gốc cho ${selectedCategory === 'all' ? 'toàn bộ kho hoa' : 'danh mục đã chọn'}? Toàn bộ mức giảm giá sự kiện sẽ được gỡ bỏ.`}
        confirmText="Khôi Phục Ngay"
        type="warning"
      />
    </div>,
    document.body
  );
};

// 11. CUSTOMER DETAIL & ORDER HISTORY MODAL
export interface CustomerDetailModalProps {
  customer: CustomerUser | null;
  onClose: () => void;
  orderHistory: Order[];
  formatPrice: (p: number) => string;
}

export const CustomerDetailModal: React.FC<CustomerDetailModalProps> = ({
  customer,
  onClose,
  orderHistory,
  formatPrice
}) => {
  if (!customer) return null;

  return createPortal(
    <div className="glass-overlay z-[100000]" onClick={onClose}>
      <div
        className="glass-modal-content max-w-2xl lg:max-w-4xl rounded-[28px] sm:rounded-[36px] border border-white/80 bg-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative border-b border-slate-100 bg-gradient-to-r from-purple-50/60 to-white px-5 sm:px-6 py-4 flex flex-col items-center text-center">
          <button
            onClick={onClose}
            className="absolute right-4 top-4 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            title="Đóng modal"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="w-11 h-11 rounded-2xl bg-emerald-50 flex items-center justify-center font-bold mb-2 shadow-xs border border-white">
            <img src="/icons/clay/icon-user-bright-3d.webp" alt="Khách hàng" className="w-7 h-7 object-contain" />
          </div>
          <h3 className="font-extrabold text-base sm:text-lg text-slate-900 tracking-tight">Chi Tiết Hồ Sơ Khách Hàng</h3>
          <p className="text-xs text-slate-500 mt-0.5">
            {customer.fullName} • <span className="font-mono">{customer.phone}</span>
          </p>
        </div>

        <div className="glass-modal-body space-y-4 text-xs">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-2xl bg-slate-50/80 border border-slate-200">
            <div>
              <span className="text-slate-500 block">Hạng thành viên:</span>
              <div className="font-bold text-purple-700 mt-0.5 text-sm">{customer.tier}</div>
            </div>
            <div>
              <span className="text-slate-500 block">Trạng thái xác thực:</span>
              <div className="font-bold text-emerald-700 mt-0.5 text-xs">
                {customer.isVerified ? 'Hội viên đã xác thực' : 'Thành viên thường'}
              </div>
            </div>
            <div>
              <span className="text-slate-500 block">Ví điểm tích lũy:</span>
              <div className="font-extrabold text-sm text-emerald-800 mt-0.5">
                {customer.points} điểm
              </div>
            </div>
            <div>
              <span className="text-slate-500 block">Tổng chi tiêu:</span>
              <div className="font-extrabold text-sm text-slate-900 mt-0.5">
                {formatPrice(customer.totalSpent)}
              </div>
            </div>
          </div>

          {/* Extra Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded-2xl bg-white border border-slate-200/90 space-y-1.5">
              <span className="text-slate-500 font-semibold block">Thông Tin Cá Nhân &amp; Liên Hệ</span>
              <div className="flex justify-between">
                <span className="text-slate-400">Email:</span>
                <span className="font-medium text-slate-800">{customer.email || 'Chưa cung cấp'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Ngày sinh:</span>
                <span className="font-medium text-slate-800">{customer.birthday || 'Chưa cung cấp'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Địa chỉ hiện tại:</span>
                <span className="font-medium text-slate-800 text-right max-w-[220px] truncate">{customer.address || 'Chưa cung cấp'}</span>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white border border-slate-200/90 space-y-1.5">
              <span className="text-slate-500 font-semibold block">Sở Thích &amp; Ghi Chú Florist</span>
              <div>
                <span className="text-slate-400">Hoa yêu thích: </span>
                <span className="font-medium text-purple-700">
                  {customer.favoriteFlowers?.length ? customer.favoriteFlowers.join(', ') : 'Chưa có'}
                </span>
              </div>
              <div>
                <span className="text-slate-400">Ghi chú florist: </span>
                <span className="font-medium text-slate-700">{customer.notes || 'Không có ghi chú'}</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-xs text-slate-800 mb-2 flex items-center justify-between">
              <span>Lịch Sử Mua Hàng ({orderHistory.length})</span>
              <span className="text-[11px] font-normal text-slate-400">Mới nhất lên đầu</span>
            </h4>
            <div className="space-y-2">
              {orderHistory.length === 0 ? (
                <div className="py-6 text-center text-slate-400 bg-slate-50 rounded-xl">Chưa có đơn hàng nào</div>
              ) : (
                orderHistory.map((ord) => (
                  <div
                    key={ord.id}
                    className="p-3 rounded-xl bg-slate-50/80 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-purple-800">#{ord.id}</span>
                        <span className="text-[11px] text-slate-500">• {ord.createdAt}</span>
                      </div>
                      <div className="text-[11px] text-slate-600">
                        Người nhận: <strong>{ord.recipientName}</strong> ({ord.recipientPhone}) - {ord.recipientAddress}
                      </div>
                    </div>
                    <div className="text-right sm:shrink-0">
                      <div className="font-bold text-slate-900">{formatPrice(ord.totalAmount)}</div>
                      <span className="text-[10px] font-semibold text-emerald-700 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200">
                        {ord.status}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="glass-modal-footer">
          <button
            type="button"
            onClick={onClose}
            className="btn-secondary text-xs py-2 px-4 rounded-xl cursor-pointer"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

// 12. ADJUST CUSTOMER POINTS MODAL (WITH EVENT PRESETS & IN-APP CONFIRMATION)
export interface AdjustPointsModalProps {
  customer: CustomerUser | null;
  onClose: () => void;
  onConfirm: (customerId: string, pointsDelta: number, reason: string) => void;
}

export const AdjustPointsModal: React.FC<AdjustPointsModalProps> = ({ customer, onClose, onConfirm }) => {
  useBodyScrollLock(Boolean(customer));
  const [delta, setDelta] = useState(50);
  const [reason, setReason] = useState('Tích lũy điểm thưởng đơn hoa tại quầy');
  const [selectedPreset, setSelectedPreset] = useState<string>('order-50');

  useEffect(() => {
    if (customer) {
      setDelta(50);
      setReason('Tích lũy điểm thưởng đơn hoa tại quầy');
      setSelectedPreset('order-50');
    }
  }, [customer]);

  if (!customer) return null;

  const presets = [
    { id: 'bday-100', label: '🎂 Sinh Nhật Khách', delta: 100, reason: 'Quà tặng sinh nhật khách hàng từ V&V Florielle' },
    { id: 'bday-200', label: '👑 Sinh Nhật VIP', delta: 200, reason: 'Quà tặng sinh nhật Hội viên VIP từ V&V Florielle' },
    { id: 'order-50', label: '📦 Đơn Hoa +50đ', delta: 50, reason: 'Tích lũy điểm thưởng đơn hoa tại quầy' },
    { id: 'order-100', label: '📦 Đơn Hoa +100đ', delta: 100, reason: 'Tích lũy điểm thưởng đơn hoa giá trị cao' },
    { id: 'welcome-30', label: '🌟 Hội Viên Mới', delta: 30, reason: 'Thưởng kích hoạt tài khoản hội viên mới' },
    { id: 'vip-150', label: '💎 Tri Ân Nâng Hạng', delta: 150, reason: 'Thưởng tri ân thăng hạng thành viên VIP' },
    { id: 'cs-50', label: '🌸 Bồi Hoàn Florist', delta: 50, reason: 'Điểm bồi hoàn chăm sóc dịch vụ hoa' },
  ];

  const handleSelectPreset = (p: typeof presets[0]) => {
    setSelectedPreset(p.id);
    setDelta(p.delta);
    setReason(p.reason);
  };

  const nextPoints = Math.max(0, customer.points + delta);

  return createPortal(
    <div className="glass-overlay z-[100000]" onClick={onClose}>
      <div
        className="glass-modal-content max-w-md rounded-[28px] sm:rounded-[36px] border border-white/80 bg-white shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="glass-modal-header border-b border-slate-100 px-5 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
              <img src="/icons/clay/icon-award-3d.webp" alt="" className="w-5 h-5 object-contain" />
            </div>
            <div>
              <h3 className="font-bold text-base text-slate-900">Cộng Điểm Thưởng / Sự Kiện</h3>
              <p className="text-[11px] text-slate-500">Khách hàng: <strong>{customer.fullName}</strong> ({customer.phone})</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-4 text-xs">
          {/* Quick Event Presets */}
          <div className="space-y-1.5">
            <label className="font-bold text-slate-700 flex items-center gap-1.5">
              <img src="/icons/clay/icon-sparkles-3d.webp" alt="" className="w-3.5 h-3.5 object-contain" />
              <span>Chọn nhanh theo Dịp &amp; Sự Kiện</span>
            </label>
            <div className="grid grid-cols-2 gap-2">
              {presets.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => handleSelectPreset(p)}
                  className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer ${
                    selectedPreset === p.id
                      ? 'border-purple-500 bg-purple-50/90 text-purple-900 font-bold ring-2 ring-purple-300/40 shadow-xs'
                      : 'border-slate-200 hover:border-purple-200 bg-slate-50/60 hover:bg-slate-100/70 text-slate-700'
                  }`}
                >
                  <div className="text-[11px] font-semibold">{p.label}</div>
                  <div className="text-[10px] text-purple-700 font-bold mt-0.5">+{p.delta} điểm</div>
                </button>
              ))}
            </div>
          </div>

          {/* Points Delta Input */}
          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100">
            <div>
              <label className="font-semibold text-slate-700 block mb-1">
                Số điểm điều chỉnh
              </label>
              <div className="relative">
                <input
                  type="number"
                  step={10}
                  value={delta}
                  onChange={(e) => {
                    setDelta(Number(e.target.value));
                    setSelectedPreset('custom');
                  }}
                  className="glass-input w-full text-base font-black font-mono py-2 rounded-xl text-purple-800"
                />
                <span className="absolute right-3 top-2.5 text-[11px] font-semibold text-slate-400">điểm</span>
              </div>
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">
                Điểm sau thay đổi
              </label>
              <div className="h-10 px-3 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between">
                <span className="text-[11px] text-emerald-700">{customer.points}đ ➔</span>
                <span className="text-base font-black text-emerald-800 font-mono">{nextPoints}đ</span>
              </div>
            </div>
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">Lý do điều chỉnh (Hiển thị cho khách)</label>
            <input
              type="text"
              value={reason}
              onChange={(e) => {
                setReason(e.target.value);
                setSelectedPreset('custom');
              }}
              className="glass-input w-full text-xs py-2 rounded-xl"
              placeholder="Nhập lý do cộng điểm..."
            />
          </div>

          {/* In-App Confirmation Card */}
          <div className="p-3 rounded-2xl bg-amber-50/90 border border-amber-200/90 text-amber-900 text-[11px] flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div>
              Xác nhận <strong>{delta >= 0 ? `cộng +${delta}` : `trừ ${delta}`} điểm</strong> cho khách hàng <strong>{customer.fullName}</strong>. Điểm số mới sẽ là <strong>{nextPoints} điểm</strong>.
            </div>
          </div>
        </div>

        <div className="glass-modal-footer bg-slate-50/70 border-t border-slate-100 px-5 py-3.5 flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="btn-secondary text-xs py-2 px-4 rounded-xl cursor-pointer"
          >
            Hủy Bỏ
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm(customer.id, delta, reason);
              onClose();
            }}
            className="btn-primary text-xs py-2 px-5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-bold shadow-md cursor-pointer flex items-center gap-1.5"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Xác Nhận Cộng Điểm</span>
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

// 13. EDIT CUSTOMER NOTES & FAVORITE FLOWERS MODAL
export interface EditCustomerNotesModalProps {
  customer: CustomerUser | null;
  onClose: () => void;
  onSave: (customerId: string, favoriteFlowers: string[], notes: string) => void;
}

export const EditCustomerNotesModal: React.FC<EditCustomerNotesModalProps> = ({
  customer,
  onClose,
  onSave
}) => {
  const [favFlowers, setFavFlowers] = useState(
    customer?.favoriteFlowers
      ? Array.isArray(customer.favoriteFlowers)
        ? customer.favoriteFlowers.join(', ')
        : customer.favoriteFlowers
      : ''
  );
  const [notes, setNotes] = useState(customer?.notes || '');

  if (!customer) return null;

  return createPortal(
    <div className="glass-overlay z-[100000]" onClick={onClose}>
      <div
        className="glass-modal-content max-w-md rounded-[28px] sm:rounded-[36px] border border-white/80 bg-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="glass-modal-header">
          <h3 className="font-bold text-base text-slate-900">Ghi Chú Sở Thích &amp; Florist</h3>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="glass-modal-body space-y-3.5 text-xs">
          <p className="text-slate-600">
            Khách hàng: <strong className="text-slate-800">{customer.fullName}</strong> ({customer.phone})
          </p>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">
              Hoa yêu thích / Tông màu mong muốn
            </label>
            <input
              type="text"
              value={favFlowers}
              onChange={(e) => setFavFlowers(e.target.value)}
              className="glass-input w-full text-xs py-2 rounded-xl"
              placeholder="Ví dụ: Hồng Ecuador pastel, Lan hồ điệp trắng, không thích hoa ly..."
            />
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">Ghi chú nội bộ cho florist</label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="glass-input w-full text-xs py-2 rounded-xl"
              placeholder="Ghi chú về thói quen đặt hoa, giờ giao hàng yêu thích, dịp tặng..."
            />
          </div>
        </div>

        <div className="glass-modal-footer">
          <button
            type="button"
            onClick={onClose}
            className="btn-secondary text-xs py-2 px-4 rounded-xl cursor-pointer"
          >
            Hủy
          </button>
          <button
            type="button"
            onClick={() => {
              onSave(
                customer.id,
                favFlowers.split(',').map((f) => f.trim()).filter(Boolean),
                notes.trim()
              );
              onClose();
            }}
            className="btn-primary text-xs py-2 px-4 rounded-xl cursor-pointer"
          >
            Lưu Ghi Chú
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

// 14. CUSTOMER FULL CRUD FORM MODAL (ADD NEW & FULL PROFILE EDIT)
export interface CustomerFormModalProps {
  isOpen: boolean;
  customerToEdit?: CustomerUser | null;
  onClose: () => void;
  onSave: (data: Partial<CustomerUser>, isNew?: boolean) => void;
  showToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const CustomerFormModal: React.FC<CustomerFormModalProps> = ({
  isOpen,
  customerToEdit,
  onClose,
  onSave,
  showToast
}) => {
  useBodyScrollLock(isOpen);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [tier, setTier] = useState<CustomerTier>('Thành viên mới');
  const [points, setPoints] = useState<number>(0);
  const [isVerified, setIsVerified] = useState<boolean>(true);
  const [status, setStatus] = useState<'ACTIVE' | 'BLOCKED' | 'DELETED'>('ACTIVE');
  const [notes, setNotes] = useState('');
  const [favoriteFlowers, setFavoriteFlowers] = useState('');
  const [tags, setTags] = useState('');

  useEffect(() => {
    if (customerToEdit) {
      setFullName(customerToEdit.fullName || '');
      setPhone(customerToEdit.phone || '');
      setEmail(customerToEdit.email || '');
      setAddress(customerToEdit.address || '');
      setTier(customerToEdit.tier || 'Thành viên mới');
      setPoints(customerToEdit.points ?? 0);
      setIsVerified(customerToEdit.isVerified ?? false);
      setStatus(customerToEdit.status || 'ACTIVE');
      setNotes(customerToEdit.notes || '');
      setFavoriteFlowers(
        Array.isArray(customerToEdit.favoriteFlowers)
          ? customerToEdit.favoriteFlowers.join(', ')
          : customerToEdit.favoriteFlowers || ''
      );
      setTags(customerToEdit.tags?.join(', ') || '');
    } else {
      setFullName('');
      setPhone('');
      setEmail('');
      setAddress('');
      setTier('Thành viên mới');
      setPoints(0);
      setIsVerified(true);
      setStatus('ACTIVE');
      setNotes('');
      setFavoriteFlowers('');
      setTags('');
    }
  }, [customerToEdit, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim()) {
      showToast('Vui lòng nhập họ tên và số điện thoại!', 'error');
      return;
    }

    const payload: Partial<CustomerUser> = {
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim() || undefined,
      address: address.trim() || undefined,
      tier,
      points,
      isVerified,
      status,
      notes: notes.trim() || undefined,
      favoriteFlowers: favoriteFlowers.split(',').map((f) => f.trim()).filter(Boolean),
      tags: tags.split(',').map((t) => t.trim()).filter(Boolean)
    };

    onSave(payload, !customerToEdit);
    onClose();
  };

  return createPortal(
    <div className="glass-overlay z-[100000]" onClick={onClose}>
      <div
        className="glass-modal-content max-w-lg md:max-w-xl rounded-[28px] sm:rounded-[36px] border border-white/80 bg-white shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative border-b border-slate-100 px-5 sm:px-6 py-4 flex flex-col items-center text-center">
          <button
            onClick={onClose}
            className="absolute right-4 top-4 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            title="Đóng modal"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="w-11 h-11 rounded-2xl bg-emerald-50 flex items-center justify-center font-bold mb-2 shadow-xs border border-white">
            <img src="/icons/clay/icon-user-bright-3d.webp" alt="Khách hàng" className="w-7 h-7 object-contain" />
          </div>
          <h3 className="font-extrabold text-base sm:text-lg text-slate-900 tracking-tight">
            {customerToEdit ? 'Chỉnh Sửa Hồ Sơ Khách Hàng' : 'Thêm Khách Hàng Thân Thiết Mới'}
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            {customerToEdit
              ? `Cập nhật thông tin chi tiết cho ${customerToEdit.fullName}`
              : 'Tạo tài khoản khách hàng mới phục vụ tại quầy hoặc qua điện thoại'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col flex-1 min-h-0">
          <div className="p-5 sm:p-6 space-y-3.5 text-xs overflow-y-auto max-h-[70vh] no-scrollbar">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Họ và tên khách hàng *</label>
                <input
                  type="text"
                  required
                  placeholder="Ví dụ: Nguyễn Thảo Ly"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="glass-input w-full text-xs py-2 rounded-xl font-medium"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Số điện thoại *</label>
                <input
                  type="tel"
                  required
                  placeholder="0912345678"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="glass-input w-full text-xs py-2 rounded-xl font-mono font-bold"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Email</label>
                <input
                  type="email"
                  placeholder="thaoly@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="glass-input w-full text-xs py-2 rounded-xl"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Hạng thành viên</label>
                <select
                  value={tier}
                  onChange={(e) => setTier(e.target.value as CustomerTier)}
                  className="glass-input w-full text-xs py-2 rounded-xl font-semibold text-purple-800"
                >
                  <option value="Thành viên mới">Thành viên mới</option>
                  <option value="Bạc">Hội viên Bạc</option>
                  <option value="Vàng">Hội viên Vàng</option>
                  <option value="Kim Cương">Hội viên Kim Cương</option>
                </select>
              </div>
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">Địa chỉ nhận hoa mặc định</label>
              <input
                type="text"
                placeholder="Số nhà, ngõ, tên đường, quận/huyện..."
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="glass-input w-full text-xs py-2 rounded-xl"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Điểm tích lũy</label>
                <input
                  type="number"
                  min={0}
                  value={points}
                  onChange={(e) => setPoints(Math.max(0, Number(e.target.value)))}
                  className="glass-input w-full text-xs py-2 rounded-xl font-mono font-bold text-emerald-800"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Xác thực hội viên</label>
                <select
                  value={isVerified ? 'true' : 'false'}
                  onChange={(e) => setIsVerified(e.target.value === 'true')}
                  className="glass-input w-full text-xs py-2 rounded-xl font-medium"
                >
                  <option value="true">Đã xác thực (100% điểm)</option>
                  <option value="false">Thường (70% điểm)</option>
                </select>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Trạng thái tài khoản</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as 'ACTIVE' | 'BLOCKED')}
                  className={`glass-input w-full text-xs py-2 rounded-xl font-semibold ${
                    status === 'ACTIVE' ? 'text-emerald-800' : 'text-rose-800'
                  }`}
                >
                  <option value="ACTIVE">Hoạt động bình thường</option>
                  <option value="BLOCKED">Tạm khóa tài khoản</option>
                </select>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="font-semibold text-slate-700 block">
                  Nhãn phong cách / Gu khách hàng (CRM Tags)
                </label>
                <span className="text-[10px] text-slate-400">Cách nhau bằng dấu phẩy</span>
              </div>
              <input
                type="text"
                placeholder="VD: VIP Doanh Nghiệp, Thích Hoa Hồng, Tone Pastel, Khách Quen..."
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                className="glass-input w-full text-xs py-2 rounded-xl"
              />
              <div className="flex flex-wrap gap-1 mt-1.5">
                {['VIP Doanh Nghiệp', 'Khách Quen', 'Thích Hoa Hồng', 'Tone Pastel', 'Thích Tặng Giấu Tên', 'Khai Trương Thường Xuyên'].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      const cur = tags.split(',').map((s) => s.trim()).filter(Boolean);
                      if (!cur.includes(preset)) {
                        setTags(cur.concat(preset).join(', '));
                      }
                    }}
                    className="text-[9.5px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 hover:bg-purple-100 text-slate-700 hover:text-purple-800 transition-colors cursor-pointer border border-slate-200"
                  >
                    + {preset}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">Mẫu hoa / Tông màu yêu thích</label>
              <input
                type="text"
                placeholder="Hồng pastel, Baby trắng, Hướng dương..."
                value={favoriteFlowers}
                onChange={(e) => setFavoriteFlowers(e.target.value)}
                className="glass-input w-full text-xs py-2 rounded-xl"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">Ghi chú florist nội bộ</label>
              <textarea
                rows={2}
                placeholder="Thói quen đặt hoa, lưu ý khi giao, yêu cầu đặc biệt..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="glass-input w-full text-xs py-2 rounded-xl"
              />
            </div>
          </div>

          <div className="glass-modal-footer bg-slate-50/70 border-t border-slate-100 px-5 py-3.5 flex items-center justify-between">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary text-xs py-2 px-4 rounded-xl cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="btn-primary text-xs py-2 px-5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-bold shadow-md cursor-pointer flex items-center gap-1.5"
            >
              <Save className="w-4 h-4" />
              <span>{customerToEdit ? 'Lưu Thay Đổi' : 'Tạo Khách Hàng'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
};

