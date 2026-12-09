'use client';

import React, { useState } from 'react';
import { Plus, Search, Trash2, ShoppingBag, CheckCircle2 } from 'lucide-react';
import { SaleRecord, PaymentMode, ErpInventoryItem } from '../../types/erp';
import { formatINR, formatShortTime } from './useErpStore';
import { getErpTheme } from './erpTheme';
import { saleReceiptUrl } from './saleReceipt';
import { ErpConfirmDeleteModal } from './ErpConfirmDeleteModal';

interface ErpSalesViewProps {
  isDark: boolean;
  sales: SaleRecord[];
  inventory: ErpInventoryItem[];
  globalSearch?: string;
  onAddClick: (itemId?: string) => void;
  onMarkPaid: (id: string) => void;
  onDeleteSale: (id: string) => void;
}

export const ErpSalesView: React.FC<ErpSalesViewProps> = ({
  isDark,
  sales,
  inventory,
  globalSearch = '',
  onAddClick,
  onMarkPaid,
  onDeleteSale,
}) => {
  const t = getErpTheme(isDark);
  const [search, setSearch] = useState('');
  const [modeFilter, setModeFilter] = useState<'ALL' | PaymentMode>('ALL');
  const [deleteTarget, setDeleteTarget] = useState<SaleRecord | null>(null);

  const query = (search || globalSearch).trim().toLowerCase();

  const filtered = sales.filter((s) => {
    const matchesMode = modeFilter === 'ALL' || s.paymentMode === modeFilter;
    const matchesSearch =
      !query ||
      s.itemName.toLowerCase().includes(query) ||
      s.customerName.toLowerCase().includes(query) ||
      s.invoiceNo.toLowerCase().includes(query);
    return matchesMode && matchesSearch;
  });

  const collectedRevenue = filtered
    .filter((s) => s.isPaid)
    .reduce((acc, s) => acc + s.total, 0);
  const creditPending = filtered
    .filter((s) => !s.isPaid)
    .reduce((acc, s) => acc + s.total, 0);
  const totalKg = filtered
    .filter((s) => s.unit === 'kg')
    .reduce((acc, s) => acc + s.quantity, 0);

  return (
    <div className="space-y-4">
      {/* Top Action & Summary Strip */}
      <div className={`${t.card} p-5 flex items-center justify-between gap-3`}>
        <div>
          <span className={`text-xs font-semibold block ${t.muted}`}>
            Roadside Car Sales
          </span>
          <div className="flex flex-wrap items-baseline gap-2.5 mt-1">
            <span className={`text-2xl font-bold font-mono tabular-nums ${t.heading}`}>
              {formatINR(collectedRevenue)}
            </span>
            <span className={`text-xs font-bold font-mono ${t.incomeText}`}>
              {filtered.length} bills{totalKg > 0 ? ` • ${totalKg} kg` : ''}
            </span>
            {creditPending > 0 && (
              <span className={`text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full ${t.dueBadge}`}>
                +{formatINR(creditPending)} due
              </span>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={() => onAddClick()}
          className={`h-10 px-4 rounded-xl text-xs flex items-center gap-1.5 shrink-0 active:scale-95 transition-transform ${t.primaryBtn}`}
        >
          <Plus className={`w-4 h-4 stroke-[2.5] ${t.primaryBtnIcon}`} />
          <span>New Sale</span>
        </button>
      </div>

      {/* Fast 1-Tap Fish POS Strip */}
      <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1">
        {inventory.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onAddClick(item.id)}
            className={`shrink-0 px-3.5 py-2.5 rounded-2xl text-left transition-all active:scale-95 ${t.posChip}`}
          >
            <span className={`text-xs font-bold block ${t.heading}`}>
              {item.name.split('(')[0].trim()}
            </span>
            <span className={`text-[11px] font-mono ${t.muted}`}>
              {formatINR(item.retailRate)}/{item.unit} •{' '}
              <strong className={t.accentText}>{item.stockQty}{item.unit}</strong>
            </span>
          </button>
        ))}
      </div>

      {/* Search & Filter Row */}
      <div className="flex flex-col sm:flex-row gap-2.5">
        <div className="relative flex-1">
          <Search className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${t.muted}`} />
          <input
            type="text"
            placeholder="Search fish, customer, bill..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={`w-full h-10 pl-9 pr-3 rounded-xl text-xs ${t.input}`}
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {(['ALL', 'Cash', 'UPI', 'Card', 'Credit'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setModeFilter(mode)}
              className={`h-10 px-3.5 rounded-xl text-xs shrink-0 transition-all ${
                modeFilter === mode ? t.pillActive : t.pillInactive
              }`}
            >
              {mode === 'ALL' ? 'All' : mode === 'Credit' ? 'Later' : mode}
            </button>
          ))}
        </div>
      </div>

      {/* Sales Table Card */}
      <div className={`${t.card} divide-y ${t.divider} overflow-hidden`}>
        {filtered.length === 0 ? (
          <div className={`py-12 text-center ${t.muted}`}>
            <ShoppingBag className="w-8 h-8 mx-auto mb-2 opacity-40" />
            <p className={`text-sm font-bold ${t.heading}`}>No car sales recorded</p>
            <p className="text-xs mt-1">Tap a fish above or &ldquo;New Sale&rdquo; to bill.</p>
          </div>
        ) : (
          filtered.map((sale) => {
            const receiptUrl = saleReceiptUrl(sale);
            return (
              <div
                key={sale.id}
                className={`p-4 sm:px-5 flex items-center justify-between gap-3 transition-colors ${t.hoverRow}`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className={`text-[11px] font-mono font-bold ${t.muted}`}>
                      {sale.invoiceNo}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-lg text-[10px] font-bold ${
                        sale.isPaid ? t.tagBadge : t.dueBadge
                      }`}
                    >
                      {sale.isPaid ? sale.paymentMode : 'Payment Due'}
                    </span>
                  </div>
                  <p className={`text-sm font-bold truncate mt-0.5 ${t.heading}`}>
                    {sale.itemName}
                  </p>
                  <p className={`text-xs mt-0.5 ${t.muted}`}>
                    {sale.quantity} {sale.unit} • {sale.customerName}
                  </p>
                  <p className={`text-[11px] opacity-75 mt-0.5 ${t.muted}`}>
                    {formatShortTime(sale.timestamp)}
                  </p>
                </div>

                <div className="flex flex-col items-end gap-1.5 shrink-0">
                  <span
                    className={`text-base font-bold font-mono tabular-nums ${
                      sale.isPaid ? t.incomeText : 'text-amber-500'
                    }`}
                  >
                    +{formatINR(sale.total)}
                  </span>
                  <div className="flex flex-wrap justify-end items-center gap-1">
                    {receiptUrl && (
                      <a
                        href={receiptUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`px-2.5 py-1 rounded-lg text-[11px] ${t.pillInactive}`}
                        aria-label={`Open WhatsApp receipt for bill ${sale.invoiceNo}`}
                      >
                        WhatsApp
                      </a>
                    )}
                    {!sale.isPaid && (
                      <button
                        type="button"
                        onClick={() => onMarkPaid(sale.id)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] flex items-center gap-1 ${t.primaryBtn}`}
                      >
                        <CheckCircle2 className={`w-3 h-3 ${t.primaryBtnIcon}`} />
                        Collected
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(sale)}
                      aria-label="Delete sale"
                      className={`p-1.5 rounded-lg transition-colors opacity-60 hover:opacity-100 hover:text-rose-500 ${t.muted}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Confirm Delete Sale Modal */}
      <ErpConfirmDeleteModal
        isDark={isDark}
        isOpen={Boolean(deleteTarget)}
        title="Delete Sale Bill?"
        subtitle="Removes sale bill, linked income & restores car stock"
        itemMeta={deleteTarget ? `${deleteTarget.invoiceNo} • ${deleteTarget.customerName}` : undefined}
        itemLabel={
          deleteTarget
            ? `${deleteTarget.itemName} • ${deleteTarget.quantity} ${deleteTarget.unit}`
            : undefined
        }
        amountText={deleteTarget ? formatINR(deleteTarget.total) : undefined}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) onDeleteSale(deleteTarget.id);
          setDeleteTarget(null);
        }}
      />
    </div>
  );
};
