'use client';

import React, { useState } from 'react';
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Package,
  Car,
  Boxes,
  Minus,
} from 'lucide-react';
import { ErpInventoryItem, SaleRecord } from '../../types/erp';
import { formatINR } from './useErpStore';
import { getErpTheme } from './erpTheme';
import { ErpConfirmDeleteModal } from './ErpConfirmDeleteModal';

interface ErpItemsViewProps {
  isDark: boolean;
  inventory: ErpInventoryItem[];
  sales: SaleRecord[];
  globalSearch?: string;
  onAddClick: () => void;
  onEditClick: (itemId: string) => void;
  onUpdateStockQty: (itemId: string, nextQty: number) => void;
  onDeleteItem: (itemId: string) => void;
}

export const ErpItemsView: React.FC<ErpItemsViewProps> = ({
  isDark,
  inventory,
  sales,
  globalSearch = '',
  onAddClick,
  onEditClick,
  onUpdateStockQty,
  onDeleteItem,
}) => {
  const t = getErpTheme(isDark);
  const [search, setSearch] = useState('');
  const [unitFilter, setUnitFilter] = useState<'ALL' | 'kg' | 'pack'>('ALL');
  const [deleteTarget, setDeleteTarget] = useState<ErpInventoryItem | null>(null);

  const query = (search || globalSearch).trim().toLowerCase();

  const filtered = inventory.filter((item) => {
    const matchesUnit = unitFilter === 'ALL' || item.unit === unitFilter;
    const matchesSearch = !query || item.name.toLowerCase().includes(query);
    return matchesUnit && matchesSearch;
  });

  const kgCount = inventory.filter((i) => i.unit === 'kg').length;
  const packCount = inventory.filter((i) => i.unit === 'pack').length;

  return (
    <div className="space-y-4">
      {/* Top Action & Summary Strip */}
      <div className={`${t.card} p-5 flex items-center justify-between gap-3`}>
        <div>
          <span className={`text-xs font-semibold block ${t.muted}`}>
            Catalog &amp; Item Management
          </span>
          <div className="flex flex-wrap items-baseline gap-2.5 mt-1">
            <span className={`text-2xl font-bold font-mono tabular-nums ${t.heading}`}>
              {inventory.length} Items
            </span>
            <span className={`text-xs font-bold font-mono ${t.accentText}`}>
              {kgCount} kg • {packCount} packs
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onAddClick}
          className={`h-10 px-4 rounded-xl text-xs flex items-center gap-1.5 shrink-0 active:scale-95 transition-transform ${t.primaryBtn}`}
        >
          <Plus className={`w-4 h-4 stroke-[2.5] ${t.primaryBtnIcon}`} />
          <span>Add Item</span>
        </button>
      </div>

      {/* Search & Unit Filter Row */}
      <div className="flex flex-col sm:flex-row gap-2.5">
        <div className="relative flex-1">
          <Search className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${t.muted}`} />
          <input
            type="text"
            placeholder="Search fish or packet items..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={`w-full h-10 pl-9 pr-3 rounded-xl text-xs ${t.input}`}
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {(
            [
              { id: 'ALL', label: `All (${inventory.length})` },
              { id: 'kg', label: `Loose Fish (${kgCount})` },
              { id: 'pack', label: `Packets (${packCount})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setUnitFilter(tab.id)}
              className={`h-10 px-3.5 rounded-xl text-xs whitespace-nowrap transition-all ${
                unitFilter === tab.id ? t.pillActive : t.pillInactive
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Inventory Item List */}
      <div className={`${t.card} divide-y ${t.divider} overflow-hidden`}>
        {filtered.length === 0 ? (
          <div className={`py-12 text-center ${t.muted}`}>
            <Boxes className="w-8 h-8 mx-auto mb-2 opacity-40" />
            <p className={`text-sm font-bold ${t.heading}`}>No matching items</p>
            <p className="text-xs mt-1 mb-4">Add a new fish or packet product to manage rates and stock.</p>
            <button
              type="button"
              onClick={onAddClick}
              className={`px-4 py-2 rounded-xl text-xs ${t.primaryBtn}`}
            >
              + Add New Item
            </button>
          </div>
        ) : (
          filtered.map((item) => {
            const isPacket = item.unit === 'pack';
            const soldQty = sales
              .filter((s) => s.itemId === item.id || s.itemName === item.name)
              .reduce((acc, s) => acc + s.quantity, 0);
            const margin = item.retailRate - item.costRate;

            return (
              <div
                key={item.id}
                className={`p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors ${t.hoverRow}`}
              >
                {/* Item Identity & Rates */}
                <div className="flex items-start sm:items-center gap-3 min-w-0">
                  <span
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      isDark
                        ? isPacket
                          ? 'bg-[#E2B866]/10 border border-[#E2B866]/25 text-[#E2B866]'
                          : 'bg-white/[0.04] border border-white/[0.08] text-[#F5F0E6]'
                        : isPacket
                        ? 'bg-[#F5B841]/20 text-[#9A6808]'
                        : 'bg-[#00629B]/10 text-[#00629B]'
                    }`}
                  >
                    {isPacket ? <Package className="w-4 h-4" /> : <Car className="w-4 h-4" />}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className={`text-sm font-bold truncate ${t.heading}`}>{item.name}</p>
                      <span
                        className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md ${
                          isDark
                            ? 'bg-white/[0.06] text-[#9E9990]'
                            : 'bg-[#F3F8FC] text-[#5A748A]'
                        }`}
                      >
                        /{item.unit}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-mono mt-1">
                      <span className={`font-bold ${t.accentText}`}>
                        Sell {formatINR(item.retailRate)}
                      </span>
                      <span className={t.muted}>Cost {formatINR(item.costRate)}</span>
                      <span className={t.incomeText}>+{formatINR(margin)} margin</span>
                      {soldQty > 0 && (
                        <span className={t.muted}>
                          • {soldQty} {item.unit} sold
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right Controls: Stock +/- , Edit, Delete */}
                <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
                  {/* Live Stock +/- Stepper */}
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
                      {item.stockQty} {item.unit}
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

                  {/* Full Edit Button */}
                  <button
                    type="button"
                    onClick={() => onEditClick(item.id)}
                    aria-label={`Edit ${item.name}`}
                    className={`h-8 px-2.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition-colors ${
                      isDark
                        ? 'border-[#E2B866]/30 bg-[#E2B866]/10 text-[#E2B866] hover:bg-[#E2B866]/20'
                        : 'border-[#00629B]/20 bg-[#F3F8FC] text-[#00629B] hover:bg-[#E4EFF8]'
                    }`}
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>

                  {/* Delete Item Popup Trigger */}
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(item)}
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

      {/* Confirm Delete Product Item Modal */}
      <ErpConfirmDeleteModal
        isDark={isDark}
        isOpen={Boolean(deleteTarget)}
        title="Delete Product Item?"
        subtitle="Removes this item from your live ERP catalog"
        itemMeta={
          deleteTarget
            ? `Stock: ${deleteTarget.stockQty} ${deleteTarget.unit} • Cost ${formatINR(deleteTarget.costRate)}/${deleteTarget.unit}`
            : undefined
        }
        itemLabel={deleteTarget?.name}
        amountText={deleteTarget ? `${formatINR(deleteTarget.retailRate)}/${deleteTarget.unit}` : undefined}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) onDeleteItem(deleteTarget.id);
          setDeleteTarget(null);
        }}
      />
    </div>
  );
};
