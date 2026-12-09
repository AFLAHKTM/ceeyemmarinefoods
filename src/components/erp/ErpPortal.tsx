'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import {
  LayoutGrid,
  ShoppingBag,
  Package,
  Anchor,
  BookOpen,
  Boxes,
  RotateCcw,
  ArrowLeft,
  Plus,
  Search,
  Fuel,
  Sun,
  Moon,
  Cloud,
  CloudOff,
} from 'lucide-react';
import { ErpTab, TimeframeFilter, CashType } from '../../types/erp';
import { useErpStore, isWithinTimeframe } from './useErpStore';
import { ErpThemeMode, getErpTheme } from './erpTheme';
import { ErpOverview } from './ErpOverview';
import { ErpSalesView } from './ErpSalesView';
import { ErpPacketSaleView } from './ErpPacketSaleView';
import { ErpPurchaseView } from './ErpPurchaseView';
import { ErpItemsView } from './ErpItemsView';
import { ErpCashbookView } from './ErpCashbookView';
import { ErpModals, ActiveErpModal } from './ErpModals';

const THEME_STORAGE_KEY = 'ceeyem_erp_theme';

export const CeeyemBrandBadge: React.FC<{ compact?: boolean; isDark?: boolean }> = ({
  compact = false,
  isDark = false,
}) => (
  <div
    className={`inline-flex flex-col items-center justify-center rounded-xl select-none transition-all ${
      isDark
        ? 'bg-[#141519] border border-[#E2B866]/30 shadow-[0_6px_16px_rgba(0,0,0,0.4)]'
        : 'bg-[#00629B] shadow-[0_6px_16px_rgba(0,98,155,0.28)]'
    } ${compact ? 'px-2.5 py-1' : 'px-3.5 py-2'}`}
  >
    <div
      className={`font-heading font-black tracking-wide leading-none flex items-baseline ${
        compact ? 'text-xs' : 'text-base'
      }`}
    >
      <span className="text-white">CEE</span>
      <span className={isDark ? 'text-[#E2B866]' : 'text-[#F5B841]'}>Y</span>
      <span className="text-white">EM</span>
    </div>
    {!compact && (
      <span
        className={`text-[8px] font-semibold tracking-[0.26em] uppercase mt-1 leading-none ${
          isDark ? 'text-[#E2B866]' : 'text-[#F5B841]'
        }`}
      >
        MARINE FOODS
      </span>
    )}
  </div>
);

export const ErpPortal: React.FC = () => {
  const {
    state,
    firebaseStatus,
    addSale,
    markSalePaid,
    deleteSale,
    addPurchase,
    markPurchasePaid,
    deletePurchase,
    addCashEntry,
    deleteCashEntry,
    updateStockQty,
    addInventoryItem,
    updateInventoryItem,
    deleteInventoryItem,
    resetDemoData,
  } = useErpStore();

  const [themeMode, setThemeMode] = useState<ErpThemeMode>('light');
  const [activeTab, setActiveTab] = useState<ErpTab>('overview');
  const [timeframe, setTimeframe] = useState<TimeframeFilter>('all');
  const [globalSearch, setGlobalSearch] = useState('');
  const [activeModal, setActiveModal] = useState<ActiveErpModal>(null);
  const [initialCashType, setInitialCashType] = useState<CashType>('outcome');
  const [preselectedItemId, setPreselectedItemId] = useState<string | undefined>(undefined);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') {
        setThemeMode(saved);
      }
    } catch {
      // Ignore storage error
    }
  }, []);

  const toggleTheme = () => {
    setThemeMode((prev) => {
      const next: ErpThemeMode = prev === 'light' ? 'dark' : 'light';
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Ignore storage error
      }
      return next;
    });
  };

  const isDark = themeMode === 'dark';
  const t = getErpTheme(isDark);

  const openModal = (
    modal: ActiveErpModal,
    cashType: CashType = 'outcome',
    itemId?: string
  ) => {
    setInitialCashType(cashType);
    setPreselectedItemId(itemId);
    setActiveModal(modal);
  };

  // Filtered datasets based on timeframe
  const filteredSales = useMemo(
    () => state.sales.filter((s) => isWithinTimeframe(s.timestamp, timeframe)),
    [state.sales, timeframe]
  );

  const looseSales = useMemo(
    () => filteredSales.filter((s) => s.unit !== 'pack'),
    [filteredSales]
  );

  const packetSales = useMemo(
    () => filteredSales.filter((s) => s.unit === 'pack'),
    [filteredSales]
  );

  const looseInventory = useMemo(
    () => state.inventory.filter((i) => i.unit !== 'pack'),
    [state.inventory]
  );

  const packetInventory = useMemo(
    () => state.inventory.filter((i) => i.unit === 'pack'),
    [state.inventory]
  );

  const filteredPurchases = useMemo(
    () => state.purchases.filter((p) => isWithinTimeframe(p.timestamp, timeframe)),
    [state.purchases, timeframe]
  );

  const filteredCashbook = useMemo(
    () => state.cashbook.filter((c) => isWithinTimeframe(c.timestamp, timeframe)),
    [state.cashbook, timeframe]
  );

  const incomeTotal = useMemo(
    () =>
      filteredCashbook
        .filter((c) => c.type === 'income')
        .reduce((acc, c) => acc + c.amount, 0),
    [filteredCashbook]
  );

  const outcomeTotal = useMemo(
    () =>
      filteredCashbook
        .filter((c) => c.type === 'outcome')
        .reduce((acc, c) => acc + c.amount, 0),
    [filteredCashbook]
  );

  const cashInTotal = useMemo(
    () =>
      filteredCashbook
        .filter((c) => c.type === 'income' && c.paymentMode === 'Cash')
        .reduce((acc, c) => acc + c.amount, 0),
    [filteredCashbook]
  );

  const upiInTotal = useMemo(
    () =>
      filteredCashbook
        .filter((c) => c.type === 'income' && (c.paymentMode === 'UPI' || c.paymentMode === 'Card'))
        .reduce((acc, c) => acc + c.amount, 0),
    [filteredCashbook]
  );

  const customerDueTotal = useMemo(
    () =>
      state.sales
        .filter((s) => !s.isPaid)
        .reduce((acc, s) => acc + s.total, 0),
    [state.sales]
  );

  const purchaseDueTotal = useMemo(
    () =>
      state.purchases
        .filter((p) => !p.isPaid)
        .reduce((acc, p) => acc + p.total, 0),
    [state.purchases]
  );

  const tabs: { id: ErpTab; label: string; shortLabel: string; icon: React.ReactNode }[] = [
    { id: 'overview', label: 'Dashboard', shortLabel: 'Overview', icon: <LayoutGrid className="w-4 h-4" /> },
    { id: 'sales', label: 'Car Sales', shortLabel: 'Car Sales', icon: <ShoppingBag className="w-4 h-4" /> },
    { id: 'packets', label: 'Packet Sale', shortLabel: 'Packets', icon: <Package className="w-4 h-4" /> },
    { id: 'purchase', label: 'Wholesale', shortLabel: 'Wholesale', icon: <Anchor className="w-4 h-4" /> },
    { id: 'items', label: 'Item Management', shortLabel: 'Items', icon: <Boxes className="w-4 h-4" /> },
    { id: 'cashbook', label: 'Income & Outcome', shortLabel: 'Ledger', icon: <BookOpen className="w-4 h-4" /> },
  ];

  const activeTabMeta = tabs.find((tItem) => tItem.id === activeTab) || tabs[0];

  return (
    <div className={`min-h-screen flex font-sans transition-colors duration-200 ${t.pageBg}`}>
      {/* ─────────────────────────────────────────────────────────────
          DESKTOP LEFT SIDEBAR
         ───────────────────────────────────────────────────────────── */}
      <aside className={`hidden lg:flex w-64 shrink-0 flex-col justify-between py-5 px-4 sticky top-0 h-screen ${t.sidebarBg}`}>
        <div>
          {/* Sidebar Brand Header */}
          <div className="px-2 py-1 flex items-center justify-between gap-2">
            <CeeyemBrandBadge isDark={isDark} />
            <span
              className={`px-2 py-0.5 rounded-md font-mono text-[10px] font-bold ${
                isDark
                  ? 'bg-[#E2B866]/15 text-[#E2B866] border border-[#E2B866]/25'
                  : 'bg-[#00629B]/10 text-[#00629B]'
              }`}
            >
              CAR ERP
            </span>
          </div>

          <div
            className={`h-px my-4 bg-gradient-to-r from-transparent to-transparent ${
              isDark ? 'via-[#E2B866]/30' : 'via-[#00629B]/20'
            }`}
          />

          {/* Main Sidebar Navigation */}
          <nav className="space-y-1.5" aria-label="ERP Desktop Navigation">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs transition-all ${
                    isActive
                      ? isDark
                        ? 'bg-[#15161A] border border-[#E2B866]/25 shadow-[0_12px_24px_rgba(0,0,0,0.4)] text-[#F5F0E6] font-bold'
                        : 'bg-white shadow-[0_14px_24px_rgba(0,98,155,0.08)] text-[#0B253A] font-bold'
                      : isDark
                      ? 'text-[#9E9990] hover:text-[#F5F0E6] font-medium hover:bg-white/[0.03]'
                      : 'text-[#5A748A] hover:text-[#0B253A] font-medium hover:bg-white/70'
                  }`}
                >
                  <span
                    className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${
                      isActive
                        ? isDark
                          ? 'bg-gradient-to-tl from-[#B68938] to-[#F2D591] text-[#09090B] shadow-[0_4px_12px_rgba(226,184,102,0.3)]'
                          : 'bg-gradient-to-tl from-[#004A76] to-[#0073B5] text-white shadow-[0_4px_12px_rgba(0,98,155,0.3)]'
                        : isDark
                        ? 'bg-[#15161A] border border-white/[0.08] text-[#E2B866]'
                        : 'bg-white text-[#00629B] shadow-[0_4px_10px_rgba(0,98,155,0.08)]'
                    }`}
                  >
                    {tab.icon}
                  </span>
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Quick Entry Actions Section */}
          <div className="mt-6 pt-4">
            <span className={`px-3 text-[10px] font-bold uppercase tracking-wider block mb-2 opacity-80 ${t.muted}`}>
              Quick Entry
            </span>
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => openModal('sale')}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium transition-colors ${t.muted} ${t.hoverRow}`}
              >
                <span className={`w-7 h-7 rounded-lg flex items-center justify-center ${isDark ? 'bg-[#15161A] border border-white/[0.08] text-[#E2B866]' : 'bg-white shadow-sm text-[#00629B]'}`}>
                  <Plus className="w-3.5 h-3.5" />
                </span>
                <span>New Car Sale</span>
              </button>

              <button
                type="button"
                onClick={() => openModal('packet')}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium transition-colors ${t.muted} ${t.hoverRow}`}
              >
                <span className={`w-7 h-7 rounded-lg flex items-center justify-center ${isDark ? 'bg-[#15161A] border border-white/[0.08] text-[#E2B866]' : 'bg-white shadow-sm text-[#D99B26]'}`}>
                  <Package className="w-3.5 h-3.5" />
                </span>
                <span>New Packet Sale</span>
              </button>

              <button
                type="button"
                onClick={() => openModal('purchase')}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium transition-colors ${t.muted} ${t.hoverRow}`}
              >
                <span className={`w-7 h-7 rounded-lg flex items-center justify-center ${isDark ? 'bg-[#15161A] border border-white/[0.08] text-[#E2B866]' : 'bg-white shadow-sm text-[#00629B]'}`}>
                  <Anchor className="w-3.5 h-3.5" />
                </span>
                <span>Wholesale Buy</span>
              </button>

              <button
                type="button"
                onClick={() => openModal('item')}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium transition-colors ${t.muted} ${t.hoverRow}`}
              >
                <span className={`w-7 h-7 rounded-lg flex items-center justify-center ${isDark ? 'bg-[#15161A] border border-white/[0.08] text-[#E2B866]' : 'bg-white shadow-sm text-[#00629B]'}`}>
                  <Boxes className="w-3.5 h-3.5" />
                </span>
                <span>Add Product Item</span>
              </button>

              <button
                type="button"
                onClick={() => openModal('cash', 'outcome')}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium transition-colors ${t.muted} ${t.hoverRow}`}
              >
                <span className={`w-7 h-7 rounded-lg flex items-center justify-center ${isDark ? 'bg-[#15161A] border border-white/[0.08] text-rose-400' : 'bg-white shadow-sm text-rose-600'}`}>
                  <Fuel className="w-3.5 h-3.5" />
                </span>
                <span>Fuel / Ice Expense</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Storefront & Partner Portal Links */}
        <div className={`pt-4 border-t space-y-1 ${t.borderSubtle}`}>
          <Link
            href="/partnership"
            className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${t.accentText} ${t.hoverRow}`}
          >
            <LayoutGrid className="w-4 h-4" />
            <span>60-Day Partner System</span>
          </Link>
          <Link
            href="/"
            className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${t.muted} ${t.hoverRow}`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Website</span>
          </Link>
        </div>
      </aside>

      {/* ─────────────────────────────────────────────────────────────
          MAIN DASHBOARD AREA
         ───────────────────────────────────────────────────────────── */}
      <div className="flex-1 min-w-0 flex flex-col pb-24 lg:pb-10">
        {/* Top Navbar */}
        <header className={`sticky top-0 z-30 ${t.headerBg}`}>
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
            {/* Left Breadcrumb + Title */}
            <div className="flex items-center gap-2.5 min-w-0">
              <Link
                href="/"
                className={`lg:hidden p-2 -ml-2 rounded-xl transition-colors ${
                  isDark
                    ? 'bg-[#141519] border border-white/[0.08] text-[#9E9990] hover:text-[#E2B866]'
                    : 'bg-white shadow-sm text-[#5A748A] hover:text-[#00629B]'
                }`}
                aria-label="Back to Storefront"
              >
                <ArrowLeft className="w-4 h-4" />
              </Link>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="lg:hidden">
                    <CeeyemBrandBadge compact isDark={isDark} />
                  </span>
                  <span className={`hidden lg:inline text-[11px] font-medium ${t.muted}`}>
                    Ceeyem Marine Foods / {activeTabMeta.label}
                  </span>
                </div>
                <h1 className={`text-xs sm:text-base font-bold truncate leading-tight mt-0.5 lg:mt-0 ${t.heading}`}>
                  {activeTabMeta.label}
                </h1>
              </div>
            </div>

            {/* Right Controls: Search, Timeframe Pills, Quick Theme Toggle, Reset */}
            <div className="flex items-center gap-2">
              {/* Search Box (Desktop/Tablet) */}
              <div className="hidden md:flex items-center relative w-48">
                <Search className={`w-3.5 h-3.5 absolute left-3 pointer-events-none ${t.muted}`} />
                <input
                  type="text"
                  placeholder="Type here..."
                  value={globalSearch}
                  onChange={(e) => setGlobalSearch(e.target.value)}
                  className={`w-full h-9 pl-8 pr-3 rounded-xl text-xs ${t.input}`}
                />
              </div>

              {/* Timeframe Switcher */}
              <div
                className={`hidden sm:flex items-center p-1 rounded-xl ${
                  isDark
                    ? 'bg-[#141519] border border-white/[0.08]'
                    : 'bg-white shadow-sm border border-[#00629B]/10'
                }`}
              >
                {(
                  [
                    { id: 'today', label: 'Today' },
                    { id: 'week', label: '7D' },
                    { id: 'month', label: '30D' },
                    { id: 'all', label: 'All' },
                  ] as const
                ).map((tf) => (
                  <button
                    key={tf.id}
                    type="button"
                    onClick={() => setTimeframe(tf.id)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] transition-all ${
                      timeframe === tf.id ? t.pillActive : t.muted
                    }`}
                  >
                    {tf.label}
                  </button>
                ))}
              </div>

              {/* Firebase Realtime Sync Pill */}
              <span
                title={
                  firebaseStatus === 'connected'
                    ? 'Synced with Firebase Realtime Database (ceeyemmarinefood)'
                    : firebaseStatus === 'permission_denied'
                    ? 'Firebase RTDB rules are locked — update Realtime Database Rules to enable cloud sync'
                    : firebaseStatus === 'connecting'
                    ? 'Connecting to Firebase Realtime Database...'
                    : 'Offline (using local browser cache)'
                }
                className={`h-9 px-2.5 rounded-xl flex items-center gap-1.5 text-[11px] font-semibold border ${
                  firebaseStatus === 'connected'
                    ? isDark
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                      : 'bg-emerald-50 border-emerald-200 text-emerald-700'
                    : firebaseStatus === 'permission_denied'
                    ? isDark
                      ? 'bg-amber-500/10 border-amber-500/30 text-amber-400'
                      : 'bg-amber-50 border-amber-200 text-amber-700'
                    : isDark
                    ? 'bg-[#141519] border-white/[0.08] text-[#9E9990]'
                    : 'bg-white border-slate-200 text-slate-500'
                }`}
              >
                {firebaseStatus === 'connected' ? (
                  <Cloud className="w-3.5 h-3.5 shrink-0" />
                ) : (
                  <CloudOff className="w-3.5 h-3.5 shrink-0" />
                )}
                <span className="hidden md:inline">
                  {firebaseStatus === 'connected'
                    ? 'Firebase Live'
                    : firebaseStatus === 'permission_denied'
                    ? 'DB Locked'
                    : firebaseStatus === 'connecting'
                    ? 'Syncing'
                    : 'Local'}
                </span>
              </span>

              {/* Quick Light / Dark Theme Switcher Button */}
              <button
                type="button"
                onClick={toggleTheme}
                title={isDark ? 'Switch to Light Ocean Theme' : 'Switch to Dark Gold Theme'}
                aria-label={isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
                className={`h-9 px-2.5 sm:px-3 rounded-xl flex items-center gap-1.5 text-xs font-semibold transition-all active:scale-95 ${
                  isDark
                    ? 'bg-[#141519] border border-[#E2B866]/30 text-[#E2B866] hover:bg-[#1b1c22]'
                    : 'bg-white shadow-sm border border-[#00629B]/15 text-[#00629B] hover:bg-[#eaf3fa]'
                }`}
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                <span className="hidden sm:inline text-[11px]">
                  {isDark ? 'Light' : 'Dark'}
                </span>
              </button>

              <button
                type="button"
                onClick={resetDemoData}
                title="Reset sample data"
                aria-label="Reset sample data"
                className={`p-2 rounded-xl transition-colors ${
                  isDark
                    ? 'bg-[#141519] border border-white/[0.08] text-[#9E9990] hover:text-[#E2B866]'
                    : 'bg-white shadow-sm border border-[#00629B]/10 text-[#5A748A] hover:text-[#00629B]'
                }`}
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>
        </header>

        {/* Main View Content */}
        <main className="max-w-6xl w-full mx-auto px-4 sm:px-6 pt-2 sm:pt-4">
          {/* Mobile-only compact timeframe bar */}
          <div
            className={`flex sm:hidden items-center justify-between gap-1 p-1 rounded-xl mb-4 ${
              isDark
                ? 'bg-[#141519] border border-white/[0.08]'
                : 'bg-white shadow-[0_8px_18px_rgba(0,98,155,0.05)] border border-[#00629B]/10'
            }`}
          >
            {(
              [
                { id: 'today', label: 'Today' },
                { id: 'week', label: '7 Days' },
                { id: 'month', label: '30 Days' },
                { id: 'all', label: 'All' },
              ] as const
            ).map((tf) => (
              <button
                key={tf.id}
                type="button"
                onClick={() => setTimeframe(tf.id)}
                className={`flex-1 py-1.5 rounded-lg text-[11px] font-semibold transition-all ${
                  timeframe === tf.id ? t.pillActive : t.muted
                }`}
              >
                {tf.label}
              </button>
            ))}
          </div>

          {activeTab === 'overview' && (
            <ErpOverview
              isDark={isDark}
              incomeTotal={incomeTotal}
              outcomeTotal={outcomeTotal}
              cashInTotal={cashInTotal}
              upiInTotal={upiInTotal}
              salesCount={filteredSales.length}
              customerDueTotal={customerDueTotal}
              purchaseDueTotal={purchaseDueTotal}
              inventory={state.inventory}
              recentCashbook={filteredCashbook}
              allCashbook={state.cashbook}
              sales={filteredSales}
              purchases={filteredPurchases}
              onOpenModal={openModal}
              onSwitchTab={(tab) => setActiveTab(tab)}
            />
          )}

          {activeTab === 'sales' && (
            <ErpSalesView
              isDark={isDark}
              sales={looseSales}
              inventory={looseInventory}
              globalSearch={globalSearch}
              onAddClick={(itemId) => openModal('sale', 'income', itemId)}
              onMarkPaid={(id) => markSalePaid(id, 'Cash')}
              onDeleteSale={deleteSale}
            />
          )}

          {activeTab === 'packets' && (
            <ErpPacketSaleView
              isDark={isDark}
              packetSales={packetSales}
              packetInventory={packetInventory}
              globalSearch={globalSearch}
              onAddClick={(itemId) => openModal('packet', 'income', itemId)}
              onMarkPaid={(id) => markSalePaid(id, 'Cash')}
              onDeleteSale={deleteSale}
              onAddPacketItem={() => openModal('item', 'income', '__new_pack__')}
              onEditPacketItem={(itemId) => openModal('item', 'income', itemId)}
              onUpdateStockQty={updateStockQty}
              onDeletePacketItem={deleteInventoryItem}
            />
          )}

          {activeTab === 'purchase' && (
            <ErpPurchaseView
              isDark={isDark}
              purchases={filteredPurchases}
              inventory={state.inventory}
              globalSearch={globalSearch}
              onAddClick={() => openModal('purchase')}
              onMarkPaid={(id, mode) => markPurchasePaid(id, mode)}
              onDeletePurchase={deletePurchase}
              onUpdateStockQty={updateStockQty}
            />
          )}

          {activeTab === 'items' && (
            <ErpItemsView
              isDark={isDark}
              inventory={state.inventory}
              sales={filteredSales}
              globalSearch={globalSearch}
              onAddClick={() => openModal('item')}
              onEditClick={(itemId) => openModal('item', 'income', itemId)}
              onUpdateStockQty={updateStockQty}
              onDeleteItem={deleteInventoryItem}
            />
          )}

          {activeTab === 'cashbook' && (
            <ErpCashbookView
              isDark={isDark}
              entries={filteredCashbook}
              globalSearch={globalSearch}
              onAddClick={(type) => openModal('cash', type)}
              onDeleteEntry={deleteCashEntry}
            />
          )}
        </main>
      </div>

      {/* Mobile Floating Quick-Action Button */}
      <button
        type="button"
        onClick={() => {
          if (activeTab === 'packets') openModal('packet');
          else if (activeTab === 'purchase') openModal('purchase');
          else if (activeTab === 'items') openModal('item');
          else if (activeTab === 'cashbook') openModal('cash', 'outcome');
          else openModal('sale');
        }}
        aria-label="Quick Add"
        className={`lg:hidden fixed right-4 bottom-20 z-30 w-12 h-12 rounded-full flex items-center justify-center active:scale-95 transition-transform ${
          isDark
            ? 'bg-gradient-to-tl from-[#B68938] to-[#F2D591] text-[#09090B] shadow-[0_8px_24px_rgba(226,184,102,0.35)]'
            : 'bg-gradient-to-tl from-[#004A76] to-[#0073B5] text-[#F5B841] border-2 border-white shadow-[0_8px_22px_rgba(0,98,155,0.35)]'
        }`}
      >
        <Plus className="w-5 h-5 stroke-[2.5]" />
      </button>

      {/* Mobile & Tablet Sticky Bottom Navigation (6 Columns) */}
      <nav
        aria-label="ERP Bottom Navigation"
        className={`lg:hidden fixed bottom-0 left-0 right-0 z-40 backdrop-blur-md px-1 py-1.5 grid grid-cols-6 gap-0.5 ${
          isDark
            ? 'bg-[#111215]/95 border-t border-white/[0.08] shadow-[0_-8px_24px_rgba(0,0,0,0.6)]'
            : 'bg-white/95 border-t border-[#00629B]/10 shadow-[0_-8px_24px_rgba(0,98,155,0.06)]'
        }`}
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center justify-center gap-0.5 py-1.5 px-0.5 rounded-xl transition-all min-w-0 ${
                isActive ? `${t.accentText} font-bold` : t.muted
              }`}
            >
              <span
                className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all ${
                  isActive
                    ? isDark
                      ? 'bg-gradient-to-tl from-[#B68938] to-[#F2D591] text-[#09090B] shadow-sm'
                      : 'bg-[#00629B] text-[#F5B841] shadow-sm'
                    : `bg-transparent ${t.muted}`
                }`}
              >
                {tab.icon}
              </span>
              <span className="text-[9px] leading-tight truncate w-full text-center">
                {tab.shortLabel}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Entry Modals */}
      <ErpModals
        isDark={isDark}
        activeModal={activeModal}
        initialCashType={initialCashType}
        preselectedItemId={preselectedItemId}
        defaultWholesaleShop={state.wholesaleShopName}
        onClose={() => setActiveModal(null)}
        inventory={state.inventory}
        onAddSale={addSale}
        onAddPurchase={addPurchase}
        onAddCashEntry={addCashEntry}
        onAddInventoryItem={addInventoryItem}
        onUpdateInventoryItem={updateInventoryItem}
        onDeleteInventoryItem={deleteInventoryItem}
      />
    </div>
  );
};
