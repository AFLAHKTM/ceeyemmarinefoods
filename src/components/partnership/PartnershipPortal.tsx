'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { DatabaseAccessNotice } from '../DatabaseAccessNotice';
import {
  LayoutGrid,
  CalendarCheck,
  ClipboardList,
  Store,
  Wallet,
  Award,
  Scale,
  ArrowLeft,
  Sun,
  Moon,
  Shield,
  User,
  LogOut,
  Anchor,
  FileDown,
  Settings,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { PartnershipTab } from '../../types/partnership';
import { computePartnershipMetrics } from '../../lib/partnershipEngine';
import { usePartnershipStore, PortalMode } from './usePartnershipStore';
import { getErpTheme, ErpThemeMode } from '../erp/erpTheme';
import { CeeyemBrandBadge } from '../erp/ErpPortal';
import { PartnershipDashboard } from './PartnershipDashboard';
import { DailyActivityView } from './DailyActivityView';
import { TaskManagementView } from './TaskManagementView';
import { RetailerCrmView } from './RetailerCrmView';
import { FinanceCapitalView } from './FinanceCapitalView';
import { PerformanceEvaluationView } from './PerformanceEvaluationView';
import { FinalDecisionView } from './FinalDecisionView';
import { PartnershipLoginView } from './PartnershipLoginView';
import { exportPartnershipReportPdf } from './exportPartnershipPdf';
import { SimpleModal } from './SimpleModal';

const THEME_KEY = 'ceeyem_erp_theme';

export const PartnershipPortal: React.FC<{ portalMode?: PortalMode }> = ({
  portalMode = 'both',
}) => {
  const store = usePartnershipStore(portalMode);
  const [activeTab, setActiveTab] = useState<PartnershipTab>('dashboard');
  const [themeMode, setThemeMode] = useState<ErpThemeMode>('light');
  const [openNewReportSignal, setOpenNewReportSignal] = useState(false);

  // Settings modal
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [partnerName, setPartnerName] = useState(store.state.config.partnerName);
  const [partnerPhone, setPartnerPhone] = useState(store.state.config.partnerPhone);
  const [partnerLoginId, setPartnerLoginId] = useState(
    store.state.config.partnerLoginId || 'partner'
  );
  const [partnerPasscode, setPartnerPasscode] = useState(
    store.state.config.partnerPasscode || '1234'
  );
  const [marketFocus, setMarketFocus] = useState(store.state.config.marketFocus);
  const [startDate, setStartDate] = useState(store.state.config.startDate);
  const [monthlyComp, setMonthlyComp] = useState(
    String(store.state.config.agreedMonthlyCompensation)
  );
  const [founderCap, setFounderCap] = useState(
    String(store.state.config.intendedFounderCapital)
  );
  const [partnerCap, setPartnerCap] = useState(
    String(store.state.config.intendedPartnerCapital)
  );
  const [founderPin, setFounderPin] = useState(store.state.config.founderPin);

  useEffect(() => {
    setPartnerName(store.state.config.partnerName);
    setPartnerPhone(store.state.config.partnerPhone);
    setPartnerLoginId(store.state.config.partnerLoginId || 'partner');
    setPartnerPasscode(store.state.config.partnerPasscode || '1234');
    setMarketFocus(store.state.config.marketFocus);
    setStartDate(store.state.config.startDate);
    setMonthlyComp(String(store.state.config.agreedMonthlyCompensation));
    setFounderCap(String(store.state.config.intendedFounderCapital));
    setPartnerCap(String(store.state.config.intendedPartnerCapital));
    setFounderPin(store.state.config.founderPin);
  }, [store.state.config]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'dark' || saved === 'light') {
        setThemeMode(saved);
      }
    } catch {
      // ignore
    }
  }, []);

  const toggleTheme = () => {
    setThemeMode((prev) => {
      const next: ErpThemeMode = prev === 'light' ? 'dark' : 'light';
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch {
        // ignore
      }
      return next;
    });
  };

  const isDark = themeMode === 'dark';
  const t = getErpTheme(isDark);

  const metrics = useMemo(
    () => computePartnershipMetrics(store.state),
    [store.state]
  );

  const pendingReportsCount = store.state.dailyReports.filter(
    (r) => r.founderStatus === 'pending_review'
  ).length;
  const pendingExpensesCount = store.state.expenses.filter(
    (e) => e.approvalStatus === 'pending'
  ).length;

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    store.updateConfig({
      partnerName: partnerName.trim() || store.state.config.partnerName,
      partnerPhone: partnerPhone.trim(),
      partnerLoginId: partnerLoginId.trim() || 'partner',
      partnerPasscode: partnerPasscode.trim() || '1234',
      marketFocus: marketFocus.trim(),
      startDate,
      agreedMonthlyCompensation: Number(monthlyComp) || 0,
      intendedFounderCapital: Number(founderCap) || 0,
      intendedPartnerCapital: Number(partnerCap) || 0,
      founderPin: founderPin.trim() || '2026',
    });
    setSettingsOpen(false);
  };

  const tabs: {
    id: PartnershipTab;
    label: string;
    shortLabel: string;
    badge?: number;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'dashboard',
      label: 'Overview',
      shortLabel: 'Home',
      icon: <LayoutGrid className="w-4 h-4" />,
    },
    {
      id: 'daily',
      label: 'Daily Check-In',
      shortLabel: 'Daily',
      badge: store.role === 'founder' ? pendingReportsCount : undefined,
      icon: <CalendarCheck className="w-4 h-4" />,
    },
    {
      id: 'tasks',
      label: 'Tasks',
      shortLabel: 'Tasks',
      badge: metrics.overdueTasks > 0 ? metrics.overdueTasks : undefined,
      icon: <ClipboardList className="w-4 h-4" />,
    },
    {
      id: 'crm',
      label: 'Shops & Sales',
      shortLabel: 'Shops',
      icon: <Store className="w-4 h-4" />,
    },
    {
      id: 'finance',
      label: 'Money & Expenses',
      shortLabel: 'Money',
      badge: store.role === 'founder' ? pendingExpensesCount : undefined,
      icon: <Wallet className="w-4 h-4" />,
    },
    {
      id: 'evaluation',
      label: store.role === 'founder' ? 'Scorecard' : 'My Score',
      shortLabel: 'Score',
      icon: <Award className="w-4 h-4" />,
    },
    ...(store.role === 'founder'
      ? [
          {
            id: 'decision' as const,
            label: 'Final Decision',
            shortLabel: 'Decide',
            icon: <Scale className="w-4 h-4" />,
          },
        ]
      : []),
  ];

  const activeTabMeta = tabs.find((x) => x.id === activeTab) || tabs[0];

  if (store.syncStatus !== 'connected') {
    return <DatabaseAccessNotice status={store.syncStatus} />;
  }

  if (!store.isAuthReady) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${t.pageBg}`}>
        <CeeyemBrandBadge isDark={isDark} />
      </div>
    );
  }

  if (!store.authenticatedRole) {
    return (
      <PartnershipLoginView
        mode={portalMode}
        config={store.state.config}
        isDark={isDark}
        onToggleTheme={toggleTheme}
        onLoginFounder={store.loginAsFounder}
        onLoginPartner={store.loginAsPartner}
      />
    );
  }

  return (
    <div className={`min-h-screen flex font-sans transition-colors duration-200 ${t.pageBg}`}>
      {/* Clean Left Sidebar */}
      <aside
        className={`hidden lg:flex w-64 shrink-0 flex-col justify-between py-5 px-4 sticky top-0 h-screen ${t.sidebarBg}`}
      >
        <div>
          <div className="px-2 py-1 flex items-center justify-between gap-2">
            <CeeyemBrandBadge isDark={isDark} />
            <span
              className={`px-2 py-0.5 rounded-md font-mono text-[10px] font-bold ${
                isDark
                  ? 'bg-[#E2B866]/15 text-[#E2B866]'
                  : 'bg-[#00629B]/10 text-[#00629B]'
              }`}
            >
              PARTNER
            </span>
          </div>

          <div
            className={`h-px my-4 bg-gradient-to-r from-transparent to-transparent ${
              isDark ? 'via-[#E2B866]/30' : 'via-[#00629B]/20'
            }`}
          />

          {/* Logged-In Session Badge + Sign Out */}
          <div
            className={`p-3 rounded-xl border mb-4 space-y-2.5 ${
              isDark ? 'bg-[#141519] border-white/[0.08]' : 'bg-white border-[#00629B]/10 shadow-sm'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                  store.role === 'founder'
                    ? isDark
                      ? 'bg-[#E2B866]/15 text-[#E2B866]'
                      : 'bg-[#00629B]/10 text-[#00629B]'
                    : isDark
                    ? 'bg-emerald-500/15 text-emerald-400'
                    : 'bg-emerald-50 text-emerald-700'
                }`}
              >
                {store.role === 'founder' ? (
                  <Shield className="w-4 h-4" />
                ) : (
                  <User className="w-4 h-4" />
                )}
              </div>
              <div className="min-w-0">
                <div className={`text-xs font-bold truncate ${t.heading}`}>
                  {store.role === 'founder' ? 'Founder / CEO' : store.state.config.partnerName}
                </div>
                <div className={`text-[11px] ${t.muted}`}>
                  {store.role === 'founder' ? 'Full Access' : 'Partner Session'}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setActiveTab('dashboard');
                store.logout();
              }}
              className={`w-full py-1.5 px-2.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 ${t.pillInactive}`}
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>

          {/* Navigation */}
          <nav className="space-y-1.5" aria-label="Partnership Navigation">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-sm transition-all ${
                    isActive
                      ? isDark
                        ? 'bg-[#15161A] border border-[#E2B866]/30 text-[#F5F0E6] font-bold'
                        : 'bg-white shadow-sm text-[#0B253A] font-bold'
                      : isDark
                      ? 'text-[#9E9990] hover:text-[#F5F0E6] font-medium hover:bg-white/[0.03]'
                      : 'text-[#5A748A] hover:text-[#0B253A] font-medium hover:bg-white/70'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                        isActive
                          ? isDark
                            ? 'bg-[#E2B866] text-[#09090B]'
                            : 'bg-[#00629B] text-white'
                          : isDark
                          ? 'bg-[#15161A] text-[#E2B866]'
                          : 'bg-white text-[#00629B] shadow-sm'
                      }`}
                    >
                      {tab.icon}
                    </span>
                    <span>{tab.label}</span>
                  </div>
                  {tab.badge !== undefined && tab.badge > 0 && (
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-500 text-slate-950">
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className={`space-y-1.5 pt-4 border-t ${t.borderSubtle}`}>
          <button
            type="button"
            onClick={() =>
              exportPartnershipReportPdf(store.state, metrics, store.role === 'founder')
            }
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold ${t.muted} ${t.hoverRow}`}
          >
            <FileDown className="w-4 h-4" />
            <span>Download PDF Summary</span>
          </button>
          <Link
            href="/erp"
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold ${t.muted} ${t.hoverRow}`}
          >
            <Anchor className="w-4 h-4" />
            <span>Sales & Wholesale ERP</span>
          </Link>
          <Link
            href="/"
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold ${t.muted} ${t.hoverRow}`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Website</span>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 pb-24 lg:pb-10">
        {/* Top Bar */}
        <header className={`sticky top-0 z-30 px-4 sm:px-6 lg:px-8 py-3.5 ${t.headerBg}`}>
          <div className="flex flex-wrap items-center justify-between gap-3 max-w-[1320px] mx-auto">
            <div className="flex items-center gap-3">
              <div className="lg:hidden">
                <CeeyemBrandBadge compact isDark={isDark} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className={`font-heading text-lg font-bold ${t.heading}`}>
                    {activeTabMeta.label}
                  </h1>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${t.tagBadge}`}>
                    Day {metrics.evaluationDay} / {store.state.config.totalDays}
                  </span>
                </div>
                <p className={`text-xs hidden sm:block ${t.muted}`}>
                  {store.role === 'founder'
                    ? `Founder View • Evaluating ${store.state.config.partnerName}`
                    : `Partner View • Logged in as ${store.state.config.partnerName}`}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {/* Logged-in Role Pill + Sign Out on Mobile/Header */}
              <span
                className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border ${
                  store.role === 'founder' ? t.tagBadge : 'bg-emerald-500/15 text-emerald-500 border-emerald-500/25'
                }`}
              >
                {store.role === 'founder' ? <Shield className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
                {store.role === 'founder' ? 'Founder' : 'Partner'}
              </span>

              <button
                type="button"
                onClick={() => {
                  setActiveTab('dashboard');
                  store.logout();
                }}
                className={`lg:hidden px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border ${t.pillInactive}`}
              >
                <LogOut className="w-3.5 h-3.5" /> Sign Out
              </button>

              {store.role === 'founder' && (
                <button
                  type="button"
                  onClick={() => setSettingsOpen(true)}
                  aria-label="Evaluation Settings"
                  title="Settings & Demo Controls"
                  className={`p-2 rounded-xl border ${t.pillInactive}`}
                >
                  <Settings className="w-4 h-4" />
                </button>
              )}

              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle light or dark theme"
                className={`p-2 rounded-xl border ${t.pillInactive}`}
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {store.actionAlert && (
            <div className="mt-2.5 max-w-[1320px] mx-auto px-4 py-2.5 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-500 text-xs font-bold">
              {store.actionAlert}
            </div>
          )}
        </header>

        {/* Active Tab View */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 pt-5 max-w-[1320px] w-full mx-auto">
          {activeTab === 'dashboard' && (
            <PartnershipDashboard
              state={store.state}
              metrics={metrics}
              role={store.role}
              isDark={isDark}
              onNavigate={setActiveTab}
              onQuickApproveReport={(id) => store.reviewDailyReport(id, 'approved')}
              onQuickApproveExpense={(id) => store.reviewExpense(id, 'approved')}
              onOpenNewReport={() => {
                setOpenNewReportSignal(true);
                setActiveTab('daily');
              }}
            />
          )}

          {activeTab === 'daily' && (
            <DailyActivityView
              state={store.state}
              role={store.role}
              isDark={isDark}
              externalOpenNew={openNewReportSignal}
              onExternalHandled={() => setOpenNewReportSignal(false)}
              onSubmitReport={store.submitDailyReport}
              onReviewReport={store.reviewDailyReport}
              onDeleteReport={store.deleteDailyReport}
            />
          )}

          {activeTab === 'tasks' && (
            <TaskManagementView
              state={store.state}
              metrics={metrics}
              role={store.role}
              isDark={isDark}
              onAddTask={store.addTask}
              onUpdateProgress={store.updateTaskProgress}
              onReviewTask={store.reviewTask}
              onDeleteTask={store.deleteTask}
            />
          )}

          {activeTab === 'crm' && (
            <RetailerCrmView
              state={store.state}
              metrics={metrics}
              role={store.role}
              isDark={isDark}
              onAddLead={store.addRetailerLead}
              onUpdateStage={store.updateRetailerStage}
              onLogVisit={store.logRetailerVisit}
              onAddOrder={store.addRetailerOrder}
              onRecordPayment={store.recordOrderPayment}
              onApproveOrder={store.approveOrderRecord}
              onDeleteRetailer={store.deleteRetailer}
              onDeleteOrder={store.deleteRetailerOrder}
            />
          )}

          {activeTab === 'finance' && (
            <FinanceCapitalView
              state={store.state}
              metrics={metrics}
              role={store.role}
              isDark={isDark}
              onAddExpense={store.addExpense}
              onReviewExpense={store.reviewExpense}
              onDeleteExpense={store.deleteExpense}
              onAddCapital={store.addCapitalEntry}
              onReviewCapital={store.reviewCapitalEntry}
              onDeleteCapital={store.deleteCapitalEntry}
            />
          )}

          {activeTab === 'evaluation' && (
            <PerformanceEvaluationView
              state={store.state}
              metrics={metrics}
              role={store.role}
              isDark={isDark}
              onUpdateCategory={store.updateCategoryEvaluation}
              onAddPrivateNote={store.addPrivateNote}
              onDeletePrivateNote={store.deletePrivateNote}
            />
          )}

          {activeTab === 'decision' && (
            <FinalDecisionView
              state={store.state}
              metrics={metrics}
              role={store.role}
              isDark={isDark}
              onUpdateDecision={store.updateFinalDecision}
            />
          )}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Mobile Navigation"
        className={`lg:hidden fixed bottom-0 left-0 right-0 z-40 border-t px-1 py-1.5 flex items-center justify-around ${
          isDark
            ? 'bg-[#09090B]/95 border-white/10 backdrop-blur-md'
            : 'bg-white/95 border-slate-200 backdrop-blur-md'
        }`}
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex flex-col items-center gap-0.5 px-2 py-1 rounded-lg text-[10px] ${
                isActive ? `${t.accentText} font-bold` : t.muted
              }`}
            >
              {tab.icon}
              <span>{tab.shortLabel}</span>
              {tab.badge !== undefined && tab.badge > 0 && (
                <span className="absolute -top-0.5 right-0.5 w-4 h-4 rounded-full bg-amber-500 text-slate-950 text-[9px] font-bold flex items-center justify-center">
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Clean Settings Modal (Founder Only) */}
      <SimpleModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        title="Setup & Data Controls"
        subtitle="Update partner details, login passcodes, or reset data"
        isDark={isDark}
      >
        <form onSubmit={handleSaveSettings} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Partner Name</label>
              <input
                type="text"
                value={partnerName}
                onChange={(e) => setPartnerName(e.target.value)}
                className={`w-full px-3.5 py-2.5 rounded-xl text-sm ${t.input}`}
              />
            </div>
            <div>
              <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Partner Phone</label>
              <input
                type="text"
                value={partnerPhone}
                onChange={(e) => setPartnerPhone(e.target.value)}
                className={`w-full px-3.5 py-2.5 rounded-xl text-sm ${t.input}`}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Partner Login ID</label>
              <input
                type="text"
                value={partnerLoginId}
                onChange={(e) => setPartnerLoginId(e.target.value)}
                className={`w-full px-3.5 py-2.5 rounded-xl text-sm ${t.input}`}
              />
            </div>
            <div>
              <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Partner Passcode</label>
              <input
                type="text"
                value={partnerPasscode}
                onChange={(e) => setPartnerPasscode(e.target.value)}
                className={`w-full px-3.5 py-2.5 rounded-xl text-sm font-mono ${t.input}`}
              />
            </div>
            <div>
              <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Founder PIN</label>
              <input
                type="text"
                value={founderPin}
                onChange={(e) => setFounderPin(e.target.value)}
                className={`w-full px-3.5 py-2.5 rounded-xl text-sm font-mono ${t.input}`}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>60-Day Start Date</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className={`w-full px-3.5 py-2.5 rounded-xl text-sm ${t.input}`}
              />
            </div>
            <div>
              <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Target Market Area</label>
              <input
                type="text"
                value={marketFocus}
                onChange={(e) => setMarketFocus(e.target.value)}
                className={`w-full px-3.5 py-2.5 rounded-xl text-sm ${t.input}`}
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            <div>
              <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Monthly Pay (₹)</label>
              <input
                type="number"
                value={monthlyComp}
                onChange={(e) => setMonthlyComp(e.target.value)}
                className={`w-full px-3 py-2 rounded-xl text-sm ${t.input}`}
              />
            </div>
            <div>
              <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Founder Cap (₹)</label>
              <input
                type="number"
                value={founderCap}
                onChange={(e) => setFounderCap(e.target.value)}
                className={`w-full px-3 py-2 rounded-xl text-sm ${t.input}`}
              />
            </div>
            <div>
              <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Partner Cap (₹)</label>
              <input
                type="number"
                value={partnerCap}
                onChange={(e) => setPartnerCap(e.target.value)}
                className={`w-full px-3 py-2 rounded-xl text-sm ${t.input}`}
              />
            </div>
          </div>

          <div className={`pt-3 border-t flex flex-wrap items-center justify-between gap-2 ${t.borderSubtle}`}>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  store.startFreshDay1();
                  setSettingsOpen(false);
                }}
                className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1 ${t.pillInactive}`}
              >
                <Sparkles className="w-3.5 h-3.5" /> Reset All to 0
              </button>
              <button
                type="button"
                onClick={() => {
                  store.resetToDemoData();
                  setSettingsOpen(false);
                }}
                className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1 ${t.pillInactive}`}
              >
                <RotateCcw className="w-3.5 h-3.5" /> Load Demo Day 25
              </button>
            </div>
            <button type="submit" className={`px-5 py-2.5 rounded-xl text-sm ${t.primaryBtn}`}>
              Save Settings
            </button>
          </div>
        </form>
      </SimpleModal>
    </div>
  );
};
