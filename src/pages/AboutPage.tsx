import React from 'react';
import { useStore } from '../context/StoreContext';
import {
  Flower2,
  Sparkles,
  Heart,
  ShieldCheck,
  Truck,
  Award,
  CheckCircle2,
  Clock,
  MapPin,
  PhoneCall,
  Camera,
  Home,
  ChevronRight
} from 'lucide-react';

export const AboutPage: React.FC = () => {
  const { settings, setCurrentView, featureFlags } = useStore();
  const displayAddress = settings.address || '105 Doãn Kế Thiện, Phú Diễn, Hà Nội';

  return (
    <div className="container pt-2 sm:pt-3 pb-3 space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* 1. HERO BANNER */}
      <div className="rounded-[36px] p-6 sm:p-10 bg-gradient-to-br from-emerald-50/95 via-white/95 to-rose-50/80 border border-emerald-200/80 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-400/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-10 w-64 h-64 bg-rose-400/10 rounded-full blur-2xl pointer-events-none" />

        {/* 1. Breadcrumb: Sát gọn gần mép viền khung phía trên bên trái (Chuẩn Image 2) */}
        <div className="relative z-10 flex items-center justify-start gap-2 text-xs font-semibold text-emerald-800 mb-4 sm:mb-6">
          <button
            onClick={() => setCurrentView('store')}
            className="hover:underline flex items-center gap-1.5 text-slate-500 hover:text-emerald-700 transition-colors cursor-pointer"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Trang chủ</span>
          </button>
          <span className="text-slate-300">/</span>
          <span className="text-emerald-900 font-bold">Về V&V Florielle</span>
        </div>

        <div className="relative z-10 max-w-3xl mx-auto space-y-3.5 text-center flex flex-col items-center">
          <span className="inline-flex items-center justify-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-black tracking-wider uppercase mx-auto">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            Nghệ Thuật Trao Gửi Yêu Thương
          </span>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-emerald-950 tracking-tight leading-tight text-center">
            {featureFlags.canUseCart ? 'Tiệm Hoa Nghệ Thuật & Thiết Kế Hoa' : 'Nghệ Thuật & Thiết Kế Hoa'} <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-700 to-teal-600">
              V&V Florielle
            </span>
          </h1>

          <p className="text-xs sm:text-base text-slate-600 leading-relaxed text-center max-w-2xl mx-auto">
            Tại khu vực <strong className="text-slate-900">{displayAddress}</strong>, {settings.name} là góc làm hoa thủ công nhỏ gọn và chỉn chu. Mỗi bó hoa đều được tự tay chọn lọc, phối màu tỉ mỉ để gửi trọn tâm ý của bạn trong những dịp quan trọng.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => setCurrentView('catalog')}
              className="px-6 py-3 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-xs shadow-lg shadow-emerald-700/25 transition-all cursor-pointer"
            >
              Khám Phá Các Mẫu Hoa →
            </button>
            <button
              onClick={() => setCurrentView('contact')}
              className="px-6 py-3 rounded-2xl bg-white hover:bg-emerald-50 text-emerald-800 font-extrabold text-xs border border-emerald-300 shadow-sm transition-all cursor-pointer"
            >
              Liên Hệ Tư Vấn
            </button>
          </div>
        </div>
      </div>

      {/* 2. CÂU CHUYỆN THƯƠNG HIỆU & SỨ MỆNH */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-panel p-6 sm:p-8 rounded-[32px] border border-emerald-200/70 shadow-sm space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-100/85 via-white to-rose-50/75 flex items-center justify-center border border-white/95 shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.95),0_4px_12px_rgba(5,150,105,0.12)]">
            <img src="/icons/2d/icon-quality-flower-2d.webp" alt="Câu chuyện V&V Florielle" className="w-8 h-8 object-contain" />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Câu Chuyện Của V&V Florielle</h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Khởi nguồn từ niềm yêu thích hoa lá và làm đồ thủ công tỉ mỉ, V&V Florielle được xây dựng như một {featureFlags.canUseCart ? 'tiệm hoa nhỏ gọn' : 'góc hoa thủ công nhỏ gọn'} tại Hà Nội — nơi mỗi mẫu hoa được chăm chút cẩn thận theo đúng câu chuyện và mong muốn của người tặng.
          </p>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Dù là một bó hoa mừng sinh nhật giản dị, lẵng hoa khai trương trang nhã hay bó hoa cưới tinh khôi trong ngày trọng đại, từng bông hoa, giấy gói và dải ruy băng đều được lựa chọn và phối màu hài hòa.
          </p>
        </div>

        <div className="glass-panel p-6 sm:p-8 rounded-[32px] border border-emerald-200/70 shadow-sm space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center shadow-md">
            <Heart className="w-6 h-6" />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Tâm Huyết &amp; Giá Trị Cốt Lõi</h2>
          <div className="space-y-3 pt-1">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-xs text-slate-800">Hoa Tuyển Chọn Đa Dạng (Hoa Tươi • Hoa Sáp • Hoa Lụa)</h4>
                <p className="text-[11px] text-slate-500">Đa dạng lựa chọn từ hoa tươi chọn mới mỗi sáng tại Hà Nội, hoa sáp thơm lưu hương bền lâu đến các mẫu hoa lụa tinh tế dễ bảo quản.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-xs text-slate-800">Cá Nhân Hóa Trải Nghiệm</h4>
                <p className="text-[11px] text-slate-500">Mỗi thiết kế đều được tư vấn theo tính cách người nhận, phong thủy bản mệnh và ngân sách của bạn.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-xs text-slate-800">Tận Tâm Hỗ Trợ 24/7</h4>
                <p className="text-[11px] text-slate-500">
                  {featureFlags.canUseCart
                    ? 'Florist chụp ảnh thành phẩm gửi qua Zalo cho bạn duyệt ưng ý 100% trước khi shipper xuất phát.'
                    : 'Florist luôn sẵn sàng tư vấn tone màu, ý nghĩa loài hoa và phối mẫu phù hợp với từng dịp.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. 4 CAM KẾT VÀNG TẠI V&V FLORIELLE */}
      <div>
        <div className="text-center max-w-xl mx-auto mb-6 space-y-1">
          <span className="text-xs font-bold text-emerald-700 uppercase tracking-widest">Tiêu Chuẩn Chất Lượng</span>
          <h3 className="text-xl sm:text-3xl font-black text-slate-900">4 Cam Kết Vàng Với Khách Hàng</h3>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
          <div className="glass-card p-3.5 sm:p-5 rounded-2xl sm:rounded-3xl border border-white/80 shadow-sm text-center space-y-1.5 sm:space-y-2">
            <div className="w-11 h-11 sm:w-13 sm:h-13 rounded-xl sm:rounded-2xl bg-gradient-to-br from-amber-100/85 via-white to-emerald-50/75 mx-auto flex items-center justify-center border border-white/95 shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.95),0_4px_12px_rgba(245,158,11,0.12)]">
              <img src="/icons/2d/icon-services-2d.webp" alt="Chất lượng thượng hạng" className="w-7 h-7 sm:w-8 sm:h-8 object-contain" />
            </div>
            <h4 className="font-bold text-xs sm:text-sm text-slate-900">Chất Lượng Thượng Hạng</h4>
            <p className="text-[10px] sm:text-[11px] text-slate-500 leading-relaxed">
              Tuyển chọn hoa tươi cánh dày nở chuẩn 3 - 7 ngày, hoa sáp thơm & hoa lụa cao cấp tỉ mỉ từng chi tiết.
            </p>
          </div>

          <div className="glass-card p-3.5 sm:p-5 rounded-2xl sm:rounded-3xl border border-white/80 shadow-sm text-center space-y-1.5 sm:space-y-2">
            <div className="w-11 h-11 sm:w-13 sm:h-13 rounded-xl sm:rounded-2xl bg-gradient-to-br from-emerald-100/85 via-white to-teal-50/75 mx-auto flex items-center justify-center border border-white/95 shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.95),0_4px_12px_rgba(5,150,105,0.12)]">
              <img src="/icons/2d/icon-truck-florielle-2d.webp" alt="Mẫu hoa đa dạng" className="w-7 h-7 sm:w-8 sm:h-8 object-contain" />
            </div>
            <h4 className="font-bold text-xs sm:text-sm text-slate-900">
              {featureFlags.canUseCart ? 'Giao Hỏa Tốc Từ 15 Phút' : 'Mẫu Hoa Đa Dạng'}
            </h4>
            <p className="text-[10px] sm:text-[11px] text-slate-500 leading-relaxed">
              {featureFlags.canUseCart
                ? 'Điện hoa hỏa tốc chỉ từ 15P nội thành & 60P ngoại thành Hà Nội, bảo quản chuyên dụng không dập nát.'
                : 'Cập nhật liên tục các bộ sưu tập bó hoa, giỏ hoa, kệ hoa và lan hồ điệp phong cách hiện đại.'}
            </p>
          </div>

          <div className="glass-card p-3.5 sm:p-5 rounded-2xl sm:rounded-3xl border border-white/80 shadow-sm text-center space-y-1.5 sm:space-y-2">
            <div className="w-11 h-11 sm:w-13 sm:h-13 rounded-xl sm:rounded-2xl bg-gradient-to-br from-amber-100/85 via-white to-yellow-50/75 mx-auto flex items-center justify-center border border-white/95 shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.95),0_4px_12px_rgba(245,158,11,0.12)]">
              <img src="/icons/2d/icon-camera-2d.webp" alt="Hình ảnh thực tế" className="w-7 h-7 sm:w-8 sm:h-8 object-contain" />
            </div>
            <h4 className="font-bold text-xs sm:text-sm text-slate-900">
              {featureFlags.canUseCart ? 'Chụp Ảnh Duyệt Mẫu' : 'Hình Ảnh Thực Tế'}
            </h4>
            <p className="text-[10px] sm:text-[11px] text-slate-500 leading-relaxed">
              {featureFlags.canUseCart
                ? 'Chụp ảnh và quay video thành phẩm thực tế gửi qua Zalo trước khi giao đi.'
                : 'Hình ảnh chân thực giúp khách hàng dễ dàng lựa chọn tone màu và kiểu dáng phù hợp.'}
            </p>
          </div>

          <div className="glass-card p-3.5 sm:p-5 rounded-2xl sm:rounded-3xl border border-white/80 shadow-sm text-center space-y-1.5 sm:space-y-2">
            <div className="w-11 h-11 sm:w-13 sm:h-13 rounded-xl sm:rounded-2xl bg-gradient-to-br from-emerald-100/85 via-white to-rose-50/75 mx-auto flex items-center justify-center border border-white/95 shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.95),0_4px_12px_rgba(5,150,105,0.12)]">
              <img src="/icons/2d/icon-shield-2d.webp" alt="Tư vấn tận tâm" className="w-7 h-7 sm:w-8 sm:h-8 object-contain" />
            </div>
            <h4 className="font-bold text-xs sm:text-sm text-slate-900">
              {featureFlags.canUseCart ? 'Bảo Hành Đổi Mới 100%' : 'Tư Vấn Tận Tâm'}
            </h4>
            <p className="text-[10px] sm:text-[11px] text-slate-500 leading-relaxed">
              {featureFlags.canUseCart
                ? 'Đổi mới hoặc hoàn tiền ngay trong 2 giờ nếu hoa không tươi hoặc không đúng mẫu.'
                : 'Hỗ trợ gợi ý mẫu hoa ý nghĩa theo ngân sách và sự kiện thông qua Hotline & Zalo.'}
            </p>
          </div>
        </div>
      </div>

      {/* 4. KHU VỰC & LIÊN HỆ TIỆM */}
      <div className="rounded-[32px] p-6 sm:p-8 bg-gradient-to-br from-emerald-50/90 via-white/95 to-teal-50/90 border border-emerald-200/90 shadow-xl backdrop-blur-xl relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-6">
        <div className="space-y-2 max-w-lg text-center lg:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100/90 text-emerald-900 text-xs font-bold border border-emerald-300/80 shadow-2xs">
            <MapPin className="w-3.5 h-3.5 text-emerald-700" />
            <span>Thông Tin &amp; Khu Vực Hà Nội</span>
          </div>
          <h3 className="text-xl sm:text-3xl font-black tracking-tight text-emerald-950 font-serif">
            {displayAddress}
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            {featureFlags.canUseCart ? (
              <>
                Thời gian nhận hỗ trợ và làm hoa từ <strong className="text-emerald-900">{settings.openingHours || '07:30 - 22:00'}</strong> hàng ngày tại khu vực Hà Nội. Bạn có thể chọn mẫu trực tiếp hoặc nhắn Zalo để V&amp;V Florielle tư vấn cụ thể nhé!
              </>
            ) : (
              <>
                Thời gian hỗ trợ tư vấn từ <strong className="text-emerald-900">{settings.openingHours || '07:30 - 22:00'}</strong> hằng ngày tại khu vực Hà Nội. Bạn có thể lưu mẫu yêu thích vào Bộ sưu tập hoặc nhắn Zalo để được hỗ trợ chi tiết!
              </>
            )}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full lg:w-auto">
          <a
            href={`tel:${settings.hotline}`}
            className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-gradient-to-r from-emerald-700 via-emerald-600 to-teal-600 hover:from-emerald-800 hover:to-teal-700 text-white font-extrabold text-xs shadow-md shadow-emerald-700/20 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 border border-white/40 backdrop-blur-md cursor-pointer"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Gọi Hotline: {settings.hotline}</span>
          </a>
          <button
            onClick={() => setCurrentView('contact')}
            className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-white/90 hover:bg-white text-emerald-950 hover:text-emerald-800 font-bold text-xs border border-emerald-200 shadow-xs hover:shadow-md transition-all cursor-pointer"
          >
            {featureFlags.canUseCart ? 'Xem Bản Đồ Chỉ Đường →' : 'Trang Liên Hệ →'}
          </button>
        </div>
      </div>
    </div>
  );
};
