import React, { useState, useEffect } from 'react';
import { Order, OrderStatus } from '../../types';
import {
  ShoppingBag,
  Clock,
  Sparkles,
  Truck,
  CheckCircle2,
  MapPin,
  Upload,
  RotateCcw,
  QrCode,
  CreditCard,
  AlertCircle,
  Image as ImageIcon,
  Timer,
  XCircle,
  Trash2,
  Bell
} from 'lucide-react';
import { OrderQrModal } from '../popups/OrderQrModal';
import { useStore } from '../../context/StoreContext';
import { CURRENT_STORE_CODE } from '../../services/neonService';
import { formatCountdownClock, getSelfCancelPolicyState } from '../../utils/orderLifecycle';

interface CustomerOrdersTabProps {
  orders: Order[];
  statusFilter: 'ALL' | OrderStatus;
  setStatusFilter: (st: 'ALL' | OrderStatus) => void;
  formatPrice: (price: number) => string;
  onReorder: (productId: string, ribbonColor: string, cardMessage: string) => void;
  onUploadBill: (orderId: string, e: React.ChangeEvent<HTMLInputElement>) => void;
  onGoToStore: () => void;
}

const CANCEL_REASONS = [
  'Đổi ý / Muốn chọn mẫu hoa khác',
  'Đặt nhầm thông tin / số lượng',
  'Thay đổi địa chỉ hoặc giờ giao',
  'Tìm được lựa chọn phù hợp hơn'
];

export const CustomerOrdersTab: React.FC<CustomerOrdersTabProps> = ({
  orders,
  statusFilter,
  setStatusFilter,
  formatPrice,
  onReorder,
  onUploadBill,
  onGoToStore
}) => {
  const {
    customerCancelOrder,
    reorderFullOrder,
    customerCancelledHistory,
    removeCancelledHistoryItem,
    clearCancelledHistory,
    showToast
  } = useStore();

  const [selectedQrOrder, setSelectedQrOrder] = useState<Order | null>(null);
  const [previewSampleImage, setPreviewSampleImage] = useState<string | null>(null);
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [confirmCancelOrderId, setConfirmCancelOrderId] = useState<string | null>(null);
  const [cancelReason, setCancelReason] = useState(CANCEL_REASONS[0]);
  const [notifPermission, setNotifPermission] = useState<string>(() =>
    typeof Notification !== 'undefined' ? Notification.permission : 'unsupported'
  );

  useEffect(() => {
    const t = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const handleEnableBrowserNotifications = async () => {
    if (typeof Notification === 'undefined') {
      showToast('Trình duyệt hiện tại không hỗ trợ thông báo đẩy.', 'info');
      return;
    }
    try {
      const perm = await Notification.requestPermission();
      setNotifPermission(perm);
      if (perm === 'granted') {
        showToast('Đã bật thông báo nhắc đơn hàng trên trình duyệt/PWA!', 'success');
      } else {
        showToast('Bạn có thể cấp quyền thông báo trong cài đặt trình duyệt bất cứ lúc nào.', 'info');
      }
    } catch {
      showToast('Không thể yêu cầu quyền thông báo lúc này.', 'info');
    }
  };

  // Khi lọc Đã hủy, gộp thêm lịch sử đơn tự hủy/hết hạn đã lưu gọn 60 ngày trên trình duyệt (khử trùng theo id)
  const liveOrderIds = new Set(orders.map((o) => o.id));
  const mergedCancelledHistory = statusFilter === 'CANCELLED'
    ? customerCancelledHistory.filter((h) => !liveOrderIds.has(h.id))
    : [];

  return (
    <div className="space-y-4">
      {/* Thanh bật thông báo đẩy nhẹ nhàng trên Web / PWA */}
      {notifPermission !== 'granted' && notifPermission !== 'unsupported' && (
        <div className="p-3 rounded-2xl bg-amber-50/80 border border-amber-200 flex items-center justify-between gap-3 flex-wrap text-xs">
          <div className="flex items-center gap-2 text-amber-900">
            <img src="/icons/clay/icon-bell-3d.webp" alt="Thông báo" className="w-5 h-5 object-contain shrink-0" />
            <span>Bật thông báo trình duyệt / ứng dụng để nhận nhắc nhở đơn nháp &amp; trạng thái giao hoa ngay tức thì.</span>
          </div>
          <button
            type="button"
            onClick={handleEnableBrowserNotifications}
            className="px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-[11px] transition-colors cursor-pointer shrink-0"
          >
            Bật thông báo
          </button>
        </div>
      )}

      {/* Order Status Filters */}
      <div className="grid grid-cols-4 sm:flex sm:flex-wrap items-center gap-1 bg-slate-100 p-1.5 rounded-2xl text-[11px] sm:text-xs font-semibold">
        {(['ALL', 'PENDING', 'DRAFT', 'WAITING_DEPOSIT', 'ARRANGING', 'SHIPPING', 'COMPLETED', 'CANCELLED'] as const).map((st) => (
          <button
            key={st}
            onClick={() => setStatusFilter(st)}
            className={`px-2 sm:px-3 py-1.5 rounded-xl transition-all cursor-pointer text-center justify-center flex items-center ${
              statusFilter === st
                ? 'bg-white text-emerald-800 shadow-sm font-bold'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <span className="truncate">
              {st === 'ALL' && 'Tất cả'}
              {st === 'PENDING' && 'Chờ duyệt'}
              {st === 'DRAFT' && 'Chờ TT 100%'}
              {st === 'WAITING_DEPOSIT' && 'Chờ cọc 50%'}
              {st === 'ARRANGING' && 'Đang cắm'}
              {st === 'SHIPPING' && 'Đang giao'}
              {st === 'COMPLETED' && 'Hoàn tất'}
              {st === 'CANCELLED' && `Đã hủy${customerCancelledHistory.length > 0 ? ` (${customerCancelledHistory.length})` : ''}`}
            </span>
          </button>
        ))}
      </div>

      {/* Orders List Content */}
      {orders.length === 0 && mergedCancelledHistory.length === 0 ? (
        <div className="glass-panel p-12 text-center text-slate-400 space-y-3 rounded-3xl border border-slate-200">
          <img src="/icons/clay/icon-orders-3d.webp" alt="Đơn hàng" className="w-12 h-12 mx-auto object-contain drop-shadow-xs" />
          <p className="text-sm font-medium">Chưa có đơn hàng nào trong mục này</p>
          <button
            onClick={onGoToStore}
            className="btn-primary text-xs py-2 px-5 rounded-xl cursor-pointer"
          >
            Khám phá mẫu hoa ngay
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => {
            const stepIndex =
              order.status === 'DRAFT' || order.status === 'PENDING'
                ? 0
                : order.status === 'WAITING_DEPOSIT'
                ? 1
                : order.status === 'ARRANGING'
                ? 2
                : order.status === 'SHIPPING'
                ? 3
                : order.status === 'COMPLETED'
                ? 4
                : -1;

            const cancelPolicy = getSelfCancelPolicyState(order, CURRENT_STORE_CODE, nowMs);
            const isConfirmingThis = confirmCancelOrderId === order.id;

            return (
              <div
                key={order.id}
                className="glass-panel p-5 rounded-3xl space-y-4 border border-slate-200/90 shadow-sm"
              >
                {/* Order Top Meta + Countdown ngay bên dưới mã đơn */}
                <div className="pb-3 border-b border-slate-100 space-y-2">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono font-black text-sm text-emerald-800">
                        #{order.id}
                      </span>
                      <span className="text-xs text-slate-400">• {order.createdAt}</span>
                      {order.isCustomDesign && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-100 text-purple-800 border border-purple-200">
                          Thiết kế riêng
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-800">
                        {formatPrice(order.totalAmount)}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          order.status === 'COMPLETED'
                            ? 'bg-emerald-100 text-emerald-800'
                            : order.status === 'SHIPPING'
                            ? 'bg-sky-100 text-sky-800'
                            : order.status === 'ARRANGING'
                            ? 'bg-purple-100 text-purple-800'
                            : order.status === 'WAITING_DEPOSIT'
                            ? 'bg-blue-100 text-blue-800'
                            : order.status === 'DRAFT'
                            ? 'bg-amber-100 text-amber-900 border border-amber-300'
                            : order.status === 'PENDING'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {order.status === 'DRAFT' && 'Nháp chờ TT 100%'}
                        {order.status === 'PENDING' && 'Tiệm đang duyệt đơn'}
                        {order.status === 'WAITING_DEPOSIT' && 'Chờ cọc 50%'}
                        {order.status === 'ARRANGING' && 'Đang cắm hoa'}
                        {order.status === 'SHIPPING' && 'Shipper đang giao'}
                        {order.status === 'COMPLETED' && 'Đã hoàn thành'}
                        {order.status === 'CANCELLED' && 'Tiệm từ chối / Đã hủy'}
                      </span>
                    </div>
                  </div>

                  {/* Đồng hồ đếm ngược nằm ngay dưới thông tin tên/mã đơn */}
                  {order.isUnpaidFullDraft && order.draftExpiresAtMs && (
                    <div className="flex items-center justify-between gap-2 flex-wrap px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-[11px] font-bold text-amber-900">
                      <span className="flex items-center gap-1.5">
                        <Timer className="w-3.5 h-3.5 text-amber-600 animate-pulse shrink-0" />
                        <span>
                          Giữ đơn &amp; giữ mã còn:{' '}
                          <span className="font-mono text-rose-700">{formatCountdownClock(order.draftExpiresAtMs - nowMs)}</span>
                        </span>
                      </span>
                      {order.draftExpiryLabel && (
                        <span className="text-[10px] font-semibold text-amber-700">
                          ({order.draftExpiryLabel})
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* 5-Step Visual Progress Bar */}
                {order.status !== 'CANCELLED' && (
                  <div className="py-2">
                    <div className="grid grid-cols-5 gap-1.5 text-center">
                      {[
                        { label: 'Duyệt đơn', icon: Clock },
                        { label: 'Cọc / TT', icon: CreditCard },
                        { label: 'Đang cắm', icon: Sparkles },
                        { label: 'Đang giao', icon: Truck },
                        { label: 'Đã giao', icon: CheckCircle2 }
                      ].map((s, idx) => {
                        const isDone = stepIndex >= idx;
                        const isCurrent = stepIndex === idx;
                        const IconComp = s.icon;
                        return (
                          <div key={s.label} className="flex flex-col items-center">
                            <div
                              className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center mb-1 text-xs font-bold transition-all ${
                                isDone
                                  ? 'bg-emerald-600 text-white shadow-sm'
                                  : 'bg-slate-100 text-slate-400'
                              } ${isCurrent ? 'ring-2 ring-emerald-400 ring-offset-2' : ''}`}
                            >
                              <IconComp className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                            </div>
                            <span
                              className={`text-[9px] sm:text-[10px] ${
                                isDone ? 'font-bold text-emerald-800' : 'text-slate-400'
                              }`}
                            >
                              {s.label}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Order Status Contextual Action Box */}
                {order.status === 'DRAFT' && (
                  <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 text-xs space-y-2.5">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div>
                        <div className="font-bold text-amber-950 flex items-center gap-1.5">
                          <Timer className="w-4 h-4 text-amber-600 shrink-0" />
                          <span>Đơn nháp chờ thanh toán 100% ({formatPrice(order.totalAmount)})</span>
                        </div>
                        <p className="text-[11px] text-amber-800 mt-0.5">
                          Voucher &amp; Hoa Xu đã dùng được tạm giữ riêng cho đơn này. Vui lòng quét VietQR và tải biên lai trước khi hết giờ.
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedQrOrder(order)}
                          className="py-1.5 px-3 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-xl text-xs flex items-center gap-1 cursor-pointer shadow-xs"
                        >
                          <img src="/icons/clay/icon-qr-3d.webp" alt="" className="w-3.5 h-3.5 object-contain" />
                          <span>Mở Mã VietQR</span>
                        </button>
                        <label className="py-1.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl text-xs flex items-center gap-1 cursor-pointer shadow-xs">
                          <img src="/icons/clay/icon-upload-image-3d.webp" alt="" className="w-3.5 h-3.5 object-contain" />
                          <span>Tải Ảnh Bill TT 100%</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => onUploadBill(order.id, e)}
                          />
                        </label>
                      </div>
                    </div>
                  </div>
                )}

                {order.status === 'PENDING' && (
                  <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-1">
                    <div className="flex items-center gap-1.5 font-bold">
                      <img src="/icons/2d-clean/icon-clock-2d.webp" alt="" className="w-4 h-4 object-contain shrink-0" />
                      <span>Tiệm đang kiểm tra nguồn hoa &amp; lịch cắm (3-5 phút)</span>
                    </div>
                    <p className="text-[11px] text-amber-800">
                      Để đảm bảo hoa tươi 100% đúng mẫu bạn chọn, tiệm đang xác nhận tồn kho. Khi tiệm duyệt nhận đơn, bạn sẽ nhận được thông báo để chuyển cọc 50%!
                    </p>
                  </div>
                )}

                {order.status === 'WAITING_DEPOSIT' && (
                  <div className="p-3 rounded-2xl bg-blue-50 border border-blue-200 text-xs space-y-2.5">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div>
                        <div className="font-bold text-blue-900 flex items-center gap-1.5">
                          <img src="/icons/clay/icon-pricing-3d.webp" alt="" className="w-4 h-4 object-contain shrink-0" />
                          <span>Tiệm đã duyệt nhận đơn! Mời bạn chuyển cọc 50%</span>
                        </div>
                        <p className="text-[11px] text-blue-800 mt-0.5">
                          Số tiền cọc: <strong className="text-emerald-700 font-extrabold">{formatPrice(order.depositAmount)}</strong> (50% tổng đơn)
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedQrOrder(order)}
                          className="py-1.5 px-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl text-xs flex items-center gap-1 cursor-pointer shadow-xs"
                        >
                          <img src="/icons/clay/icon-qr-3d.webp" alt="" className="w-3.5 h-3.5 object-contain" />
                          <span>Mở Mã VietQR Cọc</span>
                        </button>
                        <label className="py-1.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl text-xs flex items-center gap-1 cursor-pointer shadow-xs">
                          <img src="/icons/clay/icon-upload-image-3d.webp" alt="" className="w-3.5 h-3.5 object-contain" />
                          <span>{order.paymentBillImage ? 'Gửi lại Bill' : 'Tải Ảnh Bill Cọc'}</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => onUploadBill(order.id, e)}
                          />
                        </label>
                      </div>
                    </div>

                    {order.depositStatus === 'REJECTED' && (
                      <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-[11px] space-y-1">
                        <div className="font-bold flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 text-rose-600" />
                          <span>Biên lai cọc trước đó chưa được duyệt:</span>
                        </div>
                        <div>{order.depositRejectReason || 'Số tiền cọc chưa khớp hoặc ảnh chụp không rõ ràng. Vui lòng chuyển đủ và gửi lại biên lai.'}</div>
                      </div>
                    )}

                    {order.paymentBillImage && order.depositStatus !== 'REJECTED' && (
                      <div className="flex items-center gap-2 p-2 rounded-xl bg-emerald-100/70 text-emerald-800 text-[11px]">
                        <img src="/icons/2d-clean/icon-check-circle-2d.webp" alt="" className="w-3.5 h-3.5 object-contain shrink-0" />
                        <span>Đã gửi ảnh biên lai cọc • Đang chờ tiệm kiểm tra tài khoản</span>
                      </div>
                    )}
                  </div>
                )}

                {order.status === 'CANCELLED' && (
                  <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-900 space-y-1">
                    <div className="font-bold flex items-center gap-1">
                      <AlertCircle className="w-4 h-4 text-rose-600" />
                      <span>Đơn hàng đã hủy</span>
                    </div>
                    {order.cancellationReason && (
                      <p className="text-[11px] text-rose-800">
                        Lý do: <strong>{order.cancellationReason}</strong>
                      </p>
                    )}
                    <p className="text-[11px] text-slate-500 italic">
                      Hoa Xu &amp; Voucher còn hiệu lực (nếu có) đã được hoàn trả về tài khoản của bạn.
                    </p>
                  </div>
                )}

                {order.status === 'COMPLETED' && (
                  <div className="p-2.5 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between text-xs text-emerald-900">
                    <div className="flex items-center gap-1.5 font-bold">
                      <img src="/icons/2d-clean/icon-check-circle-2d.webp" alt="" className="w-4 h-4 object-contain shrink-0" />
                      <span>Giao hoa thành công!</span>
                    </div>
                    {order.pointsAwarded && order.pointsAwarded > 0 ? (
                      <span className="font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full text-[11px]">
                        🎉 +{order.pointsAwarded} điểm thưởng
                      </span>
                    ) : null}
                  </div>
                )}

                {order.isBillArchived && (
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200/80 text-[11px] text-slate-500">
                    <img src="/icons/2d-clean/icon-check-circle-2d.webp" alt="" className="w-3.5 h-3.5 object-contain shrink-0" />
                    <span>Biên lai cọc VietQR đã được kế toán đối soát &amp; lưu trữ kho đám mây an toàn</span>
                  </div>
                )}

                {/* Custom Design Sample Image Button */}
                {order.customDesignSampleImage && (
                  <div className="flex items-center gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => setPreviewSampleImage(order.customDesignSampleImage || null)}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-purple-700 hover:text-purple-900 bg-purple-50 px-2.5 py-1 rounded-lg border border-purple-200"
                    >
                      <ImageIcon className="w-3.5 h-3.5" />
                      <span>Xem ảnh mẫu yêu cầu</span>
                    </button>
                  </div>
                )}

                {/* Order Items */}
                <div className="space-y-2">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between text-xs py-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-emerald-700">{item.quantity}x</span>
                        <span className="font-semibold text-slate-800">{item.productName}</span>
                        <span className="text-[11px] text-slate-400">({item.ribbonColor})</span>
                      </div>
                      <span className="font-bold text-slate-700">{formatPrice(item.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>

                {/* Delivery & Recipient Meta */}
                <div className="p-3 rounded-2xl bg-slate-50/90 text-xs text-slate-600 space-y-1">
                  <div className="flex items-center gap-1.5">
                    <img src="/icons/2d-clean/icon-map-pin-2d.webp" alt="" className="w-3.5 h-3.5 object-contain shrink-0" />
                    <span>
                      Người nhận: <strong>{order.recipientName}</strong> ({order.recipientPhone}) • {order.recipientAddress}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <img src="/icons/2d-clean/icon-clock-2d.webp" alt="" className="w-3.5 h-3.5 object-contain shrink-0" />
                    <span>Thời gian: {order.deliveryDate} ({order.deliveryTimeSlot})</span>
                  </div>
                  {order.cardMessage && (
                    <div className="text-[11px] text-slate-500 italic pl-5">
                      Lời chúc thiệp: "{order.cardMessage}"
                    </div>
                  )}
                </div>

                {/* Hộp xác nhận tự hủy đơn (trong 30 phút chưa cọc / đơn nháp TT 100%) */}
                {isConfirmingThis && (
                  <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 space-y-2.5 text-xs animate-in fade-in">
                    <div className="font-bold text-rose-900 flex items-center gap-1.5">
                      <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                      <span>Xác nhận tự hủy đơn #{order.id} (Hoàn Hoa Xu &amp; Voucher còn hạn)</span>
                    </div>
                    <select
                      value={cancelReason}
                      onChange={(e) => setCancelReason(e.target.value)}
                      className="w-full px-2.5 py-1.5 rounded-xl bg-white border border-rose-200 text-xs text-slate-800"
                    >
                      {CANCEL_REASONS.map((r) => (
                        <option key={r} value={r}>{r}</option>
                      ))}
                    </select>
                    <div className="flex items-center gap-2 justify-end">
                      <button
                        type="button"
                        onClick={() => setConfirmCancelOrderId(null)}
                        className="px-3 py-1.5 rounded-xl bg-white text-slate-600 border border-slate-200 font-semibold text-xs cursor-pointer"
                      >
                        Giữ lại đơn
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (customerCancelOrder(order.id, cancelReason)) {
                            setConfirmCancelOrderId(null);
                          }
                        }}
                        className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs cursor-pointer shadow-xs"
                      >
                        Xác nhận Hủy Đơn
                      </button>
                    </div>
                  </div>
                )}

                {!cancelPolicy.canCancel && cancelPolicy.reasonBlocked && order.status !== 'COMPLETED' && order.status !== 'CANCELLED' && (
                  <div className="text-[11px] text-slate-400 italic">
                    ℹ️ {cancelPolicy.reasonBlocked}
                  </div>
                )}

                {/* Actions: Mã QR Nhận Hoa, Tự Hủy & Reorder */}
                <div className="flex items-center justify-between pt-1 border-t border-slate-100 flex-wrap gap-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <button
                      type="button"
                      onClick={() => setSelectedQrOrder(order)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-xs font-bold border border-emerald-200 transition-colors cursor-pointer shadow-2xs"
                      title="Bấm để hiển thị mã QR xuất trình cho Shipper nhận hoa và tích điểm"
                    >
                      <img src="/icons/clay/icon-qr-3d.webp" alt="" className="w-3.5 h-3.5 object-contain shrink-0" />
                      <span>Mã QR Nhận Hoa</span>
                    </button>

                    {cancelPolicy.canCancel && !isConfirmingThis && (
                      <button
                        type="button"
                        onClick={() => {
                          setConfirmCancelOrderId(order.id);
                          setCancelReason(CANCEL_REASONS[0]);
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold border border-rose-200 transition-colors cursor-pointer"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        <span>
                          {cancelPolicy.isDraft
                            ? 'Hủy đơn nháp'
                            : `Tự hủy (còn ${Math.max(1, Math.ceil(cancelPolicy.remainingCancelMs / 60000))}p)`}
                        </span>
                      </button>
                    )}
                  </div>

                  <button
                    onClick={() => {
                      if (order.items && order.items.length > 0) {
                        reorderFullOrder(order.items, order.cardMessage);
                      } else {
                        onReorder(order.items[0]?.productId, order.items[0]?.ribbonColor, order.cardMessage);
                      }
                    }}
                    className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:text-emerald-900 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Mua lại đơn này</span>
                  </button>
                </div>
              </div>
            );
          })}

          {/* Lịch sử đơn tự hủy / hết hạn lưu 60 ngày trên trình duyệt khách hàng */}
          {statusFilter === 'CANCELLED' && mergedCancelledHistory.length > 0 && (
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between gap-2 flex-wrap px-1">
                <div>
                  <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wide">
                    Lịch Sử Đơn Đã Hủy / Tự Hủy Lưu Trên Trình Duyệt (60 ngày)
                  </h4>
                  <p className="text-[11px] text-slate-500">
                    Lưu gọn để bạn bấm Mua lại nhanh bất cứ lúc nào (tự xóa sau 60 ngày hoặc tối đa 50 đơn).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={clearCancelledHistory}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-slate-100 hover:bg-rose-100 text-slate-600 hover:text-rose-700 text-[11px] font-bold transition-colors cursor-pointer"
                >
                  <img src="/icons/2d-clean/icon-trash-2d.webp" alt="" className="w-3 h-3 object-contain" />
                  <span>Xóa tất cả lịch sử</span>
                </button>
              </div>

              {mergedCancelledHistory.map((hist) => (
                <div
                  key={hist.id}
                  className="glass-panel p-4 rounded-3xl border border-rose-200/80 bg-white/95 space-y-3 shadow-xs"
                >
                  <div className="flex items-center justify-between flex-wrap gap-2 pb-2 border-b border-slate-100">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono font-black text-sm text-slate-800">#{hist.id}</span>
                      <span className="text-[11px] text-slate-400">• {hist.createdAt}</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-100 text-rose-800">
                        {hist.cancelledBy === 'CUSTOMER'
                          ? 'Bạn đã tự hủy'
                          : hist.cancelledBy === 'SYSTEM_EXPIRED'
                          ? 'Hết hạn đơn nháp'
                          : 'Đã hủy'}
                      </span>
                    </div>
                    <span className="text-xs font-extrabold text-slate-800">{formatPrice(hist.totalAmount)}</span>
                  </div>

                  <div className="space-y-1 text-xs">
                    {hist.items.map((it, idx) => (
                      <div key={idx} className="flex items-center justify-between text-slate-700">
                        <span>
                          <strong className="text-emerald-700">{it.quantity}x</strong> {it.productName}
                        </span>
                        <span className="font-semibold">{formatPrice(it.price * it.quantity)}</span>
                      </div>
                    ))}
                  </div>

                  {hist.cancellationReason && (
                    <p className="text-[11px] text-slate-500 italic">Lý do: {hist.cancellationReason}</p>
                  )}

                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 gap-2">
                    <button
                      type="button"
                      onClick={() => removeCancelledHistoryItem(hist.id)}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400 hover:text-rose-600 cursor-pointer"
                    >
                      <img src="/icons/2d-clean/icon-trash-2d.webp" alt="" className="w-3.5 h-3.5 object-contain" />
                      <span>Xóa dòng này</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => reorderFullOrder(hist.items, hist.cardMessage)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Mua Lại Trọn Đơn</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Modal QR Code cho đơn hàng */}
      <OrderQrModal
        order={selectedQrOrder}
        isOpen={Boolean(selectedQrOrder)}
        onClose={() => setSelectedQrOrder(null)}
        formatPrice={formatPrice}
      />

      {/* Modal Preview ảnh mẫu thiết kế riêng */}
      {previewSampleImage && (
        <div
          className="fixed inset-0 z-[100060] bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setPreviewSampleImage(null)}
        >
          <div
            className="bg-white p-4 rounded-3xl max-w-md w-full space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="font-bold text-xs text-slate-800">Ảnh mẫu thiết kế riêng</span>
              <button
                type="button"
                onClick={() => setPreviewSampleImage(null)}
                className="text-xs text-slate-400 hover:text-slate-800 font-bold"
              >
                Đóng
              </button>
            </div>
            <div className="rounded-2xl overflow-hidden max-h-96 border border-slate-200">
              <img src={previewSampleImage} alt="Mẫu thiết kế" className="w-full h-full object-contain" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
