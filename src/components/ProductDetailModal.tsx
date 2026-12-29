import React, { useState, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import {
  X,
  Star,
  ShoppingBag,
  Truck,
  HeartHandshake,
  Camera,
  Check,
  Plus,
  Minus,
  Sparkles,
  ImageOff,
  Share2,
  Copy,
  Heart,
  MessageCircle
} from 'lucide-react';
import { PeachBlossomTag } from './PeachBlossomTag';
import { useBodyScrollLock } from '../utils/scrollLock';

const RIBBON_OPTIONS = [
  { name: 'Đỏ Ruby', hex: '#be123c' },
  { name: 'Hồng Pastel', hex: '#f472b6' },
  { name: 'Vàng Ánh Kim', hex: '#d97706' },
  { name: 'Xanh Emerald', hex: '#059669' },
  { name: 'Trắng Tinh Khôi', hex: '#e2e8f0' }
];

const QUICK_MESSAGES = [
  'Chúc mừng Khai trương Hồng phát!',
  'Chúc Mừng Sinh Nhật Vui Vẻ!',
  'Mãi mãi yêu em - Happy Anniversary!',
  'Chúc mừng ngày Nhà Giáo Việt Nam!',
  'Vô cùng thương tiếc & Kính viếng'
];

export const ProductDetailModal: React.FC = () => {
  const { selectedProduct, setSelectedProduct, addToCart, setIsCartOpen, products, showToast, featureFlags, isProductInCollection, toggleProductInCollection, settings } = useStore();
  useBodyScrollLock(Boolean(selectedProduct));

  const [quantity, setQuantity] = useState(1);
  const [selectedRibbon, setSelectedRibbon] = useState(RIBBON_OPTIONS[0].name);
  const [cardMessage, setCardMessage] = useState('');
  const [imageError, setImageError] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  // Lưu lịch sử xem hoa của khách hàng để cá nhân hóa Deal Giờ Vàng
  useEffect(() => {
    if (selectedProduct?.id && typeof window !== 'undefined') {
      try {
        const raw = localStorage.getItem('vvf_recently_viewed_product_ids');
        const viewed: string[] = raw ? JSON.parse(raw) : [];
        const next = [selectedProduct.id, ...viewed.filter((id) => id !== selectedProduct.id)].slice(0, 15);
        localStorage.setItem('vvf_recently_viewed_product_ids', JSON.stringify(next));
      } catch {
        // Safe fallback
      }
    }
  }, [selectedProduct?.id]);

  if (!selectedProduct) return null;

  const productShareUrl = typeof window !== 'undefined' ? `${window.location.origin}/san-pham/${selectedProduct.id}` : '';

  const handleShareZalo = () => {
    const url = `https://zalo.me/share?url=${encodeURIComponent(productShareUrl)}&text=${encodeURIComponent(`Mẫu hoa ${selectedProduct.name} tuyệt đẹp tại V&V Florielle`)}`;
    window.open(url, '_blank');
  };

  const handleShareFacebook = () => {
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(productShareUrl)}`;
    window.open(url, '_blank');
  };

  const handleCopyLink = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(productShareUrl);
      setIsCopied(true);
      showToast('Đã sao chép liên kết mẫu hoa vào khay nhớ tạm!', 'success');
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  };

  const relatedProducts = products
    .filter((p) => p.id !== selectedProduct.id && (p.categoryId === selectedProduct.categoryId || selectedProduct.categoryId === 'all'))
    .slice(0, 4);

  const handleAddToCart = (openCartImmediately = false) => {
    if (!selectedProduct.isAvailable) return;

    // Haptic feedback
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate(25);
      } catch {
        // Safe ignore
      }
    }

    addToCart(selectedProduct, quantity, selectedRibbon, cardMessage, openCartImmediately);
    setSelectedProduct(null);
  };

  return (
    <div className="glass-overlay z-[100000]" onClick={() => setSelectedProduct(null)}>
      <div
        className="glass-modal-content max-w-2xl lg:max-w-3xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Fixed Header with Title & Close button */}
        <div className="glass-modal-header relative flex items-center justify-center text-center">
          <div className="flex items-center justify-center gap-2 mx-auto">
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-400/25">
              Chi Tiết Mẫu Hoa Nghệ Thuật
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium hidden sm:inline">
              {featureFlags.canUseCart ? 'Tiệm Hoa V&V Florielle' : 'Hoa Nghệ Thuật V&V Florielle'}
            </span>
          </div>
          <button
            onClick={() => setSelectedProduct(null)}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-full text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
            title="Đóng chi tiết"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Modal Body */}
        <div className="glass-modal-body space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left: Real Flower Photography & Guarantee */}
          <div>
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-slate-100 dark:bg-[#0d221d] shadow-md">
              {!imageError && selectedProduct.imageUrl ? (
                <img
                  src={selectedProduct.imageUrl}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                  onError={() => setImageError(true)}
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-emerald-50/90 via-teal-50/50 to-rose-50/70 dark:from-[#0f241f] dark:via-[#122b25] dark:to-[#18352d] text-emerald-800 dark:text-emerald-200 p-4 text-center select-none">
                  <img src="/icons/clay/icon-catalog-flower-3d.webp" alt="V&V Florielle" className="w-14 h-14 object-contain mb-2 drop-shadow-sm" />
                  <span className="text-sm font-bold text-slate-800 dark:text-slate-100">V&V Florielle Studio</span>
                  <span className="text-xs text-emerald-700 dark:text-emerald-300 font-medium mt-0.5">Tuyệt Tác Hoa Nghệ Thuật Thủ Công</span>
                </div>
              )}

              {/* Khung hoa đào màu cam đặc biệt (Peach Blossom Flower Frame) */}
              {selectedProduct.tag && (
                <div className="absolute top-3 left-3 z-10 pointer-events-none">
                  <PeachBlossomTag tag={selectedProduct.tag} size="md" />
                </div>
              )}

              {/* Khung hoa đào trạng thái vận hành bên phải */}
              {featureFlags.canUseCart && selectedProduct.fulfillmentType !== 'NONE' && (
                <div className="absolute top-3 right-3 z-10 pointer-events-none">
                  {selectedProduct.fulfillmentType === 'SAN_GIAO' ? (
                    <PeachBlossomTag tag="Sẵn Giao" theme="emerald" size="sm" iconPosition="right" />
                  ) : (
                    <PeachBlossomTag tag="Chờ Cắm" theme="rose" size="sm" iconPosition="right" />
                  )}
                </div>
              )}
            </div>

            <div className="mt-4 p-3.5 rounded-xl bg-slate-50 dark:bg-[#132b25] border border-slate-200/60 dark:border-emerald-400/20 space-y-2 text-xs text-slate-600 dark:text-slate-300">
              <div className="flex items-center gap-2">
                <img src="/icons/clay/icon-delivery-moto-3d.webp" alt="" className="w-4 h-4 object-contain shrink-0" />
                <span>
                  {featureFlags.canUseCart
                    ? 'Giao hỏa tốc chỉ từ 15 phút nội thành & 60 phút ngoại thành Hà Nội'
                    : 'Thiết kế tinh tế, cập nhật mẫu mới hằng ngày tại Hà Nội'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <img src="/icons/2d-clean/icon-camera-2d.webp" alt="" className="w-4 h-4 object-contain shrink-0" />
                <span>
                  {featureFlags.canUseCart
                    ? 'Chụp hình mẫu hoa thật gửi Zalo trước khi giao'
                    : 'Hình ảnh thực tế chụp từ mẫu hoàn thiện tại V&V Florielle'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <img src="/icons/clay/icon-award-3d.webp" alt="" className="w-4 h-4 object-contain shrink-0" />
                <span>Tặng kèm thiệp viết tay &amp; ruy băng lụa cao cấp</span>
              </div>
            </div>
          </div>

          {/* Right: Info & Customization */}
          <div className="flex flex-col justify-between">
            <div>
              {/* Rating */}
              <div className="flex items-center gap-1.5 text-xs text-amber-500 mb-1.5">
                <div className="flex items-center">
                  <img src="/icons/clay/icon-star-3d.webp" alt="" className="w-4 h-4 object-contain shrink-0" />
                  <span className="ml-1 font-semibold text-slate-700">{selectedProduct.rating.toFixed(1)}</span>
                </div>
                <span className="text-slate-400">({selectedProduct.reviewCount} đánh giá từ khách hàng)</span>
              </div>

              {/* Title & Price */}
              <h2 className="text-lg font-bold text-slate-900 leading-snug mb-2">
                {selectedProduct.name}
              </h2>

              <div className="flex items-baseline gap-2 mb-3">
                <span className="text-xl font-black text-[#ee4d2d] fixed-semantic product-price tracking-tight">
                  {selectedProduct.price > 0 ? formatPrice(selectedProduct.price) : 'Liên hệ để tham khảo'}
                </span>
                {featureFlags.canUseFlashSale && selectedProduct.price > 0 && selectedProduct.originalPrice && selectedProduct.originalPrice > selectedProduct.price && (
                  <span className="text-xs text-slate-400 line-through">
                    {formatPrice(selectedProduct.originalPrice)}
                  </span>
                )}
              </div>

              {/* Thông tin quy cách chuẩn bị & thời gian hoàn thiện */}
              {featureFlags.canUseCart && selectedProduct.fulfillmentType !== 'NONE' && (
                <div className="mb-3.5">
                  {selectedProduct.fulfillmentType === 'SAN_GIAO' ? (
                    <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-emerald-50/90 border border-emerald-200/90 text-emerald-900 text-xs">
                      <PeachBlossomTag tag="Sẵn Giao" theme="emerald" size="sm" />
                      <span className="font-medium leading-relaxed">
                        Mẫu hoa có sẵn tại tiệm • Đóng gói bọc màng bảo vệ <strong>15 phút</strong>, sẵn sàng giao ngay hỏa tốc.
                      </span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-rose-50/90 border border-rose-200/90 text-rose-950 text-xs">
                      <PeachBlossomTag tag="Chờ Cắm" theme="rose" size="sm" />
                      <span className="font-medium leading-relaxed">
                        Mẫu hoa tươi thiết kế • Florist cắm mới theo yêu cầu, thời gian chuẩn bị tối thiểu <strong>90 phút</strong> trước giờ giao.
                      </span>
                    </div>
                  )}
                </div>
              )}

              {/* Description & Meaning */}
              <p className="text-xs text-slate-600 leading-relaxed mb-3">
                {selectedProduct.description}
              </p>

              {selectedProduct.meaning && (
                <div className="p-2.5 rounded-lg bg-emerald-50/70 border border-emerald-100 text-xs text-emerald-800 mb-4 flex items-start gap-2">
                  <img src="/icons/clay/icon-sparkles-3d.webp" alt="" className="w-4 h-4 object-contain shrink-0 mt-0.5" />
                  <span><strong>Ý nghĩa:</strong> {selectedProduct.meaning}</span>
                </div>
              )}

              {/* Composition */}
              <div className="mb-4">
                <span className="text-xs font-semibold text-slate-700 block mb-1.5">
                  Hoa thành phần chính:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProduct.flowerTypes.map((flower, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200/80"
                    >
                      {flower}
                    </span>
                  ))}
                </div>
              </div>

              {/* Ribbon Selection */}
              <div className="mb-4">
                <span className="text-xs font-semibold text-slate-700 block mb-1.5">
                  Chọn màu ruy băng (Miễn phí):
                </span>
                <div className="flex flex-wrap gap-2">
                  {RIBBON_OPTIONS.map((ribbon) => (
                    <button
                      key={ribbon.name}
                      onClick={() => setSelectedRibbon(ribbon.name)}
                      className={`text-xs px-2.5 py-1 rounded-lg border flex items-center gap-1.5 transition-all ${
                        selectedRibbon === ribbon.name
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-800 font-semibold'
                          : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full border border-slate-300"
                        style={{ backgroundColor: ribbon.hex }}
                      />
                      <span>{ribbon.name}</span>
                      {selectedRibbon === ribbon.name && <Check className="w-3 h-3 text-emerald-600" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Card / Banner Message */}
              <div className="mb-4">
                <span className="text-xs font-semibold text-slate-700 block mb-1">
                  Nội dung thiệp hoặc băng rôn:
                </span>
                <input
                  type="text"
                  placeholder="Ví dụ: Chúc mừng sinh nhật em yêu..."
                  value={cardMessage}
                  onChange={(e) => setCardMessage(e.target.value)}
                  className="glass-input w-full text-xs py-1.5"
                />
                <div className="flex flex-wrap gap-1 mt-1.5">
                  {QUICK_MESSAGES.slice(0, 3).map((msg, i) => (
                    <button
                      key={i}
                      onClick={() => setCardMessage(msg)}
                      className="text-[10px] text-slate-500 hover:text-emerald-700 hover:bg-emerald-50 px-1.5 py-0.5 rounded border border-slate-200 transition-colors"
                    >
                      + {msg}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Quantity and Actions */}
            {featureFlags.canUseCart && selectedProduct.price > 0 ? (
            <div className="pt-3 border-t border-slate-200 flex items-center gap-2 sm:gap-3">
              <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden bg-white shrink-0">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-1.5 sm:p-2 text-slate-500 hover:bg-slate-100 transition-colors"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-2 sm:px-3 text-xs font-bold text-slate-800">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-1.5 sm:p-2 text-slate-500 hover:bg-slate-100 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => handleAddToCart(false)}
                className="btn-add-cart text-[11px] sm:text-xs py-2 px-2.5 sm:px-3 flex-1 flex items-center justify-center gap-1 sm:gap-1.5 rounded-xl transition-all cursor-pointer font-bold shadow-2xs border whitespace-nowrap"
                style={{
                  borderColor: 'var(--primary-border, rgba(16, 185, 129, 0.35))',
                  backgroundColor: 'var(--primary-light, #ecfdf5)',
                  color: 'var(--primary-color, #059669)',
                }}
              >
                <img src="/icons/clay/icon-cart-3d.webp" alt="" className="w-4 h-4 object-contain shrink-0" />
                <span>Thêm vào giỏ</span>
              </button>

              <button
                type="button"
                onClick={() => handleAddToCart(true)}
                className="btn-primary text-[11px] sm:text-xs py-2 px-3 sm:px-4 flex-1 flex items-center justify-center gap-1.5 shadow-md rounded-xl font-bold cursor-pointer transition-all active:scale-95 whitespace-nowrap"
                style={{
                  background: 'linear-gradient(135deg, var(--primary-color, #059669) 0%, var(--primary-hover, #047857) 100%)',
                  boxShadow: '0 4px 14px var(--primary-glow, rgba(16, 185, 129, 0.25))',
                }}
              >
                <span>Mua ngay</span>
              </button>

              {featureFlags.canUseCollection && (
                <button
                  type="button"
                  onClick={() => toggleProductInCollection(selectedProduct.id)}
                  title={isProductInCollection(selectedProduct.id) ? 'Đã lưu trong Bộ sưu tập' : 'Lưu vào Bộ sưu tập'}
                  className={`p-2 rounded-xl border transition-all cursor-pointer shrink-0 ${
                    isProductInCollection(selectedProduct.id)
                      ? 'bg-rose-50 border-rose-300 text-rose-600'
                      : 'bg-white border-slate-200 text-slate-500 hover:text-rose-600'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isProductInCollection(selectedProduct.id) ? 'fill-rose-600' : ''}`} />
                </button>
              )}
            </div>
            ) : (
            <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center gap-2 sm:gap-3">
              {featureFlags.canUseCollection && (
                <button
                  type="button"
                  onClick={() => toggleProductInCollection(selectedProduct.id)}
                  className={`text-[11px] sm:text-xs py-2.5 px-3 sm:px-4 flex-1 flex items-center justify-center gap-1.5 rounded-xl transition-all cursor-pointer font-bold border whitespace-nowrap ${
                    isProductInCollection(selectedProduct.id)
                      ? 'bg-rose-50 text-rose-700 border-rose-300'
                      : 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                  }`}
                >
                  <Heart className={`w-4 h-4 shrink-0 ${isProductInCollection(selectedProduct.id) ? 'fill-rose-600 text-rose-600' : 'text-rose-500'}`} />
                  <span>{isProductInCollection(selectedProduct.id) ? 'Đã lưu Bộ sưu tập' : 'Lưu vào Bộ sưu tập'}</span>
                </button>
              )}

              <a
                href={`https://zalo.me/${(settings.hotline || '').replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] sm:text-xs py-2.5 px-4 flex-1 flex items-center justify-center gap-1.5 shadow-md rounded-xl font-bold transition-all active:scale-95 whitespace-nowrap bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-700 hover:to-blue-700 text-white"
              >
                <img src="/icons/social/zalo.svg" alt="Zalo" className="w-4 h-4 object-contain shrink-0" />
                <span>Tư Vấn Mẫu Qua Zalo</span>
              </a>
            </div>
            )}

            {/* Quick Social Share Bar */}
            <div className="pt-3 border-t border-slate-100 dark:border-emerald-400/15 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span className="text-[11px] font-medium flex items-center gap-1.5">
                <img src="/icons/2d-clean/icon-share-2d.webp" alt="Chia sẻ" className="w-4 h-4 object-contain" />
                <span>Chia sẻ mẫu hoa:</span>
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleShareZalo}
                  className="px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-100 dark:hover:bg-blue-900/75 text-[#0068FF] dark:text-sky-300 text-[11px] font-bold border border-blue-200 dark:border-blue-400/30 flex items-center gap-1.5 transition-colors cursor-pointer"
                  title="Chia sẻ qua Zalo"
                >
                  <img src="/icons/social/zalo.svg" alt="Zalo" className="w-3.5 h-3.5 object-contain" />
                  <span>Zalo</span>
                </button>
                <button
                  type="button"
                  onClick={handleShareFacebook}
                  className="px-2.5 py-1 rounded-lg bg-sky-50 dark:bg-sky-950/60 hover:bg-sky-100 dark:hover:bg-sky-900/75 text-sky-700 dark:text-sky-300 text-[11px] font-bold border border-sky-200 dark:border-sky-400/30 flex items-center gap-1.5 transition-colors cursor-pointer"
                  title="Chia sẻ lên Facebook"
                >
                  <img src="/icons/social/facebook.svg" alt="Facebook" className="w-3.5 h-3.5 object-contain" />
                  <span>Facebook</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-[#142d27] hover:bg-slate-200 dark:hover:bg-[#1b3a32] text-slate-700 dark:text-slate-200 text-[11px] font-bold border border-slate-200 dark:border-emerald-400/25 flex items-center gap-1 transition-colors cursor-pointer"
                  title="Sao chép liên kết"
                >
                  {isCopied ? (
                    <img src="/icons/2d-clean/icon-check-circle-2d.webp" alt="Đã chép" className="w-3.5 h-3.5 object-contain" />
                  ) : (
                    <img src="/icons/2d-clean/icon-copy-2d.webp" alt="Sao chép" className="w-3.5 h-3.5 object-contain" />
                  )}
                  <span>{isCopied ? 'Đã chép' : 'Copy link'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* RELATED / RECOMMENDED FLOWERS SECTION */}
        {relatedProducts.length > 0 && (
          <div className="mt-8 pt-6 border-t border-slate-200/80 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-sm text-slate-900 flex items-center gap-1.5">
                <img src="/icons/clay/icon-sparkles-3d.webp" alt="" className="w-4 h-4 object-contain shrink-0" />
                <span>Mẫu Hoa Cùng Danh Mục / Có Thể Bạn Thích</span>
              </h3>
              <span className="text-[11px] text-slate-400">Gợi ý từ Florist V&V</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {relatedProducts.map((rel) => (
                <div
                  key={rel.id}
                  onClick={() => {
                    setSelectedProduct(rel);
                    setQuantity(1);
                  }}
                  className="p-2 rounded-2xl bg-white dark:bg-[#132b25] border border-slate-200/70 dark:border-emerald-400/20 hover:border-emerald-300 dark:hover:border-emerald-400/45 hover:shadow-md cursor-pointer transition-all group flex flex-col justify-between"
                >
                  <div className="aspect-[3/4] w-full rounded-xl overflow-hidden bg-slate-100 dark:bg-[#0d221d] shadow-inner">
                    <img
                      src={rel.imageUrl}
                      alt={rel.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="mt-2 space-y-0.5">
                    <h4 className="text-[11px] font-bold text-slate-800 line-clamp-1 group-hover:text-emerald-700">
                      {rel.name}
                    </h4>
                    <div className="text-[11px] font-black text-[#ee4d2d] fixed-semantic product-price tracking-tight">
                      {rel.price > 0 ? formatPrice(rel.price) : 'Liên hệ để tham khảo'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        </div>
      </div>
    </div>
  );
};
