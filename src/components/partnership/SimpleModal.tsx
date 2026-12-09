'use client';

import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { getErpTheme } from '../erp/erpTheme';

interface Props {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  isDark: boolean;
  children: React.ReactNode;
}

export const SimpleModal: React.FC<Props> = ({
  open,
  onClose,
  title,
  subtitle,
  isDark,
  children,
}) => {
  const t = getErpTheme(isDark);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full sm:max-w-xl max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-2xl shadow-2xl border ${
          isDark
            ? 'bg-[#141519] border-white/10 text-[#F5F0E6]'
            : 'bg-white border-slate-200 text-[#0B253A]'
        }`}
      >
        <div
          className={`sticky top-0 z-10 px-5 sm:px-6 py-4 border-b flex items-start justify-between gap-3 ${
            isDark ? 'bg-[#141519] border-white/10' : 'bg-white border-slate-100'
          }`}
        >
          <div>
            <h3 className={`font-heading text-lg font-bold ${t.heading}`}>{title}</h3>
            {subtitle && <p className={`text-xs mt-0.5 ${t.muted}`}>{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className={`p-2 rounded-xl transition-colors ${
              isDark ? 'hover:bg-white/10 text-[#9E9990]' : 'hover:bg-slate-100 text-slate-500'
            }`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-5 sm:p-6">{children}</div>
      </div>
    </div>
  );
};
