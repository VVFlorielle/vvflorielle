import React, { useState } from 'react';

interface FlowerCareModalProps {
  onClose: () => void;
}

export const FlowerCareModal: React.FC<FlowerCareModalProps> = ({ onClose }) => {
  const [careTab, setCareTab] = useState<'tips' | 'meaning' | 'occasions'>('tips');

  return (
    <div className="space-y-4">
      <div className="text-center space-y-1.5 px-8">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-50/90 via-white to-amber-50/80 dark:from-emerald-950/80 dark:via-[#142d26] dark:to-amber-950/70 mx-auto flex items-center justify-center mb-1.5 border border-white dark:border-emerald-400/25 shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.95),0_4px_12px_rgba(5,150,105,0.12)] shrink-0">
          <img src="/icons/clay/icon-book-open-3d.webp" alt="Cẩm nang chăm hoa" className="w-8 h-8 object-contain" />
        </div>
        <h3 className="font-extrabold text-lg sm:text-xl text-slate-900 dark:text-white">
          Thư Viện Cẩm Nang Chăm Sóc &amp; Ý Nghĩa Hoa
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
          Kinh nghiệm chăm sóc và giữ hoa tươi lâu từ V&amp;V Florielle Hà Nội
        </p>
      </div>

      {/* Tabs Switcher */}
      <div className="flex p-1 bg-slate-100/90 dark:bg-[#091714]/90 rounded-2xl border border-white dark:border-white/15 max-w-md mx-auto">
        <button
          type="button"
          onClick={() => setCareTab('tips')}
          className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            careTab === 'tips' ? 'bg-white dark:bg-emerald-700/90 text-emerald-800 dark:text-white shadow-sm' : 'text-slate-500 dark:text-slate-300 hover:text-slate-800 dark:hover:text-white'
          }`}
        >
          Giữ Hoa Tươi 7 Ngày
        </button>
        <button
          type="button"
          onClick={() => setCareTab('meaning')}
          className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            careTab === 'meaning' ? 'bg-white dark:bg-emerald-700/90 text-emerald-800 dark:text-white shadow-sm' : 'text-slate-500 dark:text-slate-300 hover:text-slate-800 dark:hover:text-white'
          }`}
        >
          Ý Nghĩa Loài Hoa
        </button>
        <button
          type="button"
          onClick={() => setCareTab('occasions')}
          className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            careTab === 'occasions' ? 'bg-white dark:bg-emerald-700/90 text-emerald-800 dark:text-white shadow-sm' : 'text-slate-500 dark:text-slate-300 hover:text-slate-800 dark:hover:text-white'
          }`}
        >
          Chọn Theo Dịp
        </button>
      </div>

      {/* Tab 1: Tips Chăm Sóc Hoa */}
      {careTab === 'tips' && (
        <div className="space-y-2.5">
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
            <div className="w-9 h-9 flex items-center justify-center shrink-0">
              <img src="/icons/2d-clean/icon-scissors-2d.webp" alt="Cắt vát gốc" className="w-7 h-7 object-contain" />
            </div>
            <div className="text-xs text-slate-700 space-y-0.5">
              <strong className="text-slate-900 block">1. Cắt vát gốc 45 độ trước khi cắm:</strong>
              <p className="text-slate-500 leading-relaxed">
                Dùng kéo thật sắc cắt chéo gốc hoa 45 độ dưới dòng nước để mở rộng tiết diện hút nước và ngăn bọt khí tràn vào cuống hoa.
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
            <div className="w-9 h-9 flex items-center justify-center shrink-0">
              <img src="/icons/2d-clean/icon-droplet-2d.webp" alt="Thay nước sạch" className="w-7 h-7 object-contain" />
            </div>
            <div className="text-xs text-slate-700 space-y-0.5">
              <strong className="text-slate-900 block">2. Thay nước sạch mỗi sáng:</strong>
              <p className="text-slate-500 leading-relaxed">
                Rửa sạch bình trước khi thay nước mới. Thêm 1/2 gói dưỡng hoa V&amp;V tặng kèm hoặc 1 vài giọt nước cốt chanh để diệt khuẩn nước cắm.
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
            <div className="w-9 h-9 flex items-center justify-center shrink-0">
              <img src="/icons/2d-clean/icon-sun-2d.webp" alt="Vị trí trưng hoa" className="w-7 h-7 object-contain" />
            </div>
            <div className="text-xs text-slate-700 space-y-0.5">
              <strong className="text-slate-900 block">3. Vị trí trưng hoa lý tưởng:</strong>
              <p className="text-slate-500 leading-relaxed">
                Đặt bình hoa nơi thoáng mát (nhiệt độ 20 - 24°C). Tránh gió quạt/máy lạnh thổi trực diện và tránh ánh nắng gay gắt qua cửa kính.
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
            <div className="w-9 h-9 flex items-center justify-center shrink-0">
              <img src="/icons/2d-clean/icon-check-circle-2d.webp" alt="Chăm sóc lẵng xốp" className="w-7 h-7 object-contain" />
            </div>
            <div className="text-xs text-slate-700 space-y-0.5">
              <strong className="text-slate-900 block">4. Chăm sóc lẵng xốp / giỏ hoa:</strong>
              <p className="text-slate-500 leading-relaxed">
                Châm thêm 100ml - 150ml nước mát vào tâm miếng xốp cắm mỗi ngày. Phun sương nhẹ lên cánh hoa vào sáng sớm để hoa tươi lâu 5 - 7 ngày.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Ý Nghĩa Loài Hoa */}
      {careTab === 'meaning' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div className="p-3 rounded-2xl bg-rose-50/70 border border-rose-200/80 space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-xs text-rose-900">
              <img src="/icons/clay/icon-heart-clay-3d.webp" alt="" className="w-4 h-4 object-contain shrink-0" />
              <span>Hoa Hồng Ohara / Juliet</span>
            </div>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              Biểu tượng tình yêu ngọt ngào, vẻ đẹp quý phái kiêu sa và sự trân trọng tuyệt đối dành cho người phụ nữ đặc biệt.
            </p>
          </div>

          <div className="p-3 rounded-2xl bg-amber-50/70 border border-amber-200/80 space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-xs text-amber-900">
              <img src="/icons/2d-clean/icon-sun-2d.webp" alt="" className="w-4 h-4 object-contain shrink-0" />
              <span>Hoa Hướng Dương Tuyển Chọn</span>
            </div>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              Niềm tin mãnh liệt, năng lượng tích cực rực rỡ và lời chúc tương lai tươi sáng, thịnh vượng bền vững.
            </p>
          </div>

          <div className="p-3 rounded-2xl bg-sky-50/70 border border-sky-200/80 space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-xs text-sky-900">
              <img src="/icons/clay/icon-sparkles-3d.webp" alt="" className="w-3.5 h-3.5 object-contain" />
              <span>Hoa Cẩm Tú Cầu</span>
            </div>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              Lời cảm ơn chân thành, sự thấu hiểu sâu sắc và tấm lòng bao dung gắn kết.
            </p>
          </div>

          <div className="p-3 rounded-2xl bg-teal-50/70 border border-teal-200/80 space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-xs text-teal-900">
              <img src="/icons/2d-clean/icon-droplet-2d.webp" alt="" className="w-4 h-4 object-contain shrink-0" />
              <span>Hoa Baby Trắng</span>
            </div>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              Tình yêu thuần khiết ngây thơ, sự tinh khôi và vẻ đẹp mong manh rung động lòng người.
            </p>
          </div>

          <div className="p-3 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 space-y-1 sm:col-span-2">
            <div className="flex items-center gap-1.5 font-bold text-xs text-emerald-900">
              <img src="/icons/clay/icon-shield-3d.webp" alt="" className="w-3.5 h-3.5 object-contain" />
              <span>Lan Hồ Điệp Hoàng Gia</span>
            </div>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              Đại diện cho tài lộc, vượng khí dồi dào, sự trường thọ và đẳng cấp vương giả.
            </p>
          </div>
        </div>
      )}

      {/* Tab 3: Chọn Hoa Theo Dịp */}
      {careTab === 'occasions' && (
        <div className="space-y-2.5 text-xs text-slate-700">
          <div className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-1">
            <strong className="text-slate-900 font-bold flex items-center gap-1.5">
              <img src="/icons/clay/icon-gift-3d.webp" alt="" className="w-4 h-4 object-contain shrink-0" />
              <span>Sinh Nhật Bạn Bè / Người Thân:</span>
            </strong>
            <p className="text-slate-500">
              Ưu tiên tone màu pastel tươi tắn (hồng cam, vàng kem, tím nhạt) với hoa hồng, tulip, cẩm tú cầu mang lại niềm vui rộn rã.
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-1">
            <strong className="text-slate-900 font-bold flex items-center gap-1.5">
              <img src="/icons/clay/icon-store-3d.webp" alt="" className="w-4 h-4 object-contain shrink-0" />
              <span>Khai Trương Doanh Nghiệp / Cửa Hàng:</span>
            </strong>
            <p className="text-slate-500">
              Chọn lẵng hoa hoặc kệ hoa màu sắc rực rỡ (đỏ may mắn, vàng kim tài lộc, cam phát đạt) như hướng dương, hồng đỏ, lan hồ điệp.
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-1">
            <strong className="text-slate-900 font-bold flex items-center gap-1.5">
              <img src="/icons/clay/icon-heart-clay-3d.webp" alt="" className="w-4 h-4 object-contain shrink-0" />
              <span>Cầu Hôn / Kỷ Niệm Tình Yêu:</span>
            </strong>
            <p className="text-slate-500">
              Bó hoa hồng đỏ nhung kích thước lớn (9 bông, 19 bông hoặc 99 bông) kết hợp hoa baby tạo không gian lãng mạn rung động trái tim.
            </p>
          </div>
        </div>
      )}

      <div className="flex justify-center pt-1">
        <button
          type="button"
          onClick={onClose}
          className="px-7 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs shadow-md transition-all cursor-pointer w-fit"
        >
          Đã Hiểu &amp; Đóng
        </button>
      </div>
    </div>
  );
};
