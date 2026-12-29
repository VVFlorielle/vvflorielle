import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  QrCode,
  Camera,
  Sparkles,
  ShoppingBag,
  CheckCircle2,
  Clock,
  ArrowRight,
  ShieldCheck,
  Star,
  Gift,
  AlertCircle,
  RefreshCw,
  Phone
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Order } from '../types';
import { useBodyScrollLock } from '../utils/scrollLock';

interface CustomerOrderQrModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenReviewModal?: () => void;
}

export const CustomerOrderQrModal: React.FC<CustomerOrderQrModalProps> = ({
  isOpen,
  onClose,
  onOpenReviewModal
}) => {
  useBodyScrollLock(isOpen);
  const { customer, orders, updateCustomerProfile, showToast } = useStore();

  const formatPrice = (amount: number) =>
    new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);

  const [activeTab, setActiveTab] = useState<'my_qr' | 'scan_card'>('my_qr');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  // Camera QR scanner state for greeting card
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [isCameraLoading, setIsCameraLoading] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const scanIntervalRef = useRef<any>(null);
  const isScanningRef = useRef<boolean>(false);
  const [manualCardCode, setManualCardCode] = useState('');
  const [isCardSuccess, setIsCardSuccess] = useState(false);

  // Filter orders of this customer
  const customerOrders = orders.filter((o) => {
    if (!customer) return false;
    const phoneMatch = customer.phone && (o.senderPhone === customer.phone || o.recipientPhone === customer.phone);
    const idMatch = o.customerId && o.customerId === customer.id;
    return phoneMatch || idMatch;
  });

  // Active orders being delivered or prepared
  const activeOrders = customerOrders.filter((o) => o.status !== 'CANCELLED');

  useEffect(() => {
    if (isOpen) {
      if (activeOrders.length > 0) {
        setSelectedOrder(activeOrders[0]);
      } else {
        setSelectedOrder(null);
      }
      setIsCardSuccess(false);
      setManualCardCode('');
      if (activeTab === 'scan_card') {
        startCamera();
      } else {
        stopCamera();
      }
    } else {
      stopCamera();
    }
  }, [isOpen, activeTab]);

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  const handleClose = () => {
    try {
      stopCamera();
    } catch (e) {
      console.error('Error stopping camera:', e);
    }
    onClose();
  };

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const stopCamera = () => {
    if (scanIntervalRef.current) {
      clearInterval(scanIntervalRef.current);
      scanIntervalRef.current = null;
    }
    isScanningRef.current = false;
    if (videoRef.current) {
      try {
        videoRef.current.pause();
        videoRef.current.srcObject = null;
      } catch (e) {}
    }
    if (streamRef.current) {
      try {
        streamRef.current.getTracks().forEach((track) => track.stop());
      } catch (e) {}
      streamRef.current = null;
    }
    setIsCameraActive(false);
    setIsCameraLoading(false);
    setCameraError(null);
  };

  const attachVideoRef = (el: HTMLVideoElement | null) => {
    videoRef.current = el;
    if (el && streamRef.current && el.srcObject !== streamRef.current) {
      el.srcObject = streamRef.current;
      el.onloadedmetadata = () => {
        el.play().catch(() => {});
        setIsCameraLoading(false);
      };
      el.play().then(() => setIsCameraLoading(false)).catch(() => {});
    }
  };

  const startCamera = async () => {
    try {
      setCameraError(null);
      setIsCameraLoading(true);
      setIsCameraActive(true);

      if (scanIntervalRef.current) {
        clearInterval(scanIntervalRef.current);
        scanIntervalRef.current = null;
      }
      isScanningRef.current = false;
      if (streamRef.current) {
        try {
          streamRef.current.getTracks().forEach((t) => t.stop());
        } catch (e) {}
        streamRef.current = null;
      }

      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Thiết bị hoặc trình duyệt không hỗ trợ camera trực tiếp.');
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: 'environment' },
          width: { ideal: 1280, max: 1280 },
          height: { ideal: 720, max: 720 },
          frameRate: { ideal: 24, max: 30 }
        },
        audio: false
      });

      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.onloadedmetadata = () => {
          videoRef.current?.play().catch((err) => console.warn('Autoplay prevented:', err));
          setIsCameraLoading(false);
        };
        videoRef.current.play().then(() => setIsCameraLoading(false)).catch(() => {});
      }

      if ('BarcodeDetector' in window) {
        const barcodeDetector = new (window as any).BarcodeDetector({ formats: ['qr_code'] });
        scanIntervalRef.current = setInterval(async () => {
          if (!streamRef.current || !videoRef.current || isScanningRef.current) {
            return;
          }
          if (videoRef.current.readyState >= 2) {
            isScanningRef.current = true;
            try {
              const barcodes = await barcodeDetector.detect(videoRef.current);
              if (barcodes && barcodes.length > 0) {
                const rawValue = barcodes[0].rawValue;
                if (rawValue) {
                  if (scanIntervalRef.current) {
                    clearInterval(scanIntervalRef.current);
                    scanIntervalRef.current = null;
                  }
                  handleScanCardSuccess(rawValue);
                }
              }
            } catch (e) {
            } finally {
              isScanningRef.current = false;
            }
          }
        }, 280);
      }
    } catch (err: any) {
      console.error('Camera access error:', err);
      setIsCameraActive(false);
      setIsCameraLoading(false);
      setCameraError(
        err.name === 'NotAllowedError'
          ? 'Trình duyệt chưa được cấp quyền Camera. Vui lòng cho phép quyền Camera để quét mã trên thiệp.'
          : 'Không thể mở camera trên thiết bị hoặc camera đang bận.'
      );
    }
  };

  const handleScanCardSuccess = (code: string) => {
    stopCamera();
    setIsCardSuccess(true);
    // Award 50 V-Points
    if (customer) {
      updateCustomerProfile({ points: (customer.points || 0) + 50 });
    }
    showToast('Quét mã thiệp thành công! Bạn nhận được +50 điểm V-Points và chuẩn bị gửi đánh giá!', 'success');

    setTimeout(() => {
      onClose();
      if (onOpenReviewModal) {
        onOpenReviewModal();
      }
    }, 1200);
  };

  const handleManualCardSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualCardCode.trim()) return;
    handleScanCardSuccess(manualCardCode.trim());
  };

  if (!isOpen) return null;

  // Generate SVG QR code pattern based on Order ID
  const orderId = selectedOrder?.id || '849201';
  const qrDataUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(
    `VVF-ORDER-${orderId}`
  )}&color=064e3b&bgcolor=ffffff&qzone=2`;

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          handleClose();
        }
      }}
      className="fixed inset-0 z-[100060] flex items-center justify-center p-3 sm:p-5 bg-slate-900/35 backdrop-blur-md animate-in fade-in duration-200 select-none cursor-pointer"
      role="dialog"
      aria-modal="true"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg bg-white/95 backdrop-blur-2xl rounded-[32px] shadow-2xl border border-white/70 p-5 sm:p-6 space-y-4 max-h-[92vh] overflow-y-auto cursor-default"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={handleClose}
          className="absolute top-4 right-4 p-2.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer z-10"
          title="Đóng (Phím Esc)"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 pr-9">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-100/85 via-white to-teal-50/75 flex items-center justify-center border border-white/95 shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.95),0_4px_12px_rgba(5,150,105,0.14)] shrink-0">
            <img src="/icons/clay/icon-qr-3d.webp" alt="Mã QR" className="w-8 h-8 object-contain" />
          </div>
          <div>
            <h3 className="font-serif font-black text-base sm:text-lg text-emerald-950">
              Mã Nhận Đơn & Tích Điểm Hoa
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Xin chào {customer?.fullName || 'Quý khách'}! Đưa mã cho Shipper hoặc quét thiệp hoa
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex p-1 rounded-2xl bg-slate-100 text-xs font-bold">
          <button
            type="button"
            onClick={() => {
              stopCamera();
              setActiveTab('my_qr');
            }}
            className={`flex-1 py-2.5 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
              activeTab === 'my_qr'
                ? 'bg-white text-emerald-800 shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <img src="/icons/clay/icon-qr-3d.webp" alt="" className="w-4 h-4 object-contain" />
            <span>Mã Nhận Hoa Của Tôi</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('scan_card');
              startCamera();
            }}
            className={`flex-1 py-2.5 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
              activeTab === 'scan_card'
                ? 'bg-white text-emerald-800 shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <img src="/icons/2d-clean/icon-camera-2d.webp" alt="" className="w-4 h-4 object-contain" />
            <span>Quét Thiệp Tích Điểm (+50đ)</span>
          </button>
        </div>

        {/* Tab 1: My Order QR Code for Shipper to Scan */}
        {activeTab === 'my_qr' && (
          <div className="space-y-4 pt-1">
            {selectedOrder ? (
              <div className="p-4 rounded-3xl bg-gradient-to-b from-emerald-50/90 to-teal-50/50 border border-emerald-200/90 text-center space-y-3">
                {/* Order Selector Dropdown if customer has multiple active orders */}
                {activeOrders.length > 1 && (
                  <div className="text-left">
                    <label className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider block mb-1">
                      Chọn đơn hoa cần nhận:
                    </label>
                    <select
                      value={selectedOrder.id}
                      onChange={(e) => {
                        const found = activeOrders.find((o) => o.id === e.target.value);
                        if (found) setSelectedOrder(found);
                      }}
                      className="glass-input w-full text-xs font-bold py-1.5 px-2 rounded-xl"
                    >
                      {activeOrders.map((o) => (
                        <option key={o.id} value={o.id}>
                          #{o.id} - {o.items?.[0]?.productName || 'Đơn hoa'} ({o.status})
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Big Dynamic QR Code Container */}
                <div className="relative inline-block p-4 rounded-3xl bg-white keep-light-surface shadow-xl border-2 border-emerald-300 mx-auto group">
                  <img
                    src={qrDataUrl}
                    alt={`Mã QR Đơn #${selectedOrder.id}`}
                    className="w-48 h-48 sm:w-52 sm:h-52 object-contain mx-auto rounded-xl"
                  />
                  <div className="mt-2 text-center">
                    <span className="text-[10px] text-slate-400 block font-semibold uppercase tracking-wider">
                      Mã xác nhận nhận đơn
                    </span>
                    <span className="font-mono font-black text-xl text-emerald-950 tracking-wider">
                      #{selectedOrder.id}
                    </span>
                  </div>
                </div>

                {/* Status Indicator */}
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-600 text-white text-xs font-bold shadow-xs">
                  <img src="/icons/2d-clean/icon-clock-2d.webp" alt="" className="w-3.5 h-3.5 object-contain" />
                  <span>Trạng thái: {selectedOrder.status}</span>
                </div>

                {/* Instructions */}
                <div className="p-3 rounded-2xl bg-white/80 border border-emerald-100 text-left text-xs space-y-1 text-slate-700">
                  <div className="flex items-center gap-1.5 text-emerald-900 font-extrabold">
                    <img src="/icons/clay/icon-shield-3d.webp" alt="" className="w-4 h-4 object-contain shrink-0" />
                    <span>Bảo Mật Giao Nhận Hoa 2 Chiều:</span>
                  </div>
                  <p className="text-[11.5px] leading-relaxed text-slate-600">
                    Khi shipper V&V Florielle giao hoa đến cửa, quý khách chỉ cần đưa mã QR này để shipper quét xác nhận. Hệ thống sẽ tự động kích hoạt <strong>bảo hành tươi mới 3 ngày</strong> và cộng điểm thưởng tích lũy ngay lập tức!
                  </p>
                </div>

                {/* Order summary row */}
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-white border border-slate-200 text-xs">
                  <div className="text-left">
                    <span className="text-slate-500 text-[11px] block">Người nhận hoa:</span>
                    <span className="font-bold text-slate-800">{selectedOrder.recipientName} • {selectedOrder.recipientPhone}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-slate-500 text-[11px] block">Tổng thanh toán:</span>
                    <span className="font-extrabold text-emerald-800">{formatPrice(selectedOrder.totalAmount)}</span>
                  </div>
                </div>
              </div>
            ) : (
              /* No active orders found */
              <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200 text-center space-y-3">
                <img src="/icons/clay/icon-cart-3d.webp" alt="" className="w-12 h-12 object-contain mx-auto opacity-80" />
                <h4 className="font-bold text-sm text-slate-700">Chưa Có Đơn Hoa Nào Đang Giao</h4>
                <p className="text-xs text-slate-500 max-w-xs mx-auto">
                  Bạn chưa có đơn hoa nào đang trong tiến trình giao. Hãy dạo gian hàng và chọn cho mình một mẫu hoa yêu thích nhé!
                </p>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Scan Greeting Card QR Code to Rate & Earn V-Points */}
        {activeTab === 'scan_card' && (
          <div className="space-y-4 pt-1">
            {isCardSuccess ? (
              <div className="p-6 rounded-3xl bg-emerald-50 border border-emerald-300 text-center space-y-3 animate-in zoom-in-95">
                <div className="w-14 h-14 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-lg shadow-emerald-600/30">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="font-bold text-lg text-emerald-950">Quét Thiệp Thành Công!</h4>
                <p className="text-xs text-emerald-800">
                  Bạn đã nhận được <strong>+50 V-Points</strong> vào tài khoản! Đang mở bảng đánh giá 5 sao...
                </p>
              </div>
            ) : (
              <>
                {/* Camera Live Viewfinder */}
                {isCameraActive ? (
                  <div className="relative aspect-square max-w-[280px] mx-auto rounded-3xl bg-slate-900 border-4 border-emerald-400 overflow-hidden shadow-xl animate-in zoom-in-95 flex flex-col items-center justify-center">
                    <video
                      ref={attachVideoRef}
                      autoPlay
                      playsInline
                      muted
                      className="w-full h-full object-cover"
                    />
                    {isCameraLoading && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/80 backdrop-blur-xs z-10 text-white space-y-2">
                        <RefreshCw className="w-8 h-8 text-emerald-400 animate-spin" />
                        <span className="text-xs font-semibold text-emerald-200">Đang khởi động camera...</span>
                      </div>
                    )}
                    <div className="absolute inset-0 border-2 border-dashed border-white/60 m-8 rounded-2xl pointer-events-none" />
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_15px_#10b981] animate-bounce-laser" />
                    <div className="absolute bottom-2 left-2 right-2 text-center text-[10px] text-white/90 bg-black/50 py-1 px-2 rounded-xl backdrop-blur-xs">
                      Hướng camera vào mã QR in trên thiệp hoa hoặc hóa đơn giấy
                    </div>
                  </div>
                ) : (
                  <div className="p-6 rounded-3xl bg-slate-100 border border-slate-200 text-center space-y-3">
                    <img src="/icons/2d-clean/icon-camera-2d.webp" alt="" className="w-10 h-10 object-contain mx-auto" />
                    <p className="text-xs text-slate-600">
                      Nhấn nút bên dưới để mở camera và quét mã QR trên thiệp hoa của bạn
                    </p>
                    <button
                      type="button"
                      onClick={startCamera}
                      className="btn-primary py-2 px-5 text-xs font-bold rounded-xl cursor-pointer"
                    >
                      Bật Camera Quét Mã
                    </button>
                  </div>
                )}

                {cameraError && (
                  <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-800 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <p className="text-[11px] leading-relaxed">{cameraError}</p>
                  </div>
                )}

                {/* Benefits Banner */}
                <div className="p-3.5 rounded-2xl bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 text-xs flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-xl bg-purple-600 text-white flex items-center justify-center shrink-0">
                      <img src="/icons/clay/icon-gift-3d.webp" alt="" className="w-4 h-4 object-contain" />
                    </div>
                    <div>
                      <span className="font-extrabold text-purple-950 block">Nhận Ngay 50 Điểm V-Points</span>
                      <span className="text-[11px] text-purple-700">Tương đương giảm 50.000₫ cho lần đặt hoa kế tiếp</span>
                    </div>
                  </div>
                  <span className="px-2 py-1 rounded-full bg-purple-600 text-white font-mono font-black text-xs shrink-0">
                    +50đ
                  </span>
                </div>

                {/* Manual Input Alternative */}
                <form onSubmit={handleManualCardSubmit} className="space-y-1.5 pt-1">
                  <label className="text-[11px] font-bold text-slate-600 block">
                    Hoặc nhập mã số in dưới mã QR trên thiệp:
                  </label>
                  <div className="flex gap-2 text-xs">
                    <input
                      type="text"
                      value={manualCardCode}
                      onChange={(e) => setManualCardCode(e.target.value)}
                      placeholder="VD: THIEP-VVF8829..."
                      className="glass-input flex-1 py-2 px-3 rounded-xl text-xs font-mono font-bold"
                    />
                    <button
                      type="submit"
                      className="btn-primary py-2 px-4 text-xs font-extrabold rounded-xl whitespace-nowrap cursor-pointer"
                    >
                      Xác Nhận
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        )}

        {/* Bottom Close Button for Mobile Accessibility */}
        <div className="pt-2 border-t border-slate-100 flex justify-end">
          <button
            type="button"
            onClick={handleClose}
            className="w-full sm:w-auto px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold text-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
          >
            <X className="w-3.5 h-3.5" />
            <span>Đóng Cửa Sổ</span>
          </button>
        </div>
      </div>
    </div>
  );
};
