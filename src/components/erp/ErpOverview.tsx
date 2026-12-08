'use client';

import React, { useState } from 'react';
import {
  Wallet,
  ShoppingBag,
  Anchor,
  Package,
  ArrowUpRight,
  ArrowDownLeft,
  Car,
  Fuel,
  Plus,
} from 'lucide-react';
import {
  ErpInventoryItem,
  CashEntry,
  SaleRecord,
  PurchaseRecord,
  CashType,
} from '../../types/erp';
import { formatINR, formatShortTime } from './useErpStore';
import { getErpTheme } from './erpTheme';
import { ActiveErpModal } from './ErpModals';

interface ErpOverviewProps {
  isDark: boolean;
  incomeTotal: number;
  outcomeTotal: number;
  cashInTotal: number;
  upiInTotal: number;
  salesCount: number;
  customerDueTotal: number;
  purchaseDueTotal: number;
  inventory: ErpInventoryItem[];
  recentCashbook: CashEntry[];
  allCashbook: CashEntry[];
  sales: SaleRecord[];
  purchases: PurchaseRecord[];
  onOpenModal: (modal: ActiveErpModal, cashType?: CashType, itemId?: string) => void;
  onSwitchTab: (tab: 'sales' | 'packets' | 'purchase' | 'items' | 'cashbook') => void;
}

type ChartGranularity = 'hours' | 'day' | 'week';

interface ChartBucket {
  label: string;
  dayIncome: number;
  dayOutcome: number;
}

function buildChartSeries(entries: CashEntry[], mode: ChartGranularity): ChartBucket[] {
  const now = new Date();

  if (mode === 'hours') {
    // Last 7 hourly windows leading up to current hour
    return Array.from({ length: 7 }, (_, idx) => {
      const hoursBack = 6 - idx;
      const startMs = now.getTime() - (hoursBack + 1) * 60 * 60 * 1000;
      const endMs = now.getTime() - hoursBack * 60 * 60 * 1000;
      const bucketEnd = new Date(endMs);
      const label =
        idx === 6
          ? 'Now'
          : bucketEnd
              .toLocaleTimeString('en-IN', { hour: 'numeric', hour12: true })
              .replace(/\s+/g, '')
              .toLowerCase();

      let dayIncome = 0;
      let dayOutcome = 0;
      for (const c of entries) {
        const ts = new Date(c.timestamp).getTime();
        if (ts > startMs && ts <= endMs) {
          if (c.type === 'income') dayIncome += c.amount;
          else dayOutcome += c.amount;
        }
      }
      return { label, dayIncome, dayOutcome };
    });
  }

  if (mode === 'week') {
    // Last 4 rolling 7-day weeks
    return Array.from({ length: 4 }, (_, idx) => {
      const weeksBack = 3 - idx;
      const end = new Date(now);
      end.setHours(23, 59, 59, 999);
      end.setDate(end.getDate() - weeksBack * 7);

      const start = new Date(end);
      start.setDate(end.getDate() - 6);
      start.setHours(0, 0, 0, 0);

      const label = idx === 3 ? 'This Wk' : idx === 2 ? 'Last Wk' : `${weeksBack}w Ago`;

      let dayIncome = 0;
      let dayOutcome = 0;
      for (const c of entries) {
        const ts = new Date(c.timestamp).getTime();
        if (ts >= start.getTime() && ts <= end.getTime()) {
          if (c.type === 'income') dayIncome += c.amount;
          else dayOutcome += c.amount;
        }
      }
      return { label, dayIncome, dayOutcome };
    });
  }

  // Default: 'day' (last 7 days)
  return Array.from({ length: 7 }, (_, idx) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - idx));
    const label =
      idx === 6 ? 'Today' : d.toLocaleDateString('en-IN', { weekday: 'short' });

    let dayIncome = 0;
    let dayOutcome = 0;
    for (const c of entries) {
      const cd = new Date(c.timestamp);
      if (
        cd.getDate() === d.getDate() &&
        cd.getMonth() === d.getMonth() &&
        cd.getFullYear() === d.getFullYear()
      ) {
        if (c.type === 'income') dayIncome += c.amount;
        else dayOutcome += c.amount;
      }
    }
    return { label, dayIncome, dayOutcome };
  });
}

function buildSmoothPath(points: { x: number; y: number }[]): string {
  if (points.length === 0) return '';
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const cx = (p0.x + p1.x) / 2;
    d += ` C ${cx} ${p0.y}, ${cx} ${p1.y}, ${p1.x} ${p1.y}`;
  }
  return d;
}

export const ErpOverview: React.FC<ErpOverviewProps> = ({
  isDark,
  incomeTotal,
  outcomeTotal,
  cashInTotal,
  upiInTotal,
  salesCount,
  customerDueTotal,
  purchaseDueTotal,
  inventory,
  recentCashbook,
  allCashbook,
  sales,
  onOpenModal,
  onSwitchTab,
}) => {
  const t = getErpTheme(isDark);
  const [hoveredDayIdx, setHoveredDayIdx] = useState<number | null>(null);
  const [chartMode, setChartMode] = useState<ChartGranularity>('day');

  const netBalance = incomeTotal - outcomeTotal;
  const totalCarKg = inventory
    .filter((i) => i.unit === 'kg')
    .reduce((acc, i) => acc + i.stockQty, 0);
  const totalPacks = inventory
    .filter((i) => i.unit === 'pack')
    .reduce((acc, i) => acc + i.stockQty, 0);

  const dailySeries = buildChartSeries(allCashbook, chartMode);

  const maxChartVal = Math.max(
    1000,
    ...dailySeries.flatMap((d) => [d.dayIncome, d.dayOutcome])
  );

  // SVG coordinate system
  const svgW = 600;
  const svgH = 210;
  const padX = 24;
  const padTop = 20;
  const padBottom = 26;
  const plotH = svgH - padTop - padBottom;
  const plotW = svgW - padX * 2;

  const incomePoints = dailySeries.map((d, i) => ({
    x: padX + (i / Math.max(1, dailySeries.length - 1)) * plotW,
    y: padTop + plotH - (d.dayIncome / maxChartVal) * plotH,
  }));

  const outcomePoints = dailySeries.map((d, i) => ({
    x: padX + (i / Math.max(1, dailySeries.length - 1)) * plotW,
    y: padTop + plotH - (d.dayOutcome / maxChartVal) * plotH,
  }));

  const incomeLine = buildSmoothPath(incomePoints);
  const outcomeLine = buildSmoothPath(outcomePoints);
  const incomeArea = `${incomeLine} L ${incomePoints[incomePoints.length - 1].x} ${
    padTop + plotH
  } L ${incomePoints[0].x} ${padTop + plotH} Z`;
  const outcomeArea = `${outcomeLine} L ${outcomePoints[outcomePoints.length - 1].x} ${
    padTop + plotH
  } L ${outcomePoints[0].x} ${padTop + plotH} Z`;

  // Top Selling Products
  const topProducts = inventory.slice(0, 5).map((item) => {
    const itemSales = sales.filter((s) => s.itemId === item.id || s.itemName === item.name);
    const soldQty = itemSales.reduce((acc, s) => acc + s.quantity, 0);
    return {
      ...item,
      soldQty,
    };
  });

  const activeHoverDay =
    hoveredDayIdx !== null ? dailySeries[hoveredDayIdx] : dailySeries[dailySeries.length - 1];

  const incomeStroke = isDark ? '#E2B866' : '#00629B';
  const outcomeStroke = isDark ? '#94A3B8' : '#F5B841';

  return (
    <div className="space-y-5">
      {/* ROW 1: 4 Small Rounded Rectangle Stat Blocks */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-2.5 sm:gap-4">
        {/* Card 1: Net Balance */}
        <div className={`${t.card} p-3 sm:p-4 flex flex-col justify-between gap-1.5`}>
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className={`text-[11px] sm:text-xs font-semibold truncate ${t.muted}`}>
                Net Balance
              </p>
              <div className="mt-0.5 flex items-baseline gap-1.5 flex-wrap">
                <span className={`text-base sm:text-xl font-bold font-mono tabular-nums ${t.heading}`}>
                  {netBalance >= 0 ? formatINR(netBalance) : `-${formatINR(Math.abs(netBalance))}`}
                </span>
                <span
                  className={`text-[10px] sm:text-xs font-bold ${
                    netBalance >= 0 ? t.incomeText : t.outcomeText
                  }`}
                >
                  {netBalance >= 0 ? '+Plus' : 'Minus'}
                </span>
              </div>
            </div>
            <div className={t.iconBadge}>
              <Wallet className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
          </div>
          <p className={`text-[10px] sm:text-[11px] font-mono truncate ${t.muted}`}>
            Cash {formatINR(cashInTotal)} • UPI {formatINR(upiInTotal)}
          </p>
        </div>

        {/* Card 2: Total Income */}
        <button
          type="button"
          onClick={() => onSwitchTab('sales')}
          className={`${t.card} ${t.cardHover} p-3 sm:p-4 flex flex-col justify-between gap-1.5 text-left transition-colors`}
        >
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className={`text-[11px] sm:text-xs font-semibold truncate ${t.muted}`}>
                Total Income
              </p>
              <div className="mt-0.5 flex items-baseline gap-1.5 flex-wrap">
                <span className={`text-base sm:text-xl font-bold font-mono tabular-nums ${t.heading}`}>
                  {formatINR(incomeTotal)}
                </span>
                <span className={`text-[10px] sm:text-xs font-bold ${t.incomeText}`}>
                  +{salesCount}
                </span>
              </div>
            </div>
            <div className={t.iconBadge}>
              <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
          </div>
          <p className={`text-[10px] sm:text-[11px] truncate ${t.muted}`}>
            {customerDueTotal > 0
              ? `${formatINR(customerDueTotal)} due`
              : 'Car & Packet Sales'}
          </p>
        </button>

        {/* Card 3: Total Outcome */}
        <button
          type="button"
          onClick={() => onSwitchTab('purchase')}
          className={`${t.card} ${t.cardHover} p-3 sm:p-4 flex flex-col justify-between gap-1.5 text-left transition-colors`}
        >
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className={`text-[11px] sm:text-xs font-semibold truncate ${t.muted}`}>
                Total Outcome
              </p>
              <div className="mt-0.5 flex items-baseline gap-1.5 flex-wrap">
                <span className={`text-base sm:text-xl font-bold font-mono tabular-nums ${t.heading}`}>
                  {formatINR(outcomeTotal)}
                </span>
                {purchaseDueTotal > 0 && (
                  <span className={`text-[10px] sm:text-xs font-bold ${t.outcomeText}`}>
                    due
                  </span>
                )}
              </div>
            </div>
            <div className={t.iconBadge}>
              <Anchor className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
          </div>
          <p className={`text-[10px] sm:text-[11px] truncate ${t.muted}`}>
            {purchaseDueTotal > 0
              ? `${formatINR(purchaseDueTotal)} shop due`
              : 'Wholesale & Fuel'}
          </p>
        </button>

        {/* Card 4: Car Stock */}
        <button
          type="button"
          onClick={() => onSwitchTab('packets')}
          className={`${t.card} ${t.cardHover} p-3 sm:p-4 flex flex-col justify-between gap-1.5 text-left transition-colors`}
        >
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className={`text-[11px] sm:text-xs font-semibold truncate ${t.muted}`}>
                Car Stock
              </p>
              <div className="mt-0.5 flex items-baseline gap-1.5 flex-wrap">
                <span className={`text-base sm:text-xl font-bold font-mono tabular-nums ${t.heading}`}>
                  {totalCarKg} kg
                </span>
                <span className={`text-[10px] sm:text-xs font-bold ${t.accentText}`}>
                  +{totalPacks} pk
                </span>
              </div>
            </div>
            <div className={t.iconBadge}>
              <Package className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
          </div>
          <p className={`text-[10px] sm:text-[11px] truncate ${t.muted}`}>
            Inside car &amp; packs
          </p>
        </button>
      </div>

      {/* ROW 2: Top Selling Fish (5 cols) + Smooth Dual-Line SVG Area Chart (7 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Top Selling Fish */}
        <div className={`${t.card} lg:col-span-5 p-5 flex flex-col`}>
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className={`text-base font-bold ${t.heading}`}>Top Selling Fish</h3>
              <p className={`text-xs ${t.muted}`}>Tap any item to bill immediately</p>
            </div>
            <button
              type="button"
              onClick={() => onOpenModal('sale')}
              className={`text-xs font-bold flex items-center gap-0.5 ${t.accentLink}`}
            >
              <Plus className="w-3.5 h-3.5" /> Quick Sell
            </button>
          </div>

          <div className={`flex items-center justify-between text-[10px] font-bold uppercase tracking-wider pb-2 border-b ${t.borderSubtle} ${t.muted}`}>
            <span>Product</span>
            <span>Rate / Stock</span>
          </div>

          <div className={`divide-y flex-1 ${t.divider}`}>
            {topProducts.map((item) => {
              const isPacket = item.unit === 'pack';
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onOpenModal(isPacket ? 'packet' : 'sale', 'income', item.id)}
                  className={`w-full py-3 flex items-center justify-between gap-3 rounded-xl px-1.5 -mx-1.5 transition-colors text-left ${t.hoverRow}`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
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
                    <div className="min-w-0">
                      <p className={`text-sm font-bold truncate ${t.heading}`}>{item.name}</p>
                      <p className="text-[11px] font-semibold">
                        <span className={t.incomeText}>
                          {item.soldQty > 0 ? `${item.soldQty} ${item.unit} sold` : 'In Stock'}
                        </span>
                        <span className={`font-normal ${t.muted}`}>
                          {' '}
                          • {item.stockQty} {item.unit} left
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className={`text-sm font-bold font-mono block ${t.accentText}`}>
                      {formatINR(item.retailRate)}
                    </span>
                    <span className={`text-[10px] ${t.muted}`}>/{item.unit}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Sales & Cashflow Overview Smooth Dual-Line SVG Area Chart */}
        <div className={`${t.card} lg:col-span-7 p-5 flex flex-col justify-between`}>
          <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
            <div>
              <h3 className={`text-base font-bold ${t.heading}`}>Sales &amp; Cashflow Overview</h3>
              <p className={`text-xs font-semibold mt-0.5 flex items-center gap-1.5 ${t.muted}`}>
                <span className={`font-bold ${t.incomeText}`}>↑ {activeHoverDay.label}:</span>
                <span className={`font-mono ${t.accentText}`}>
                  In {formatINR(activeHoverDay.dayIncome)}
                </span>
                <span>•</span>
                <span className={`font-mono ${isDark ? 'text-slate-300' : 'text-[#C78916]'}`}>
                  Out {formatINR(activeHoverDay.dayOutcome)}
                </span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Hours / Day / Week Selector */}
              <div
                className={`inline-flex items-center p-0.5 rounded-xl ${
                  isDark
                    ? 'bg-[#0B0B0D] border border-white/[0.08]'
                    : 'bg-[#F3F8FC] border border-[#00629B]/10'
                }`}
                role="group"
                aria-label="Chart granularity"
              >
                {(
                  [
                    { id: 'hours', label: 'Hours' },
                    { id: 'day', label: 'Day' },
                    { id: 'week', label: 'Week' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setChartMode(opt.id);
                      setHoveredDayIdx(null);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all ${
                      chartMode === opt.id ? t.pillActive : t.muted
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className={`flex items-center gap-3 text-[11px] font-semibold ${t.muted}`}>
                <span className="flex items-center gap-1.5">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: incomeStroke }}
                  />
                  Income
                </span>
                <span className="flex items-center gap-1.5">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: outcomeStroke }}
                  />
                  Outcome
                </span>
              </div>
            </div>
          </div>

          <div className="relative w-full mt-2">
            <svg
              viewBox={`0 0 ${svgW} ${svgH}`}
              className="w-full h-52 sm:h-60 overflow-visible select-none"
            >
              <defs>
                <linearGradient id="erpIncomeArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={incomeStroke} stopOpacity="0.24" />
                  <stop offset="100%" stopColor={incomeStroke} stopOpacity="0.0" />
                </linearGradient>
                <linearGradient id="erpOutcomeArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={outcomeStroke} stopOpacity="0.18" />
                  <stop offset="100%" stopColor={outcomeStroke} stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Dashed Grid Lines */}
              {[0, 0.25, 0.5, 0.75, 1].map((tVal, idx) => {
                const y = padTop + plotH * tVal;
                const val = Math.round(maxChartVal * (1 - tVal));
                return (
                  <g key={idx}>
                    <line
                      x1={padX}
                      x2={svgW - padX}
                      y1={y}
                      y2={y}
                      stroke={isDark ? 'rgba(255,255,255,0.08)' : '#E2EBF3'}
                      strokeDasharray="4 4"
                      strokeWidth="1"
                    />
                    <text
                      x={0}
                      y={y + 3}
                      fill={isDark ? '#71717A' : '#7D96AA'}
                      fontSize="10"
                      fontFamily="monospace"
                    >
                      {val >= 1000 ? `${(val / 1000).toFixed(1)}k` : val}
                    </text>
                  </g>
                );
              })}

              {/* Area Fills */}
              <path d={outcomeArea} fill="url(#erpOutcomeArea)" />
              <path d={incomeArea} fill="url(#erpIncomeArea)" />

              {/* Curves */}
              <path
                d={outcomeLine}
                fill="none"
                stroke={outcomeStroke}
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d={incomeLine}
                fill="none"
                stroke={incomeStroke}
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* X-axis Labels & Interactive Hover Targets */}
              {dailySeries.map((d, i) => {
                const ptIn = incomePoints[i];
                const ptOut = outcomePoints[i];
                const isHovered = hoveredDayIdx === i;
                return (
                  <g
                    key={d.label}
                    onClick={() => setHoveredDayIdx(i)}
                    onMouseEnter={() => setHoveredDayIdx(i)}
                    onMouseLeave={() => setHoveredDayIdx(null)}
                    className="cursor-pointer"
                  >
                    <rect
                      x={ptIn.x - 24}
                      y={padTop}
                      width={48}
                      height={plotH + 22}
                      fill="transparent"
                    />
                    {isHovered && (
                      <line
                        x1={ptIn.x}
                        x2={ptIn.x}
                        y1={padTop}
                        y2={padTop + plotH}
                        stroke={isDark ? 'rgba(226,184,102,0.35)' : '#BFD3E4'}
                        strokeDasharray="2 2"
                      />
                    )}
                    <circle
                      cx={ptOut.x}
                      cy={ptOut.y}
                      r={isHovered ? 4.5 : 2.5}
                      fill={outcomeStroke}
                    />
                    <circle
                      cx={ptIn.x}
                      cy={ptIn.y}
                      r={isHovered ? 5.5 : 3}
                      fill={incomeStroke}
                      stroke={isDark ? '#09090B' : '#FFFFFF'}
                      strokeWidth="1.5"
                    />
                    <text
                      x={ptIn.x}
                      y={svgH - 4}
                      textAnchor="middle"
                      fill={
                        isHovered
                          ? incomeStroke
                          : isDark
                          ? '#71717A'
                          : '#7D96AA'
                      }
                      fontWeight={isHovered ? '700' : '500'}
                      fontSize="11"
                    >
                      {d.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </div>

      {/* ROW 3: Recent Activity Table (7 cols) + Featured Volume Bar Card (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Recent Entries Table */}
        <div className={`${t.card} lg:col-span-7 overflow-hidden`}>
          <div className={`px-5 py-4 border-b flex items-center justify-between ${t.borderSubtle}`}>
            <div>
              <h3 className={`text-base font-bold ${t.heading}`}>Recent Income &amp; Outcome</h3>
              <p className={`text-xs ${t.muted}`}>Live ledger from your car &amp; wholesale trips</p>
            </div>
            <button
              type="button"
              onClick={() => onSwitchTab('cashbook')}
              className={`text-xs font-bold ${t.accentLink}`}
            >
              View Ledger →
            </button>
          </div>

          <div className={`divide-y ${t.divider}`}>
            {recentCashbook.length === 0 ? (
              <div className={`py-10 px-5 text-center text-xs ${t.muted}`}>
                No financial transactions recorded yet. Use Quick Sell, Packet Sale, Wholesale, or Expense to log entries.
              </div>
            ) : (
              recentCashbook.slice(0, 5).map((entry) => (
                <div
                  key={entry.id}
                  className={`px-5 py-3.5 flex items-center justify-between gap-3 transition-colors ${t.hoverRow}`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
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
                      <p className={`text-sm font-semibold truncate ${t.heading}`}>{entry.title}</p>
                      <p className={`text-[11px] ${t.muted}`}>
                        {entry.category} • {entry.paymentMode} • {formatShortTime(entry.timestamp)}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`text-sm font-bold font-mono tabular-nums shrink-0 ${
                      entry.type === 'income' ? t.incomeText : t.outcomeText
                    }`}
                  >
                    {entry.type === 'income' ? '+' : '−'}
                    {formatINR(entry.amount)}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Daily Volume Card (Adapts cleanly between Ocean Blue/Gold and Obsidian/Gold) */}
        <div
          className={`lg:col-span-5 rounded-2xl p-5 flex flex-col justify-between ${
            isDark
              ? 'bg-gradient-to-tl from-[#0E0F13] to-[#1A1813] border border-[#E2B866]/20 text-[#F5F0E6] shadow-[0_18px_32px_rgba(0,0,0,0.45)]'
              : 'bg-gradient-to-tl from-[#00446D] to-[#00629B] text-white shadow-[0_18px_32px_rgba(0,98,155,0.22)]'
          }`}
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-white/75">
                {chartMode === 'hours'
                  ? 'Hourly Volume'
                  : chartMode === 'week'
                  ? 'Weekly Volume'
                  : 'Daily Volume'}
              </span>
              <span className="text-xs font-mono text-[#F5B841] font-bold">
                {salesCount} Bills
              </span>
            </div>

            <div className="h-28 bg-black/20 rounded-xl p-3 flex items-end justify-between gap-2">
              {dailySeries.map((d, idx) => {
                const hPct = Math.max(12, Math.round((d.dayIncome / maxChartVal) * 100));
                const isToday = idx === dailySeries.length - 1;
                return (
                  <div key={d.label} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                    <div
                      className={`w-2.5 sm:w-3 rounded-full transition-all duration-300 ${
                        isDark
                          ? 'bg-gradient-to-t from-[#B68938] to-[#F2D591]'
                          : isToday
                          ? 'bg-[#F5B841]'
                          : 'bg-white/90'
                      }`}
                      style={{ height: `${hPct}%` }}
                      title={`${d.label}: ${formatINR(d.dayIncome)}`}
                    />
                    <span className="text-[9px] text-white/75 font-mono">{d.label.slice(0, 3)}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-white/15 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onOpenModal('sale')}
              className={`py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm active:scale-95 transition-all ${
                isDark
                  ? 'bg-gradient-to-tl from-[#B68938] to-[#F2D591] text-[#09090B]'
                  : 'bg-[#F5B841] hover:bg-[#f7c35c] text-[#00446D]'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>+ Car Sale</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenModal('packet')}
              className="py-2.5 px-3 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold flex items-center justify-center gap-1.5 active:scale-95 transition-all"
            >
              <Package className="w-3.5 h-3.5 text-[#F5B841]" />
              <span>+ Packet</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenModal('purchase')}
              className="py-2.5 px-3 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold flex items-center justify-center gap-1.5 active:scale-95 transition-all"
            >
              <Anchor className="w-3.5 h-3.5 text-[#F5B841]" />
              <span>+ Wholesale</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenModal('cash', 'outcome')}
              className="py-2.5 px-3 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold flex items-center justify-center gap-1.5 active:scale-95 transition-all"
            >
              <Fuel className="w-3.5 h-3.5 text-rose-300" />
              <span>+ Fuel / Ice</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
