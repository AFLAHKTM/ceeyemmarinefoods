'use client';

import React, { useState } from 'react';
import {
  Plus,
  Search,
  Trash2,
  Package,
  CheckCircle2,
  SlidersHorizontal,
  Pencil,
  Minus,
} from 'lucide-react';
import { SaleRecord, PaymentMode, ErpInventoryItem } from '../../types/erp';
import { formatINR, formatShortTime } from './useErpStore';
import { getErpTheme } from './erpTheme';
import { ErpConfirmDeleteModal } from './ErpConfirmDeleteModal';

interface ErpPacketSaleViewProps {
  isDark: boolean;
  packetSales: SaleRecord[];
  packetInventory: ErpInventoryItem[];
  globalSearch?: string;
  onAddClick: (itemId?: string) => void;
  onMarkPaid: (id: string) => void;
  onDeleteSale: (id: string) => void;
  onAddPacketItem: () => void;
  onEditPacketItem: (itemId: string) => void;
  onUpdateStockQty: (itemId: string, nextQty: number) => void;
  onDeletePacketItem: (itemId: string) => void;
}

export const ErpPacketSaleView: React.FC<ErpPacketSaleViewProps> = ({
  isDark,
  packetSales,
  packetInventory,
  globalSearch = '',
  onAddClick,
  onMarkPaid,
  onDeleteSale,
  onAddPacketItem,
  onEditPacketItem,
  onUpdateStockQty,
  onDeletePacketItem,
}) => {
  const t = getErpTheme(isDark);
  const [search, setSearch] = useState('');
  const [modeFilter, setModeFilter] = useState<'ALL' | PaymentMode>('ALL');
  const [isManageOpen, setIsManageOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<SaleRecord | null>(null);
  const [deletePacketTarget, setDeletePacketTarget] = useState<ErpInventoryItem | null>(null);

  const query = (search || globalSearch).trim().toLowerCase();

  const filtered = packetSales.filter((s) => {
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
  const totalPacketsSold = filtered.reduce((acc, s) => acc + s.quantity, 0);

  return (
    <div className="space-y-4">
      {/* Top Action & Summary Strip */}
      <div className={`${t.card} p-5 flex flex-wrap items-center justify-between gap-3`}>
        <div>
          <span className={`text-xs font-semibold block ${t.muted}`}>
            Packet Sale
          </span>
          <div className="flex flex-wrap items-baseline gap-2.5 mt-1">
            <span className={`text-2xl font-bold font-mono tabular-nums ${t.heading}`}>
              {formatINR(collectedRevenue)}
            </span>
            <span className={`text-xs font-bold font-mono ${t.incomeText}`}>
              {filtered.length} bills • {totalPacketsSold} packs
            </span>
            {creditPending > 0 && (
              <span className={`text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full ${t.dueBadge}`}>
                +{formatINR(creditPending)} due
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsManageOpen((prev) => !prev)}
            className={`h-10 px-3.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-all active:scale-95 ${
              isManageOpen ? t.pillActive : t.pillInactive
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>{isManageOpen ? 'Done' : 'Manage'}</span>
          </button>

          <button
            type="button"
            onClick={() => onAddClick()}
            className={`h-10 px-4 rounded-xl text-xs flex items-center gap-1.5 shrink-0 active:scale-95 transition-transform ${t.primaryBtn}`}
          >
            <Plus className={`w-4 h-4 stroke-[2.5] ${t.primaryBtnIcon}`} />
            <span>Packet</span>
          </button>
        </div>
      </div>

      {/* Collapsible Manage Packets Section */}
      {isManageOpen && (
        <div className={`${t.card} overflow-hidden`}>
          <div className={`px-5 py-4 border-b flex items-center justify-between gap-3 ${t.borderSubtle}`}>
            <div>
              <h3 className={`text-sm font-bold ${t.heading}`}>
                Manage Packet Items ({packetInventory.length})
              </h3>
              <p className={`text-[11px] ${t.muted}`}>
                Add new packet SKUs, edit prices, or adjust packet stock
              </p>
            </div>
            <button
              type="button"
              onClick={onAddPacketItem}
              className={`h-9 px-3 rounded-xl text-xs flex items-center gap-1.5 shrink-0 active:scale-95 transition-transform ${t.primaryBtn}`}
            >
              <Plus className={`w-3.5 h-3.5 stroke-[2.5] ${t.primaryBtnIcon}`} />
              <span>Add Packet</span>
            </button>
          </div>

          <div className={`divide-y ${t.divider}`}>
            {packetInventory.length === 0 ? (
              <div className={`py-8 text-center text-xs ${t.muted}`}>
                No packet items yet. Tap &ldquo;+ Add Packet&rdquo; to create one.
              </div>
            ) : (
              packetInventory.map((item) => {
                const margin = item.retailRate - item.costRate;
                return (
                  <div
                    key={item.id}
                    className={`p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors ${t.hoverRow}`}
                  >
                    <div className="min-w-0">
                      <p className={`text-sm font-bold truncate ${t.heading}`}>{item.name}</p>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] font-mono mt-0.5">
                        <span className={`font-bold ${t.accentText}`}>
                          Sell {formatINR(item.retailRate)}/pack
                        </span>
                        <span className={t.muted}>Cost {formatINR(item.costRate)}</span>
                        <span className={t.incomeText}>+{formatINR(margin)} margin</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
                      <div
                        className={`inline-flex items-center rounded-xl border p-0.5 ${
                          isDark
                            ? 'bg-[#0B0B0D] border-white/[0.08]'
                            : 'bg-[#F3F8FC] border-[#00629B]/15'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => onUpdateStockQty(item.id, Math.max(0, item.stockQty - 1))}
                          aria-label={`Decrease stock for ${item.name}`}
                          className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${t.muted} ${t.hoverRow}`}
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className={`px-2.5 text-xs font-mono font-bold tabular-nums ${t.heading}`}>
                          {item.stockQty} pk
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateStockQty(item.id, item.stockQty + 1)}
                          aria-label={`Increase stock for ${item.name}`}
                          className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${t.muted} ${t.hoverRow}`}
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onEditPacketItem(item.id)}
                        aria-label={`Edit ${item.name}`}
                        className={`h-8 px-2.5 rounded-xl text-xs font-semibold flex items-center gap-1 border transition-colors ${
                          isDark
                            ? 'border-[#E2B866]/30 bg-[#E2B866]/10 text-[#E2B866] hover:bg-[#E2B866]/20'
                            : 'border-[#00629B]/20 bg-[#F3F8FC] text-[#00629B] hover:bg-[#E4EFF8]'
                        }`}
                      >
                        <Pencil className="w-3 h-3" />
                        <span>Edit</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setDeletePacketTarget(item)}
                        aria-label={`Delete ${item.name}`}
                        className={`w-8 h-8 rounded-xl flex items-center justify-center border transition-colors ${
                          isDark
                            ? 'border-white/[0.08] text-[#9E9990] hover:text-rose-400 hover:border-rose-500/30'
                            : 'border-slate-200 text-slate-400 hover:text-rose-600 hover:border-rose-200'
                        }`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* Fast 1-Tap Packet POS Strip */}
      <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1">
        {packetInventory.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onAddClick(item.id)}
            className={`shrink-0 px-3.5 py-2.5 rounded-2xl text-left transition-all active:scale-95 ${t.posChip}`}
          >
            <span className={`text-xs font-bold block ${t.heading}`}>
              {item.name}
            </span>
            <span className={`text-[11px] font-mono ${t.muted}`}>
              {formatINR(item.retailRate)}/pack •{' '}
              <strong className={t.accentText}>{item.stockQty} left</strong>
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
            placeholder="Search packet, customer, bill..."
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

      {/* Packet Sales List */}
      <div className={`${t.card} divide-y ${t.divider} overflow-hidden`}>
        {filtered.length === 0 ? (
          <div className={`py-12 text-center ${t.muted}`}>
            <Package className="w-8 h-8 mx-auto mb-2 opacity-40" />
            <p className={`text-sm font-bold ${t.heading}`}>No packet sales yet</p>
            <p className="text-xs mt-1">Tap a packet above or &ldquo;+ Packet&rdquo; to bill.</p>
          </div>
        ) : (
          filtered.map((sale) => (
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
                  {sale.quantity} {sale.quantity === 1 ? 'pack' : 'packs'} × {formatINR(sale.rate)} • {sale.customerName}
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
                <div className="flex items-center gap-1">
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
                    aria-label="Delete packet sale"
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

      {/* Confirm Delete Packet Sale Modal */}
      <ErpConfirmDeleteModal
        isDark={isDark}
        isOpen={Boolean(deleteTarget)}
        title="Delete Packet Sale?"
        subtitle="Removes packet bill, linked income & restores stock"
        itemMeta={deleteTarget ? `${deleteTarget.invoiceNo} • ${deleteTarget.customerName}` : undefined}
        itemLabel={
          deleteTarget
            ? `${deleteTarget.itemName} • ${deleteTarget.quantity} ${deleteTarget.quantity === 1 ? 'pack' : 'packs'}`
            : undefined
        }
        amountText={deleteTarget ? formatINR(deleteTarget.total) : undefined}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) onDeleteSale(deleteTarget.id);
          setDeleteTarget(null);
        }}
      />

      {/* Confirm Delete Packet Catalog Item Modal */}
      <ErpConfirmDeleteModal
        isDark={isDark}
        isOpen={Boolean(deletePacketTarget)}
        title="Delete Packet Item?"
        subtitle="Removes this packet product from your catalog"
        itemMeta={
          deletePacketTarget
            ? `Stock: ${deletePacketTarget.stockQty} packs • Cost ${formatINR(deletePacketTarget.costRate)}`
            : undefined
        }
        itemLabel={deletePacketTarget?.name}
        amountText={
          deletePacketTarget ? `${formatINR(deletePacketTarget.retailRate)}/pack` : undefined
        }
        onCancel={() => setDeletePacketTarget(null)}
        onConfirm={() => {
          if (deletePacketTarget) onDeletePacketItem(deletePacketTarget.id);
          setDeletePacketTarget(null);
        }}
      />
    </div>
  );
};
