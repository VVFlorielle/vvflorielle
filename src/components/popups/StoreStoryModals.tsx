import React from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  Flower2,
  Palette,
  Truck,
  Heart,
  PhoneCall,
  MapPin
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';

interface StoryModalProps {
  onClose: () => void;
}

// 1. Guarantee Modal Content
export const GuaranteeModalContent: React.FC<StoryModalProps> = ({ onClose }) => {
  const { featureFlags } = useStore();
  return (
    <div className="space-y-4">
      <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-emerald-100/85 via-white to-teal-50/75 flex items-center justify-center mx-auto border border-white/95 shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.95),0_6px_16px_rgba(5,150,105,0.12)] shrink-0">
        <img src="/icons/2d/icon-shield-2d.webp" alt="Cam kết" className="w-8 h-8 object-contain" />
      </div>
      <div className="text-center">
        <h3 className="font-bold text-base text-slate-900 tracking-tight">Cam Kết Chất Lượng Hoa Tươi 100%</h3>
        <p className="text-xs text-slate-500 mt-1">Tiêu chuẩn tuyển chọn &amp; thiết kế tại V&amp;V Florielle Hà Nội</p>
      </div>
      <div className="space-y-3 text-xs text-slate-600 bg-slate-50/90 p-4 rounded-2xl border border-slate-200/60 leading-relaxed">
        <div className="flex items-start gap-2.5">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
          <span>
            <strong>Tuyển chọn loại 1:</strong> 100% hoa tươi loại một nhập mới mỗi ngày từ đơn vị vườn hoa &amp; hoa ngoại nhập khẩu cao cấp.
          </span>
        </div>
        <div className="flex items-start gap-2.5">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
          <span>
            <strong>Thiết kế đúng mẫu:</strong> Florist thực hiện chỉnh chu theo từng tone màu &amp; chụp ảnh thực tế gửi khách hàng qua Zalo.
          </span>
        </div>
        <div className="flex items-start gap-2.5">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
          <span>
            {featureFlags.canUseCart ? (
              <>
                <strong>Bảo hành đổi mới 100%:</strong> Nếu hoa dập nát do vận chuyển hoặc không đúng mẫu yêu cầu, đổi mới hoặc hoàn tiền ngay trong 2H.
              </>
            ) : (
              <>
                <strong>Độ tươi chuẩn nghệ thuật:</strong> Hoa sáp thơm lưu hương 3-5 năm, hoa lụa cao cấp và hoa tươi tuyển chọn loại 1 giữ dáng bền đẹp.
              </>
            )}
          </span>
        </div>
      </div>
      <button onClick={onClose} className="btn-primary w-full text-xs py-2.5 rounded-xl shadow-md cursor-pointer">
        {featureFlags.canUseCart ? 'Tiếp Tục Mua Sắm' : 'Tiếp Tục Xem'}
      </button>
    </div>
  );
};

// 2. Locations Modal Content
export const LocationsModalContent: React.FC<StoryModalProps> = ({ onClose }) => {
  const { settings, featureFlags } = useStore();

  return (
    <div className="space-y-4">
      <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-sky-100/85 via-white to-emerald-50/75 flex items-center justify-center mx-auto border border-white/95 shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.95),0_6px_16px_rgba(14,165,233,0.12)] shrink-0">
        <img src="/icons/2d/icon-map-pin-2d.webp" alt="Khu vực" className="w-8 h-8 object-contain" />
      </div>
      <div className="text-center">
        <h3 className="font-bold text-base text-slate-900 tracking-tight">
          {featureFlags.canUseCart ? 'Tiệm Hoa V&V Florielle & Hotline' : 'Khu Vực & Hotline Tư Vấn'}
        </h3>
        <p className="text-xs text-slate-500 mt-1">V&amp;V Florielle hân hạnh được hỗ trợ bạn tại Hà Nội</p>
      </div>
      <div className="space-y-3 text-xs text-slate-700 bg-slate-50/90 p-4 rounded-2xl border border-slate-200/60">
        <div className="space-y-1 pb-2 border-b border-slate-200">
          <div className="font-bold text-slate-900 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            V&amp;V Florielle Hà Nội
          </div>
          <p className="text-slate-600 text-xs font-medium">
            {settings.address || '105 Doãn Kế Thiện, Phú Diễn, Hà Nội'}
          </p>
          <p className="text-slate-500 text-[11px]">Giờ hỗ trợ: {settings.openingHours || '07:30 - 22:00'}</p>
          {featureFlags.canUseCart && (
          <p className="text-slate-500 text-[11px]">
            Giao hỏa tốc chỉ từ 15 phút nội thành &amp; 60 phút ngoại thành Hà Nội
          </p>
          )}
        </div>
        <div className="flex items-center justify-between pt-1">
          <span className="text-slate-500">Hotline / Zalo tư vấn 24/7:</span>
          <a href={`tel:${settings.hotline}`} className="font-bold text-emerald-700 hover:underline">
            {settings.hotline}
          </a>
        </div>
      </div>
      <a
        href={`tel:${settings.hotline}`}
        className="btn-primary w-full text-xs py-2.5 flex items-center justify-center gap-2 rounded-xl shadow-md cursor-pointer"
      >
        <PhoneCall className="w-4 h-4" />
        <span>Gọi tư vấn ngay: {settings.hotline}</span>
      </a>
    </div>
  );
};

// 3. Services Modal Content
export const ServicesModalContent: React.FC<StoryModalProps> = ({ onClose }) => {
  const { settings, setCurrentView, featureFlags } = useStore();

  return (
    <div className="space-y-5">
      <div className="text-center space-y-1">
        <span className="text-[10px] font-black uppercase tracking-widest text-emerald-700 bg-emerald-100 px-3 py-0.5 rounded-full">
          V&amp;V Florielle Hà Nội
        </span>
        <h3 className="font-extrabold text-xl sm:text-2xl text-slate-900 tracking-tight">
          Dịch Vụ Hoa Tươi Nghệ Thuật Chuyên Nghiệp
        </h3>
        <p className="text-xs text-slate-500 max-w-lg mx-auto">
          {settings.address || '105 Doãn Kế Thiện, Phú Diễn, Hà Nội'} • Đáp ứng trọn vẹn mọi nhu cầu quà tặng và sự kiện
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {/* Card 1 */}
        <div className="p-4 rounded-2xl bg-white/95 border border-emerald-200/80 shadow-xs flex flex-col justify-between space-y-3 hover:shadow-md transition-shadow">
          <div className="space-y-1.5">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-100/85 via-white to-rose-50/75 border border-white/95 flex items-center justify-center shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_3px_10px_rgba(5,150,105,0.12)]">
              <img src="/icons/2d/icon-catalog-flower-2d.webp" alt="Mẫu sẵn" className="w-7 h-7 object-contain" />
            </div>
            <h4 className="font-bold text-sm text-slate-900">Hoa Tươi Thiết Kế Mẫu Sẵn</h4>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Hàng trăm mẫu bó hoa Hàn Quốc, giỏ hoa khai trương, lan hồ điệp cắm mới mỗi ngày từ hoa tuyển chọn loại 1.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              setCurrentView('catalog');
            }}
            className="w-full py-2 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-bold transition-colors text-center cursor-pointer"
          >
            Xem Tất Cả Mẫu Hoa →
          </button>
        </div>

        {/* Card 2 */}
        <div className="p-4 rounded-2xl bg-white/95 border border-rose-200/80 shadow-xs flex flex-col justify-between space-y-3 hover:shadow-md transition-shadow">
          <div className="space-y-1.5">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-rose-100/85 via-white to-amber-50/75 border border-white/95 flex items-center justify-center shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_3px_10px_rgba(225,29,72,0.12)]">
              <img src="/icons/2d/icon-cms-2d.webp" alt="Thiết kế riêng" className="w-7 h-7 object-contain" />
            </div>
            <h4 className="font-bold text-sm text-slate-900">Hoa Thiết Kế Riêng Theo Yêu Cầu</h4>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Florist tư vấn riêng theo tone màu phong thủy, loại hoa yêu thích và ngân sách của bạn để tạo tác phẩm độc bản.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              if (!featureFlags.canUseCart) {
                setCurrentView('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
                return;
              }
              setTimeout(() => {
                window.dispatchEvent(new CustomEvent('open-custom-design-modal'));
              }, 50);
            }}
            className="w-full py-2 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-800 text-xs font-bold transition-colors text-center cursor-pointer"
          >
            {featureFlags.canUseCart ? 'Gửi Yêu Cầu Thiết Kế →' : 'Liên Hệ Tư Vấn →'}
          </button>
        </div>

        {/* Card 3 */}
        {featureFlags.canUseCart && (
        <div className="p-4 rounded-2xl bg-white/95 border border-sky-200/80 shadow-xs flex flex-col justify-between space-y-3 hover:shadow-md transition-shadow">
          <div className="space-y-1.5">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-sky-100/85 via-white to-emerald-50/75 border border-white/95 flex items-center justify-center shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_3px_10px_rgba(14,165,233,0.12)]">
              <img src="/icons/2d/icon-truck-florielle-2d.webp" alt="Giao hoa" className="w-7 h-7 object-contain" />
            </div>
            <h4 className="font-bold text-sm text-slate-900">Giao Hoa Hỏa Tốc Từ 15 Phút</h4>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Giao nhanh nội thành Hà Nội. Bảng giá cước minh bạch theo km, luôn chụp ảnh &amp; video qua Zalo trước khi giao.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              setTimeout(() => {
                window.dispatchEvent(new CustomEvent('open-shipping-modal'));
              }, 50);
            }}
            className="w-full py-2 px-2.5 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-800 text-xs font-bold transition-colors text-center cursor-pointer"
          >
            Bảng Giá Cước Ship →
          </button>
        </div>
        )}

        {/* Card 4 */}
        <div className="p-4 rounded-2xl bg-white/95 border border-amber-200/80 shadow-xs flex flex-col justify-between space-y-3 hover:shadow-md transition-shadow">
          <div className="space-y-1.5">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center">
              <Heart className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-sm text-slate-900">Hoa Cưới &amp; Sự Kiện Doanh Nghiệp</h4>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Trang trí xe hoa rước dâu, hoa cầm tay cô dâu, kệ hoa khai trương 2-3 tầng, hoa bục phát biểu có đầy đủ VAT.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              setTimeout(() => {
                window.dispatchEvent(new CustomEvent('open-wedding-event-modal'));
              }, 50);
            }}
            className="w-full py-2 px-3 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 text-xs font-bold transition-colors text-center cursor-pointer"
          >
            Gói Hoa Cưới &amp; Sự Kiện →
          </button>
        </div>
      </div>
    </div>
  );
};

// 4. About Us Modal Content
export const AboutUsModalContent: React.FC<StoryModalProps> = ({ onClose }) => {
  const { settings, setCurrentView } = useStore();

  return (
    <div className="space-y-4">
      <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-emerald-100/85 via-white to-rose-50/75 flex items-center justify-center mx-auto border border-white/95 shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.95),0_6px_16px_rgba(5,150,105,0.12)] shrink-0">
        <img src="/icons/2d/icon-store-florielle-2d.webp" alt="V&V Florielle" className="w-8 h-8 object-contain" />
      </div>
      <div className="text-center">
        <h3 className="font-bold text-base text-slate-900 tracking-tight">Về V&amp;V Florielle</h3>
        <p className="text-xs text-slate-500 mt-1">{settings.address}</p>
      </div>
      <p className="text-xs text-slate-600 leading-relaxed text-center">
        V&amp;V Florielle tự hào là thương hiệu hoa tươi nghệ thuật cao cấp tại Hà Nội, chuyên cung cấp các mẫu hoa bó, hoa giỏ, hoa chúc mừng và thiết kế theo yêu cầu riêng với cam kết 100% hoa tươi loại một nhập mới mỗi ngày.
      </p>
      <button
        type="button"
        onClick={() => {
          onClose();
          setCurrentView('about');
        }}
        className="btn-primary w-full text-xs py-2.5 rounded-xl shadow-md cursor-pointer"
      >
        Xem Giới Thiệu →
      </button>
    </div>
  );
};
