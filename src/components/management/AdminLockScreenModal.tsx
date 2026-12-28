import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { useBodyScrollLock } from '../../utils/scrollLock';
import { Lock, KeyRound, ShieldAlert, LogOut, CheckCircle2, ShieldCheck, Eye, EyeOff } from 'lucide-react';

export const AdminLockScreenModal: React.FC = () => {
  const { isSessionLocked, isAdmin, unlockSessionWithPin, logoutAdmin, activeAdminUser } = useStore();
  const [pinInput, setPinInput] = useState('');
  const [showPin, setShowPin] = useState(false);

  useBodyScrollLock(isSessionLocked && isAdmin);

  if (!isSessionLocked || !isAdmin) return null;

  const handleUnlockSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pinInput.trim()) return;
    const success = unlockSessionWithPin(pinInput.trim());
    if (success) {
      setPinInput('');
    }
  };

  const isSuperAdmin = activeAdminUser === 'admin';

  return (
    <div className="fixed inset-0 z-[1000000] flex items-center justify-center p-3 sm:p-5 bg-slate-900/25 backdrop-blur-md select-none animate-in fade-in duration-300">
      <div className="max-w-md w-full bg-white/95 rounded-[32px] p-6 sm:p-8 shadow-[0_25px_70px_rgba(15,23,42,0.18)] border-2 border-emerald-300/90 text-center space-y-5 animate-in zoom-in-95 duration-200">
        <div className="relative mx-auto w-20 h-20">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-amber-50 via-white to-orange-50 flex items-center justify-center shadow-xl border border-white">
            <img src="/icons/clay/icon-lock-3d.webp" alt="Tạm khóa" className="w-12 h-12 object-contain" />
          </div>
          <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-md border border-emerald-200">
            <img src="/icons/clay/icon-shield-3d.webp" alt="Bảo mật" className="w-5 h-5 object-contain" />
          </div>
        </div>

        <div>
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
            Phiên Quản Trị Đang Tạm Khóa ({isSuperAdmin ? 'Super Admin' : 'Chủ Tiệm'})
          </h2>
          <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
            Phiên làm việc đã tạm khóa để bảo vệ an toàn dữ liệu.
          </p>
        </div>

        <form onSubmit={handleUnlockSubmit} className="space-y-4 text-xs text-left">
          <div>
            <label className="font-bold text-slate-700 block mb-1.5">
              Nhập Mã PIN Quản Trị Để Mở Khóa *
            </label>
            <div className="relative">
              <input
                type={showPin ? 'text' : 'password'}
                autoFocus
                required
                maxLength={8}
                placeholder="••••••••"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                className="glass-input w-full text-center font-mono tracking-widest text-base py-3 pl-10 pr-12 rounded-2xl border-2 border-emerald-300 focus:border-purple-600 focus:ring-4 focus:ring-purple-100 transition-all shadow-inner"
              />
              <img src="/icons/2d-clean/icon-key-2d.webp" alt="" className="w-5 h-5 object-contain absolute left-3.5 top-3.5 pointer-events-none" />
              <button
                type="button"
                onClick={() => setShowPin(!showPin)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-emerald-700 cursor-pointer p-1 rounded"
                title={showPin ? 'Ẩn mã PIN' : 'Hiện mã PIN'}
              >
                {showPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            <span className="text-[10px] text-slate-400 block mt-1 text-center">
              Nhập mã PIN để tiếp tục làm việc ngay
            </span>
          </div>

          <div className="pt-2 space-y-2">
            <button
              type="submit"
              className="w-full btn-primary text-xs py-3 rounded-2xl bg-purple-700 hover:bg-purple-800 font-bold shadow-lg shadow-purple-600/25 cursor-pointer flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Mở Khóa Phiên Làm Việc</span>
            </button>

            <button
              type="button"
              onClick={logoutAdmin}
              className="w-full py-2.5 rounded-2xl text-xs text-slate-500 hover:text-rose-600 hover:bg-rose-50 font-semibold cursor-pointer transition-colors flex items-center justify-center gap-1.5"
            >
              <LogOut className="w-4 h-4" />
              <span>Đăng Xuất Quản Trị</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
