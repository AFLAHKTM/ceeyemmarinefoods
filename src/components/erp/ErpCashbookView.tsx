'use client';

import React, { useState } from 'react';
import {
  ArrowDownLeft,
  ArrowUpRight,
  Download,
  FileText,
  Plus,
  Search,
  Trash2,
} from 'lucide-react';
import { CashEntry, CashType } from '../../types/erp';
import { formatINR, formatShortTime } from './useErpStore';
import { getErpTheme } from './erpTheme';
import { exportCashbookToPdf } from './exportCashbookPdf';
import { ErpConfirmDeleteModal } from './ErpConfirmDeleteModal';

interface ErpCashbookViewProps {
  isDark: boolean;
  entries: CashEntry[];
  globalSearch?: string;
  onAddClick: (type: CashType) => void;
  onDeleteEntry: (id: string) => void;
}

export const ErpCashbookView: React.FC<ErpCashbookViewProps> = ({
  isDark,
  entries,
  globalSearch = '',
  onAddClick,
  onDeleteEntry,
}) => {
  const t = getErpTheme(isDark);
  const [typeFilter, setTypeFilter] = useState<'all' | CashType>('all');
  const [search, setSearch] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<CashEntry | null>(null);

  const query = (search || globalSearch).trim().toLowerCase();

  const filtered = entries.filter((entry) => {
    const matchesType = typeFilter === 'all' || entry.type === typeFilter;
    const matchesSearch =
      !query ||
      entry.title.toLowerCase().includes(query) ||
      entry.category.toLowerCase().includes(query);
    return matchesType && matchesSearch;
  });

  const incomeSum = filtered
    .filter((e) => e.type === 'income')
    .reduce((acc, e) => acc + e.amount, 0);
  const outcomeSum = filtered
    .filter((e) => e.type === 'outcome')
    .reduce((acc, e) => acc + e.amount, 0);

  const exportCsv = () => {
    const header = ['Date', 'Type', 'Category', 'Description', 'Payment Mode', 'Amount (INR)'];
    const rows = filtered.map((e) => [
      new Date(e.timestamp).toLocaleString('en-IN'),
      e.type.toUpperCase(),
      e.category,
      `"${e.title.replace(/"/g, '""')}"`,
      e.paymentMode,
      e.type === 'income' ? String(e.amount) : `-${e.amount}`,
    ]);
    const csv = [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ceeyem-cashbook-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      {/* Ledger Header Summary */}
      <div className={`${t.card} p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3`}>
        <div className="flex items-center gap-6">
          <div>
            <span className={`text-xs font-semibold block ${t.muted}`}>
              Total Income
            </span>
            <span className={`text-xl font-bold font-mono tabular-nums ${t.incomeText}`}>
              +{formatINR(incomeSum)}
            </span>
          </div>
          <div className={`h-8 w-px ${isDark ? 'bg-white/[0.1]' : 'bg-slate-200'}`} />
          <div>
            <span className={`text-xs font-semibold block ${t.muted}`}>
              Total Outcome
            </span>
            <span className={`text-xl font-bold font-mono tabular-nums ${t.outcomeText}`}>
              −{formatINR(outcomeSum)}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={exportCsv}
            className={`h-10 px-3 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors ${
              isDark
                ? 'bg-[#0E0F13] hover:bg-white/[0.06] text-[#F5F0E6] border border-white/[0.1]'
                : 'bg-[#F3F8FC] hover:bg-[#e5f0f8] text-[#00629B] border border-[#00629B]/15'
            }`}
          >
            <Download className={`w-3.5 h-3.5 ${t.accentText}`} />
            <span>Export CSV</span>
          </button>
          <button
            type="button"
            onClick={() => exportCashbookToPdf(filtered, incomeSum, outcomeSum)}
            className={`h-10 px-3 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors ${
              isDark
                ? 'bg-[#0E0F13] hover:bg-white/[0.06] text-[#F5F0E6] border border-white/[0.1]'
                : 'bg-[#F3F8FC] hover:bg-[#e5f0f8] text-[#00629B] border border-[#00629B]/15'
            }`}
          >
            <FileText className={`w-3.5 h-3.5 ${t.accentText}`} />
            <span>Export PDF</span>
          </button>
          <button
            type="button"
            onClick={() => onAddClick('outcome')}
            className={`h-10 px-4 rounded-xl text-xs flex items-center gap-1.5 active:scale-95 transition-transform ${t.primaryBtn}`}
          >
            <Plus className={`w-4 h-4 stroke-[2.5] ${t.primaryBtnIcon}`} />
            <span>Add Entry</span>
          </button>
        </div>
      </div>

      {/* Filter & Search */}
      <div className="flex flex-col sm:flex-row gap-2.5">
        <div className="relative flex-1">
          <Search className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${t.muted}`} />
          <input
            type="text"
            placeholder="Filter ledger by note or category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={`w-full h-10 pl-9 pr-3 rounded-xl text-xs ${t.input}`}
          />
        </div>

        <div className="flex items-center gap-1.5">
          {(
            [
              { id: 'all', label: 'All' },
              { id: 'income', label: 'Income (+)' },
              { id: 'outcome', label: 'Outcome (−)' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setTypeFilter(tab.id)}
              className={`h-10 px-3.5 rounded-xl text-xs transition-all ${
                typeFilter === tab.id ? t.pillActive : t.pillInactive
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Chronological Ledger */}
      <div className={`${t.card} divide-y ${t.divider} overflow-hidden`}>
        {filtered.length === 0 ? (
          <div className={`py-12 text-center text-sm ${t.muted}`}>
            No matching cashbook entries.
          </div>
        ) : (
          filtered.map((entry) => (
            <div
              key={entry.id}
              className={`p-4 sm:px-5 flex items-center justify-between gap-3 transition-colors ${t.hoverRow}`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                    entry.type === 'income' ? t.incomeIconBg : t.outcomeIconBg
                  }`}
                >
                  {entry.type === 'income' ? (
                    <ArrowDownLeft className="w-4 h-4" />
                  ) : (
                    <ArrowUpRight className="w-4 h-4" />
                  )}
                </span>

                <div className="min-w-0">
                  <p className={`text-sm font-bold truncate ${t.heading}`}>
                    {entry.title}
                  </p>
                  <div className="flex flex-wrap items-center gap-1.5 mt-0.5">
                    <span className={`px-2 py-0.5 rounded-lg text-[10px] font-bold ${t.tagBadge}`}>
                      {entry.category}
                    </span>
                    <span className={`text-[11px] ${t.muted}`}>
                      {entry.paymentMode} • {formatShortTime(entry.timestamp)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span
                  className={`text-sm sm:text-base font-bold font-mono tabular-nums ${
                    entry.type === 'income' ? t.incomeText : t.outcomeText
                  }`}
                >
                  {entry.type === 'income' ? '+' : '−'}
                  {formatINR(entry.amount)}
                </span>

                {!entry.linkedId && (
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(entry)}
                    aria-label="Delete cashbook entry"
                    className={`p-1.5 rounded-lg transition-colors opacity-60 hover:opacity-100 hover:text-rose-500 ${t.muted}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Confirm Delete Cashbook Entry Modal */}
      <ErpConfirmDeleteModal
        isDark={isDark}
        isOpen={Boolean(deleteTarget)}
        title="Delete Cashbook Entry?"
        subtitle="This removes the manual entry from your ledger"
        itemMeta={deleteTarget ? `${deleteTarget.category} • ${deleteTarget.paymentMode}` : undefined}
        itemLabel={deleteTarget?.title}
        amountText={
          deleteTarget
            ? `${deleteTarget.type === 'income' ? '+' : '−'}${formatINR(deleteTarget.amount)}`
            : undefined
        }
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) onDeleteEntry(deleteTarget.id);
          setDeleteTarget(null);
        }}
      />
    </div>
  );
};
