'use client';

import React from 'react';
import { Trash2, X } from 'lucide-react';
import { getErpTheme } from './erpTheme';

interface ErpConfirmDeleteModalProps {
  isDark: boolean;
  isOpen: boolean;
  title: string;
  subtitle?: string;
  itemLabel?: string;
  itemMeta?: string;
  amountText?: string;
  onCancel: () => void;
  onConfirm: () => void;
}

export const ErpConfirmDeleteModal: React.FC<ErpConfirmDeleteModalProps> = ({
  isDark,
  isOpen,
  title,
  subtitle = 'This action cannot be undone.',
  itemLabel,
  itemMeta,
  amountText,
  onCancel,
  onConfirm,
}) => {
  if (!isOpen) return null;

  const t = getErpTheme(isDark);

  return (
    <div
      className={`fixed inset-0 z-50 flex items-end sm:items-center justify-center backdrop-blur-sm p-0 sm:p-4 ${
        isDark ? 'bg-black/75' : 'bg-[#002842]/45'
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="erp-confirm-delete-title"
    >
      <div className="fixed inset-0" onClick={onCancel} aria-hidden="true" />

      <div
        className={`relative z-10 w-full sm:max-w-sm rounded-t-3xl sm:rounded-2xl shadow-2xl p-5 space-y-4 ${
          isDark
            ? 'bg-[#141519] text-[#F5F0E6] border border-rose-500/25'
            : 'bg-white text-[#0B253A] border border-rose-200'
        }`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span
              className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${t.outcomeIconBg}`}
            >
              <Trash2 className="w-4 h-4" />
            </span>
            <div>
              <h3 id="erp-confirm-delete-title" className={`font-bold text-base ${t.heading}`}>
                {title}
              </h3>
              <p className={`text-xs ${t.muted}`}>{subtitle}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onCancel}
            className={`p-1.5 rounded-full transition-colors ${t.muted} ${t.hoverRow}`}
            aria-label="Close delete confirmation"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {(itemLabel || itemMeta || amountText) && (
          <div
            className={`rounded-xl p-3.5 space-y-1 border ${
              isDark
                ? 'bg-[#0B0B0D] border-white/[0.08]'
                : 'bg-[#F3F8FC] border-[#00629B]/10'
            }`}
          >
            {itemMeta && (
              <span className={`text-[11px] font-mono block ${t.muted}`}>{itemMeta}</span>
            )}
            <div className="flex items-baseline justify-between gap-2">
              {itemLabel && (
                <p className={`text-sm font-bold truncate ${t.heading}`}>{itemLabel}</p>
              )}
              {amountText && (
                <span className={`text-sm font-bold font-mono shrink-0 ${t.outcomeText}`}>
                  {amountText}
                </span>
              )}
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <button
            type="button"
            onClick={onCancel}
            className={`h-11 rounded-xl text-xs font-bold border transition-colors active:scale-95 ${t.pillInactive}`}
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="h-11 rounded-xl text-xs font-bold bg-rose-600 hover:bg-rose-700 text-white flex items-center justify-center gap-1.5 active:scale-95 transition-all shadow-md"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Confirm</span>
          </button>
        </div>
      </div>
    </div>
  );
};
