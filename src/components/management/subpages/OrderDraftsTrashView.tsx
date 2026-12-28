import React, { useState, useEffect, useMemo } from 'react';
import {
  ArrowLeft,
  Search,
  Timer,
  Trash2,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Archive,
  Clock,
  CheckSquare,
  Square,
  ShieldAlert
} from 'lucide-react';
import { Order } from '../../../types';
import {
  formatCountdownClock,
  parseOrderCreatedAtMs,
  SEVEN_DAYS_MS,
  THIRTY_DAYS_MS
} from '../../../utils/orderLifecycle';
import { ActionConfirmModal } from '../ManagementModals';

interface OrderDraftsTrashViewProps {
  orders: Order[];
  initialTab?: 'DRAFTS' | 'TRASH';
  formatPrice: (p: number) => string;
  onBack: () => void;
  onPromoteDraft: (orderId: string) => void;
  onMarkRefunded: (orderId: string) => void;
  onDeleteOrder: (orderId: string) => boolean;
  onDeleteMultiple: (ids: string[]) => void;
}

export const OrderDraftsTrashView: React.FC<OrderDraftsTrashViewProps> = ({
  orders,
  initialTab = 'DRAFTS',
  formatPrice,
  onBack,
  onPromoteDraft,
  onMarkRefunded,
  onDeleteOrder,
  onDeleteMultiple
}) => {
  const [activeTab, setActiveTab] = useState<'DRAFTS' | 'TRASH'>(initialTab);
  const [searchQuery, setSearchQuery] = useState('');
  const [trashSubFilter, setTrashSubFilter] = useState<'ALL' | 'PENDING_REFUND'>('ALL');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [orderToDelete, setOrderToDelete] = useState<Order | null>(null);
  const [isBulkDeleteOpen, setIsBulkDeleteOpen] = useState(false);
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    const t = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const draftOrders = useMemo(
    () => orders.filter((o) => o.status === 'DRAFT' || Boolean(o.isUnpaidFullDraft)),
    [orders]
  );

  const cancelledOrders = useMemo(
    () => orders.filter((o) => o.status === 'CANCELLED'),
    [orders]
  );

  const pendingRefundCount = useMemo(
    () => cancelledOrders.filter((o) => o.refundStatus === 'PENDING_REFUND').length,
    [cancelledOrders]
  );

  const filteredList = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const base = activeTab === 'DRAFTS' ? draftOrders : cancelledOrders;
    return base.filter((o) => {
      if (activeTab === 'TRASH' && trashSubFilter === 'PENDING_REFUND' && o.refundStatus !== 'PENDING_REFUND') {
        return false;
      }
      if (!q) return true;
      return (
        o.id.toLowerCase().includes(q) ||
        (o.senderName || '').toLowerCase().includes(q) ||
        (o.senderPhone || '').includes(q) ||
        (o.recipientName || '').toLowerCase().includes(q) ||
        (o.customerEmail || '').toLowerCase().includes(q)
      );
    });
  }, [activeTab, draftOrders, cancelledOrders, searchQuery, trashSubFilter]);

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const toggleSelectAll = () => {
    const ids = filteredList.map((o) => o.id);
    if (ids.length > 0 && ids.every((id) => selectedIds.includes(id))) {
      setSelectedIds([]);
    } else {
      setSelectedIds(ids);
    }
  };

  return (
    <div className="glass-panel p-5 sm:p-6 space-y-5 animate-in fade-in">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 flex-wrap pb-3 border-b border-slate-200/80">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="p-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-600 transition-colors cursor-pointer"
            title="Quay lại danh sách đơn vận hành"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <Archive className="w-5 h-5 text-amber-600" />
              <span>Quản Lý Đơn Nháp &amp; Thùng Rác Đơn Hủy</span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Tách biệt hoàn toàn khỏi danh sách vận hành chính • Đơn nháp giữ tối đa 30 ngày • Đơn hủy tự xóa sau 7 ngày (giữ lại đơn chờ hoàn cọc)
            </p>
          </div>
        </div>
      </div>

      {/* Sub-tabs & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-2xl w-fit">
          <button
            type="button"
            onClick={() => {
              setActiveTab('DRAFTS');
              setSelectedIds([]);
            }}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'DRAFTS'
                ? 'bg-amber-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Timer className="w-3.5 h-3.5" />
            <span>Đơn Nháp &amp; Chờ TT 100% ({draftOrders.length})</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('TRASH');
              setSelectedIds([]);
            }}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'TRASH'
                ? 'bg-rose-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <img src="/icons/2d-clean/icon-trash-2d.webp" alt="" className="w-3.5 h-3.5 object-contain" />
            <span>Thùng Rác Đơn Hủy ({cancelledOrders.length})</span>
          </button>
        </div>

        <div className="relative flex-1 max-w-md">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm mã đơn, tên khách, SĐT, email..."
            className="glass-input w-full text-xs py-2 !pl-9 pr-3 rounded-xl font-mono"
          />
          <img src="/icons/2d-clean/icon-search-2d.webp" alt="" className="w-4 h-4 object-contain absolute left-3 top-2.5 pointer-events-none" />
        </div>
      </div>

      {/* Trash sub-filter & Bulk Bar */}
      <div className="flex items-center justify-between gap-3 flex-wrap bg-slate-50/90 p-3 rounded-2xl border border-slate-200/80 text-xs">
        <div className="flex items-center gap-2 flex-wrap">
          {activeTab === 'TRASH' && (
            <>
              <button
                type="button"
                onClick={() => setTrashSubFilter('ALL')}
                className={`px-2.5 py-1 rounded-lg font-bold cursor-pointer ${
                  trashSubFilter === 'ALL' ? 'bg-slate-800 text-white' : 'bg-white border border-slate-200 text-slate-600'
                }`}
              >
                Tất cả ({cancelledOrders.length})
              </button>
              <button
                type="button"
                onClick={() => setTrashSubFilter('PENDING_REFUND')}
                className={`px-2.5 py-1 rounded-lg font-bold cursor-pointer flex items-center gap-1 ${
                  trashSubFilter === 'PENDING_REFUND'
                    ? 'bg-amber-600 text-white'
                    : 'bg-amber-50 border border-amber-200 text-amber-900'
                }`}
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>Chờ đối soát hoàn cọc ({pendingRefundCount})</span>
              </button>
            </>
          )}

          {filteredList.length > 0 && (
            <button
              type="button"
              onClick={toggleSelectAll}
              className="text-xs font-bold text-indigo-700 hover:underline cursor-pointer ml-1"
            >
              {filteredList.every((o) => selectedIds.includes(o.id)) ? 'Bỏ chọn tất cả' : `Chọn tất cả (${filteredList.length})`}
            </button>
          )}
        </div>

        {selectedIds.length > 0 && (
          <button
            type="button"
            onClick={() => setIsBulkDeleteOpen(true)}
            className="px-3.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow-xs"
          >
            <img src="/icons/2d-clean/icon-trash-2d.webp" alt="" className="w-3.5 h-3.5 object-contain" />
            <span>Xóa vĩnh viễn ({selectedIds.length})</span>
          </button>
        )}
      </div>

      {/* Items List */}
      {filteredList.length === 0 ? (
        <div className="py-12 text-center text-slate-400 text-xs bg-white/70 rounded-3xl border border-dashed border-slate-200">
          {activeTab === 'DRAFTS'
            ? 'Không có đơn nháp hoặc đơn chờ TT 100% nào.'
            : 'Thùng rác đơn hủy hiện đang trống.'}
        </div>
      ) : (
        <div className="space-y-3">
          {filteredList.map((order) => {
            const isSelected = selectedIds.includes(order.id);
            const baseMs = order.cancelledAtMs || order.draftCreatedAtMs || parseOrderCreatedAtMs(order);
            const retentionDaysLeft =
              activeTab === 'TRASH'
                ? Math.max(0, Math.ceil((baseMs + SEVEN_DAYS_MS - nowMs) / (24 * 60 * 60 * 1000)))
                : Math.max(0, Math.ceil((baseMs + THIRTY_DAYS_MS - nowMs) / (24 * 60 * 60 * 1000)));

            return (
              <div
                key={order.id}
                className={`p-4 rounded-2xl bg-white border transition-all space-y-2.5 shadow-2xs ${
                  isSelected ? 'border-rose-400 ring-2 ring-rose-200' : 'border-slate-200/90'
                }`}
              >
                <div className="flex items-start justify-between gap-2 flex-wrap">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <button
                        type="button"
                        onClick={() => toggleSelect(order.id)}
                        className="text-slate-400 hover:text-rose-600 cursor-pointer"
                      >
                        {isSelected ? <CheckSquare className="w-4 h-4 text-rose-600" /> : <Square className="w-4 h-4" />}
                      </button>
                      <span className="font-mono font-black text-sm text-purple-900">#{order.id}</span>
                      <span className="text-xs text-slate-400">• {order.createdAt}</span>
                      {order.isUnpaidFullDraft ? (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300">
                          Chờ TT 100%
                        </span>
                      ) : order.status === 'DRAFT' ? (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                          Nháp nội bộ (30 ngày)
                        </span>
                      ) : null}

                      {order.refundStatus === 'PENDING_REFUND' && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 border border-rose-300 flex items-center gap-1">
                          <AlertTriangle className="w-3 h-3" />
                          Chờ hoàn cọc ({formatPrice(order.depositAmount || 0)})
                        </span>
                      )}
                      {order.refundStatus === 'REFUNDED' && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                          ✓ Đã hoàn cọc
                        </span>
                      )}
                    </div>

                    {/* Countdown ngay dưới mã đơn */}
                    {order.isUnpaidFullDraft && order.draftExpiresAtMs ? (
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200 text-[11px] font-bold text-amber-900">
                        <Timer className="w-3.5 h-3.5 text-amber-600 animate-pulse" />
                        <span>Hết hạn thanh toán sau: {formatCountdownClock(order.draftExpiresAtMs - nowMs)}</span>
                        {order.draftExpiryLabel && <span className="text-[10px] text-amber-700">({order.draftExpiryLabel})</span>}
                      </div>
                    ) : order.refundStatus !== 'PENDING_REFUND' ? (
                      <div className="inline-flex items-center gap-1 text-[11px] text-slate-500">
                        <img src="/icons/2d-clean/icon-clock-2d.webp" alt="" className="w-3 h-3 object-contain" />
                        <span>Tự động xóa khỏi thùng rác sau: Còn {retentionDaysLeft} ngày</span>
                      </div>
                    ) : (
                      <div className="inline-flex items-center gap-1 text-[11px] font-semibold text-rose-700">
                        <ShieldAlert className="w-3 h-3" />
                        <span>Được bảo vệ không tự xóa cho tới khi đánh dấu Đã hoàn cọc</span>
                      </div>
                    )}
                  </div>

                  <div className="text-right">
                    <div className="text-sm font-black text-slate-900">{formatPrice(order.totalAmount)}</div>
                    <div className="text-[11px] text-slate-500">
                      {order.senderName} • {order.senderPhone}
                    </div>
                  </div>
                </div>

                {order.cancellationReason && (
                  <p className="text-[11px] text-rose-700 bg-rose-50/70 px-2.5 py-1.5 rounded-lg border border-rose-100">
                    Lý do: <strong>{order.cancellationReason}</strong>
                  </p>
                )}

                <div className="flex items-center justify-between gap-2 flex-wrap pt-2 border-t border-slate-100 text-xs">
                  <div className="text-slate-600 truncate max-w-md">
                    {order.items.map((it) => `${it.quantity}x ${it.productName}`).join(', ')}
                  </div>

                  <div className="flex items-center gap-2 flex-wrap">
                    {order.status === 'CANCELLED' && order.refundStatus === 'PENDING_REFUND' && (
                      <button
                        type="button"
                        onClick={() => onMarkRefunded(order.id)}
                        className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1 cursor-pointer"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Đánh dấu Đã hoàn cọc</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => onPromoteDraft(order.id)}
                      className="px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-200 font-bold text-xs flex items-center gap-1 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>{activeTab === 'DRAFTS' ? 'Kích hoạt Chờ duyệt' : 'Khôi phục đơn'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setOrderToDelete(order)}
                      className="px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-bold text-xs flex items-center gap-1 cursor-pointer"
                    >
                      <img src="/icons/2d-clean/icon-trash-2d.webp" alt="" className="w-3.5 h-3.5 object-contain" />
                      <span>Xóa vĩnh viễn</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <ActionConfirmModal
        isOpen={Boolean(orderToDelete)}
        onClose={() => setOrderToDelete(null)}
        onConfirm={() => {
          if (orderToDelete) {
            onDeleteOrder(orderToDelete.id);
            setSelectedIds((prev) => prev.filter((id) => id !== orderToDelete.id));
            setOrderToDelete(null);
          }
        }}
        title={orderToDelete ? `Xóa vĩnh viễn đơn #${orderToDelete.id}` : 'Xác nhận xóa'}
        message="Toàn bộ dữ liệu đơn này sẽ bị xóa khỏi trình duyệt & máy chủ. Không thể hoàn tác."
        confirmText="Xóa vĩnh viễn"
        type="danger"
      />

      <ActionConfirmModal
        isOpen={isBulkDeleteOpen}
        onClose={() => setIsBulkDeleteOpen(false)}
        onConfirm={() => {
          onDeleteMultiple(selectedIds);
          setSelectedIds([]);
          setIsBulkDeleteOpen(false);
        }}
        title={`Xóa ${selectedIds.length} đơn đã chọn`}
        message="Bạn có chắc chắn muốn xóa vĩnh viễn các đơn đã chọn khỏi hệ thống không?"
        confirmText={`Xóa ${selectedIds.length} đơn`}
        type="danger"
      />
    </div>
  );
};
