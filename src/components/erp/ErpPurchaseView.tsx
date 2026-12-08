'use client';

import React, { useState } from 'react';
import { Plus, Anchor, CheckCircle2, Trash2, Minus, X } from 'lucide-react';
import { PurchaseRecord, ErpInventoryItem, PaymentMode } from '../../types/erp';
import { formatINR, formatShortTime } from './useErpStore';
import { getErpTheme } from './erpTheme';
import { ErpConfirmDeleteModal } from './ErpConfirmDeleteModal';

interface ErpPurchaseViewProps {
  isDark: boolean;
  purchases: PurchaseRecord[];
  inventory: ErpInventoryItem[];
  globalSearch?: string;
  onAddClick: () => void;
  onMarkPaid: (id: string, mode: PaymentMode) => void;
  onDeletePurchase: (id: string) => void;
  onUpdateStockQty: (itemId: string, nextQty: number) => void;
}

export const ErpPurchaseView: React.FC<ErpPurchaseViewProps> = ({
  isDark,
  purchases,
  inventory,
  globalSearch = '',
  onAddClick,
  onMarkPaid,
  onDeletePurchase,
  onUpdateStockQty,
}) => {
  const t = getErpTheme(isDark);
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'PAID' | 'DUE'>('ALL');
  const [confirmPurchase, setConfirmPurchase] = useState<PurchaseRecord | null>(null);
  const [settleMode, setSettleMode] = useState<PaymentMode>('UPI');
  const [deleteTarget, setDeleteTarget] = useState<PurchaseRecord | null>(null);

  const query = globalSearch.trim().toLowerCase();

  const filtered = purchases.filter((p) => {
    const matchesStatus =
      statusFilter === 'ALL' ? true : statusFilter === 'PAID' ? p.isPaid : !p.isPaid;
    const matchesSearch =
      !query ||
      p.itemName.toLowerCase().includes(query) ||
      p.supplier.toLowerCase().includes(query) ||
      p.billNo.toLowerCase().includes(query);
    return matchesStatus && matchesSearch;
  });

  const totalPurchased = filtered.reduce((acc, p) => acc + p.total, 0);
  const dueTotal = purchases.filter((p) => !p.isPaid).reduce((acc, p) => acc + p.total, 0);

  const handleConfirmPayment = () => {
    if (!confirmPurchase) return;
    onMarkPaid(confirmPurchase.id, settleMode);
    setConfirmPurchase(null);
  };

  return (
    <div className="space-y-4">
      {/* Summary & Action */}
      <div className={`${t.card} p-5 flex items-center justify-between gap-3`}>
        <div>
          <span className={`text-xs font-semibold block ${t.muted}`}>
            Wholesale Shop Purchases
          </span>
          <div className="flex flex-wrap items-baseline gap-2.5 mt-1">
            <span className={`text-2xl font-bold font-mono tabular-nums ${t.heading}`}>
              {formatINR(totalPurchased)}
            </span>
            {dueTotal > 0 && (
              <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${t.dueBadge}`}>
                {formatINR(dueTotal)} shop due
              </span>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={onAddClick}
          className={`h-10 px-4 rounded-xl text-xs flex items-center gap-1.5 shrink-0 active:scale-95 transition-transform ${t.primaryBtn}`}
        >
          <Plus className={`w-4 h-4 stroke-[2.5] ${t.primaryBtnIcon}`} />
          <span>Buy Fish</span>
        </button>
      </div>

      {/* Filter Pills */}
      <div className="flex items-center gap-1.5">
        {(
          [
            { id: 'ALL', label: 'All Bills' },
            { id: 'PAID', label: 'Paid' },
            { id: 'DUE', label: 'Wholesale Credit' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setStatusFilter(tab.id)}
            className={`h-9 px-3.5 rounded-xl text-xs transition-all ${
              statusFilter === tab.id ? t.pillActive : t.pillInactive
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Purchase Bills */}
      <div className={`${t.card} divide-y ${t.divider} overflow-hidden`}>
        {filtered.length === 0 ? (
          <div className={`py-12 text-center ${t.muted}`}>
            <Anchor className="w-8 h-8 mx-auto mb-2 opacity-40" />
            <p className={`text-sm font-bold ${t.heading}`}>No wholesale bills here</p>
          </div>
        ) : (
          filtered.map((pur) => (
            <div
              key={pur.id}
              className={`p-4 sm:px-5 flex items-center justify-between gap-3 transition-colors ${t.hoverRow}`}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className={`text-[11px] font-mono font-bold ${t.muted}`}>
                    {pur.billNo}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-lg text-[10px] font-bold ${
                      pur.isPaid ? t.incomeIconBg : t.dueBadge
                    }`}
                  >
                    {pur.isPaid ? `Paid (${pur.paymentMode})` : 'Credit Due'}
                  </span>
                </div>
                <p className={`text-sm font-bold truncate mt-0.5 ${t.heading}`}>
                  {pur.itemName} • {pur.quantity} {pur.unit}
                </p>
                <p className={`text-xs mt-0.5 ${t.muted}`}>
                  {pur.supplier} @ {formatINR(pur.costPerUnit)}/{pur.unit}
                </p>
                <p className={`text-[11px] opacity-75 mt-0.5 ${t.muted}`}>
                  {formatShortTime(pur.timestamp)}
                </p>
              </div>

              <div className="flex flex-col items-end gap-1.5 shrink-0">
                <span className={`text-base font-bold font-mono tabular-nums ${t.outcomeText}`}>
                  {formatINR(pur.total)}
                </span>
                <div className="flex items-center gap-1">
                  {!pur.isPaid && (
                    <button
                      type="button"
                      onClick={() => {
                        setSettleMode('UPI');
                        setConfirmPurchase(pur);
                      }}
                      className={`px-2.5 py-1 rounded-lg text-[11px] flex items-center gap-1 active:scale-95 transition-transform ${t.primaryBtn}`}
                    >
                      <CheckCircle2 className={`w-3 h-3 ${t.primaryBtnIcon}`} />
                      Pay Shop
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(pur)}
                    aria-label="Delete purchase"
                    className={`p-1.5 rounded-lg transition-colors opacity-60 hover:opacity-100 hover:text-rose-500 ${t.muted}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Compact Car Icebox Stock + Margin & Quick Adjustment */}
      <div className={`${t.card} p-5`}>
        <div className="flex items-center justify-between mb-3">
          <h3 className={`text-sm font-bold ${t.heading}`}>
            Car Stock &amp; Profit Margin
          </h3>
          <span className={`text-[11px] ${t.muted}`}>Adjust leftover stock</span>
        </div>
        <div className={`divide-y ${t.divider}`}>
          {inventory.map((item) => {
            const margin = item.retailRate - item.costRate;
            return (
              <div key={item.id} className="py-2.5 flex items-center justify-between gap-2 text-xs">
                <div className="min-w-0">
                  <p className={`font-bold truncate ${t.heading}`}>{item.name}</p>
                  <p className={`text-[11px] font-mono ${t.muted}`}>
                    Buy {formatINR(item.costRate)} → Sell {formatINR(item.retailRate)} (
                    <span className={`font-bold ${t.incomeText}`}>
                      +{formatINR(margin)}/{item.unit}
                    </span>
                    )
                  </p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => onUpdateStockQty(item.id, Math.max(0, item.stockQty - (item.unit === 'pack' ? 1 : 0.5)))}
                    aria-label="Decrease stock"
                    className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                      isDark
                        ? 'border border-white/[0.1] bg-[#0B0B0D] text-[#9E9990] hover:text-[#E2B866]'
                        : 'border border-slate-200 bg-[#F3F8FC] text-[#5A748A] hover:text-[#00629B]'
                    }`}
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span
                    className={`font-mono font-bold px-2 py-1 rounded-lg min-w-[64px] text-center ${
                      item.stockQty <= 5
                        ? t.dueBadge
                        : isDark
                        ? 'bg-white/[0.05] text-[#F5F0E6]'
                        : 'bg-[#F3F8FC] text-[#0B253A]'
                    }`}
                  >
                    {item.stockQty} {item.unit}
                  </span>
                  <button
                    type="button"
                    onClick={() => onUpdateStockQty(item.id, item.stockQty + (item.unit === 'pack' ? 1 : 0.5))}
                    aria-label="Increase stock"
                    className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                      isDark
                        ? 'border border-white/[0.1] bg-[#0B0B0D] text-[#9E9990] hover:text-[#E2B866]'
                        : 'border border-slate-200 bg-[#F3F8FC] text-[#5A748A] hover:text-[#00629B]'
                    }`}
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Confirm Pay Shop Popup Modal */}
      {confirmPurchase && (
        <div
          className={`fixed inset-0 z-50 flex items-end sm:items-center justify-center backdrop-blur-sm p-0 sm:p-4 ${
            isDark ? 'bg-black/75' : 'bg-[#002842]/45'
          }`}
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-pay-title"
        >
          <div
            className="fixed inset-0"
            onClick={() => setConfirmPurchase(null)}
            aria-hidden="true"
          />

          <div
            className={`relative z-10 w-full sm:max-w-sm rounded-t-3xl sm:rounded-2xl shadow-2xl p-5 space-y-4 ${
              isDark
                ? 'bg-[#141519] text-[#F5F0E6] border border-[#E2B866]/25'
                : 'bg-white text-[#0B253A] border border-[#00629B]/15'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className={t.iconBadge}>
                  <Anchor className="w-4 h-4" />
                </span>
                <div>
                  <h3 id="confirm-pay-title" className={`font-bold text-base ${t.heading}`}>
                    Confirm Shop Payment
                  </h3>
                  <p className={`text-xs ${t.muted}`}>
                    Settle bill &amp; post to Outcome ledger
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setConfirmPurchase(null)}
                className={`p-1.5 rounded-full transition-colors ${t.muted} ${t.hoverRow}`}
                aria-label="Close confirmation"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div
              className={`rounded-xl p-3.5 space-y-1.5 border ${
                isDark
                  ? 'bg-[#0B0B0D] border-white/[0.08]'
                  : 'bg-[#F3F8FC] border-[#00629B]/10'
              }`}
            >
              <div className="flex items-center justify-between text-xs">
                <span className={t.muted}>{confirmPurchase.billNo}</span>
                <span className={`font-semibold ${t.accentText}`}>
                  {confirmPurchase.supplier}
                </span>
              </div>
              <p className={`text-sm font-bold ${t.heading}`}>
                {confirmPurchase.itemName} • {confirmPurchase.quantity} {confirmPurchase.unit}
              </p>
              <div className="pt-1 flex items-baseline justify-between">
                <span className={`text-xs ${t.muted}`}>Amount to Pay</span>
                <span className={`text-xl font-bold font-mono ${t.outcomeText}`}>
                  {formatINR(confirmPurchase.total)}
                </span>
              </div>
            </div>

            <div>
              <span className={`block text-xs font-semibold mb-1.5 ${t.muted}`}>
                Payment Method
              </span>
              <div className="grid grid-cols-2 gap-2">
                {(['UPI', 'Cash'] as PaymentMode[]).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setSettleMode(mode)}
                    className={`h-10 rounded-xl text-xs border transition-all ${
                      settleMode === mode
                        ? isDark
                          ? 'bg-gradient-to-tl from-[#B68938] to-[#F2D591] text-[#09090B] border-transparent font-bold'
                          : 'bg-[#00629B] text-white border-[#00629B] font-semibold'
                        : t.pillInactive
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setConfirmPurchase(null)}
                className={`h-11 rounded-xl text-xs font-bold border transition-colors active:scale-95 ${t.pillInactive}`}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmPayment}
                className={`h-11 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 active:scale-95 transition-transform ${t.primaryBtn}`}
              >
                <CheckCircle2 className={`w-4 h-4 ${t.primaryBtnIcon}`} />
                <span>Confirm</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirm Delete Wholesale Bill Modal */}
      <ErpConfirmDeleteModal
        isDark={isDark}
        isOpen={Boolean(deleteTarget)}
        title="Delete Wholesale Bill?"
        subtitle="Removes bill, linked cashbook entry & reverses stock"
        itemMeta={deleteTarget ? `${deleteTarget.billNo} • ${deleteTarget.supplier}` : undefined}
        itemLabel={
          deleteTarget
            ? `${deleteTarget.itemName} • ${deleteTarget.quantity} ${deleteTarget.unit}`
            : undefined
        }
        amountText={deleteTarget ? formatINR(deleteTarget.total) : undefined}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) onDeletePurchase(deleteTarget.id);
          setDeleteTarget(null);
        }}
      />
    </div>
  );
};
