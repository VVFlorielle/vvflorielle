import React from 'react';
import { useStore } from '../../context/StoreContext';

export const StoreCommitmentSection: React.FC = () => {
  const { featureFlags } = useStore();
  const isCatalogue = !featureFlags.canUseCart;

  return (
    <section className="container">
      <div className="glass-panel p-8 bg-gradient-to-r from-emerald-50/70 via-white/80 to-emerald-50/70 dark:from-[#161b22]/65 dark:via-[#1a2029]/60 dark:to-[#13181f]/70 rounded-[32px] border border-white/80 dark:border-white/15 dark:shadow-[0_22px_55px_-15px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.20)]">
        <div className="text-center max-w-xl mx-auto mb-8">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            {isCatalogue ? 'Giá Trị Nghệ Thuật Tại V&V Florielle' : 'Quy Trình Phục Vụ Tại V&V Florielle'}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Chuyên nghiệp, tinh tế và tận tâm trong từng cánh hoa
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4 text-xs">
          <div className="p-3 sm:p-4 rounded-2xl bg-white/90 dark:bg-[#262e38]/80 border border-slate-200/60 dark:border-white/15 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] shadow-2xs space-y-1.5 flex flex-col justify-between">
            <div className="space-y-1.5">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-emerald-100 dark:bg-emerald-900/70 text-emerald-800 dark:text-emerald-200 font-bold flex items-center justify-center text-xs sm:text-sm shadow-xs">
                1
              </div>
              <h4 className="font-bold text-xs sm:text-sm text-slate-800 dark:text-white">Chọn mẫu hoa</h4>
              <p className="text-slate-500 dark:text-slate-300 text-[10.5px] sm:text-[11px] leading-relaxed">
                Khám phá bộ sưu tập mẫu có sẵn hoặc thiết kế theo tone màu riêng của bạn.
              </p>
            </div>
          </div>

          <div className="p-3 sm:p-4 rounded-2xl bg-white/90 dark:bg-[#262e38]/80 border border-slate-200/60 dark:border-white/15 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] shadow-2xs space-y-1.5 flex flex-col justify-between">
            <div className="space-y-1.5">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-emerald-100 dark:bg-emerald-900/70 text-emerald-800 dark:text-emerald-200 font-bold flex items-center justify-center text-xs sm:text-sm shadow-xs">
                2
              </div>
              <h4 className="font-bold text-xs sm:text-sm text-slate-800 dark:text-white">Cắm hoa &amp; In thiệp</h4>
              <p className="text-slate-500 dark:text-slate-300 text-[10.5px] sm:text-[11px] leading-relaxed">
                Florist cắm hoa tươi và thiết kế thiệp/băng rôn chúc mừng sang trọng.
              </p>
            </div>
          </div>

          <div className="p-3 sm:p-4 rounded-2xl bg-white/90 dark:bg-[#262e38]/80 border border-slate-200/60 dark:border-white/15 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] shadow-2xs space-y-1.5 flex flex-col justify-between">
            <div className="space-y-1.5">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-emerald-100 dark:bg-emerald-900/70 text-emerald-800 dark:text-emerald-200 font-bold flex items-center justify-center text-xs sm:text-sm shadow-xs">
                3
              </div>
              <h4 className="font-bold text-xs sm:text-sm text-slate-800 dark:text-white">Ảnh mẫu thực tế</h4>
              <p className="text-slate-500 dark:text-slate-300 text-[10.5px] sm:text-[11px] leading-relaxed">
                {isCatalogue
                  ? 'Hình ảnh chụp thật 100% mẫu hoa thực tế giúp bạn dễ dàng chọn mẫu ưng ý.'
                  : 'Chụp ảnh hoa gửi Zalo cho bạn duyệt trước khi giao đi.'}
              </p>
            </div>
          </div>

          <div className="p-3 sm:p-4 rounded-2xl bg-white/90 dark:bg-[#262e38]/80 border border-slate-200/60 dark:border-white/15 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] shadow-2xs space-y-1.5 flex flex-col justify-between">
            <div className="space-y-1.5">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-emerald-100 dark:bg-emerald-900/70 text-emerald-800 dark:text-emerald-200 font-bold flex items-center justify-center text-xs sm:text-sm shadow-xs">
                4
              </div>
              <h4 className="font-bold text-xs sm:text-sm text-slate-800 dark:text-white">
                {isCatalogue ? 'Lưu Bộ sưu tập' : 'Giao hoa tận tay'}
              </h4>
              <p className="text-slate-500 dark:text-slate-300 text-[10.5px] sm:text-[11px] leading-relaxed">
                {isCatalogue
                  ? 'Lưu mẫu yêu thích vào Bộ sưu tập cá nhân hoặc liên hệ tư vấn qua Zalo/Hotline.'
                  : 'Giao đúng giờ hẹn, lịch sự và gửi thông báo hoàn thành đơn.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
