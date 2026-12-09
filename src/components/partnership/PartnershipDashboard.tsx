'use client';

import React, { useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Store,
  IndianRupee,
  AlertCircle,
  ArrowRight,
  Clock,
  Award,
  Users,
  Repeat,
  Receipt,
  TrendingUp,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { PartnershipMetrics, TimelineDay, formatINR } from '../../lib/partnershipEngine';
import { PartnershipState, PartnershipTab, UserRole } from '../../types/partnership';
import { getErpTheme } from '../erp/erpTheme';

interface Props {
  state: PartnershipState;
  metrics: PartnershipMetrics;
  role: UserRole;
  isDark: boolean;
  onNavigate: (tab: PartnershipTab) => void;
  onQuickApproveReport: (reportId: string) => void;
  onQuickApproveExpense: (expenseId: string) => void;
  onOpenNewReport: () => void;
}

export const PartnershipDashboard: React.FC<Props> = ({
  state,
  metrics,
  role,
  isDark,
  onNavigate,
  onQuickApproveReport,
  onQuickApproveExpense,
  onOpenNewReport,
}) => {
  const t = getErpTheme(isDark);
  const [showFullCalendar, setShowFullCalendar] = useState(false);
  const [selectedDay, setSelectedDay] = useState<TimelineDay | null>(() => {
    return metrics.timeline.find((d) => d.isToday) || metrics.timeline[0] || null;
  });

  const pendingReports = state.dailyReports.filter(
    (r) => r.founderStatus === 'pending_review'
  );
  const clarificationReports = state.dailyReports.filter(
    (r) => r.founderStatus === 'clarification_requested'
  );
  const pendingExpenses = state.expenses.filter(
    (e) => e.approvalStatus === 'pending'
  );
  const todayReport = state.dailyReports.find((r) => r.date === metrics.todayIso);

  const weeks = Array.from({ length: 9 }, (_, idx) => {
    const wk = idx + 1;
    const days = metrics.timeline.filter((d) => d.weekNumber === wk);
    return { weekNumber: wk, days };
  }).filter((w) => w.days.length > 0);

  return (
    <div className="space-y-6">
      {/* 1. Simple Hero Answer Card */}
      <div
        className={`p-6 sm:p-7 rounded-2xl border ${
          isDark
            ? 'bg-gradient-to-br from-[#16181E] to-[#111216] border-[#E2B866]/25'
            : 'bg-gradient-to-br from-[#005587] to-[#0073B5] text-white border-transparent shadow-lg'
        }`}
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
              <span
                className={`px-3 py-1 rounded-full font-bold ${
                  isDark ? 'bg-[#E2B866] text-[#09090B]' : 'bg-[#F5B841] text-[#0B253A]'
                }`}
              >
                Day {metrics.evaluationDay} of {state.config.totalDays}
              </span>
              <span className={isDark ? 'text-[#9E9990]' : 'text-white/85'}>
                • {metrics.daysRemaining} days remaining
              </span>
              <span className={isDark ? 'text-[#9E9990]' : 'text-white/85'}>
                • Ownership: Not yet given
              </span>
            </div>

            <h2
              className={`font-heading text-xl sm:text-2xl font-bold leading-snug ${
                isDark ? 'text-[#F5F0E6]' : 'text-white'
              }`}
            >
              {role === 'founder'
                ? `Is ${state.config.partnerName} ready to be your long-term partner?`
                : `Welcome, ${state.config.partnerName}`}
            </h2>

            <p className={`text-sm leading-relaxed ${isDark ? 'text-[#B5B0A6]' : 'text-white/90'}`}>
              {role === 'founder' ? (
                <>
                  Track daily work, shop visits, real paid sales, and money discipline over 60 days.
                  Scores guide you — <strong>the final decision is always yours.</strong>
                </>
              ) : (
                <>
                  Submit your daily check-in before end of day, complete assigned tasks, and record
                  Malappuram shop visits and collections.
                </>
              )}
            </p>
          </div>

          {/* Right Score Summary + Primary Action */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 shrink-0">
            <div
              className={`px-5 py-4 rounded-2xl border text-center min-w-[165px] ${
                isDark
                  ? 'bg-[#09090B]/80 border-white/10'
                  : 'bg-white/15 border-white/25 backdrop-blur-sm'
              }`}
            >
              <div className={`text-xs font-medium ${isDark ? 'text-[#9E9990]' : 'text-white/80'}`}>
                {role === 'founder' ? 'Overall Score' : 'My Performance'}
              </div>
              <div
                className={`font-heading text-3xl font-black mt-0.5 ${
                  isDark ? 'text-[#E2B866]' : 'text-[#F5B841]'
                }`}
              >
                {metrics.overallScore}
                <span className="text-base font-normal opacity-75"> / 100</span>
              </div>
              {role === 'founder' ? (
                <div className="text-xs font-semibold mt-0.5">{metrics.readinessBand}</div>
              ) : (
                <div className="text-xs font-semibold mt-0.5">
                  {metrics.approvedTasks + metrics.presentDays > 0
                    ? `${metrics.presentDays} approved day${metrics.presentDays === 1 ? '' : 's'}`
                    : 'Day 1 Started'}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() =>
                role === 'partner' ? onOpenNewReport() : onNavigate('decision')
              }
              className={`px-5 py-4 rounded-2xl text-sm font-bold flex items-center justify-center gap-2 transition-transform active:scale-95 ${
                isDark
                  ? 'bg-[#E2B866] text-[#09090B] hover:bg-[#f0ca7d]'
                  : 'bg-white text-[#005587] hover:bg-slate-50 shadow-md'
              }`}
            >
              <span>
                {role === 'partner'
                  ? todayReport
                    ? "Edit Today's Check-In"
                    : "Submit Today's Check-In"
                  : 'Score & Final Decision'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 2. "What Needs Your Attention Right Now" Inbox */}
      {(pendingReports.length > 0 ||
        pendingExpenses.length > 0 ||
        clarificationReports.length > 0 ||
        metrics.overdueTasks > 0 ||
        !todayReport) && (
        <div className={`p-5 sm:p-6 space-y-3.5 ${t.card}`}>
          <div className="flex items-center justify-between">
            <h3 className={`font-heading text-base font-bold flex items-center gap-2 ${t.heading}`}>
              <AlertCircle className={`w-5 h-5 ${t.accentText}`} />
              Needs Your Attention
            </h3>
            <span className={`text-xs ${t.muted}`}>Quick actions you can do right here</span>
          </div>

          <div className="space-y-2.5">
            {!todayReport && (
              <div
                className={`p-3.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  isDark ? 'bg-amber-500/10 border-amber-500/25' : 'bg-amber-50 border-amber-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-amber-500 shrink-0" />
                  <div>
                    <div className={`text-sm font-bold ${t.heading}`}>
                      Today’s daily check-in has not been submitted yet
                    </div>
                    <div className={`text-xs ${t.muted}`}>
                      Required before the end of every working day ({metrics.todayIso}).
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onOpenNewReport}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-amber-500 text-slate-950 hover:bg-amber-400 shrink-0"
                >
                  Submit Check-In
                </button>
              </div>
            )}

            {role === 'founder' &&
              pendingReports.slice(0, 2).map((rep) => (
                <div
                  key={rep.id}
                  className={`p-3.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                    isDark ? 'bg-[#0B0B0D] border-white/10' : 'bg-[#F3F8FC] border-[#00629B]/15'
                  }`}
                >
                  <div>
                    <div className={`text-sm font-bold ${t.heading}`}>
                      Day {rep.dayNumber} Daily Report waiting for your approval ({rep.date})
                    </div>
                    <div className={`text-xs mt-0.5 ${t.muted}`}>
                      {rep.workingHours} hrs worked • {rep.retailerVisitsCount} shops visited •{' '}
                      {formatINR(rep.paymentCollectionsAmount)} collected — “{rep.completedTasksSummary}”
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onNavigate('daily')}
                      className={`px-3 py-2 rounded-xl text-xs font-semibold ${t.pillInactive}`}
                    >
                      View Details
                    </button>
                    <button
                      type="button"
                      onClick={() => onQuickApproveReport(rep.id)}
                      className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white"
                    >
                      Approve
                    </button>
                  </div>
                </div>
              ))}

            {role === 'founder' &&
              pendingExpenses.slice(0, 2).map((exp) => (
                <div
                  key={exp.id}
                  className={`p-3.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                    isDark ? 'bg-[#0B0B0D] border-white/10' : 'bg-[#F3F8FC] border-[#00629B]/15'
                  }`}
                >
                  <div>
                    <div className={`text-sm font-bold ${t.heading}`}>
                      Expense claim: {exp.description} ({formatINR(exp.amount)})
                    </div>
                    <div className={`text-xs mt-0.5 ${t.muted}`}>
                      {exp.category} • {exp.date} • Proof: {exp.evidenceRef || 'No receipt added'}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onNavigate('finance')}
                      className={`px-3 py-2 rounded-xl text-xs font-semibold ${t.pillInactive}`}
                    >
                      Review
                    </button>
                    <button
                      type="button"
                      onClick={() => onQuickApproveExpense(exp.id)}
                      className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white"
                    >
                      Approve
                    </button>
                  </div>
                </div>
              ))}

            {metrics.overdueTasks > 0 && (
              <div
                className={`p-3.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  isDark ? 'bg-rose-500/10 border-rose-500/25' : 'bg-rose-50 border-rose-200'
                }`}
              >
                <div>
                  <div className={`text-sm font-bold ${t.heading}`}>
                    {metrics.overdueTasks} task{metrics.overdueTasks > 1 ? 's are' : ' is'} past due date
                  </div>
                  <div className={`text-xs ${t.muted}`}>
                    {metrics.missedDeadlinesCount} missed deadline{metrics.missedDeadlinesCount !== 1 ? 's' : ''} recorded so far.
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('tasks')}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-rose-600 hover:bg-rose-500 text-white shrink-0"
                >
                  Check Tasks
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 3. Four Big Clear Headline Numbers */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <button
          type="button"
          onClick={() => onNavigate('daily')}
          className={`p-5 text-left transition-all ${t.card} ${t.cardHover}`}
        >
          <div className="flex items-center justify-between">
            <span className={`text-xs font-semibold ${t.muted}`}>Attendance</span>
            <Calendar className={`w-5 h-5 ${t.accentText}`} />
          </div>
          <div className={`font-heading text-3xl font-bold mt-2 ${t.heading}`}>
            {metrics.attendancePct}%
          </div>
          <div className={`text-xs mt-1 ${t.muted}`}>
            {metrics.presentDays} of {metrics.expectedWorkingDays} workdays approved
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('crm')}
          className={`p-5 text-left transition-all ${t.card} ${t.cardHover}`}
        >
          <div className="flex items-center justify-between">
            <span className={`text-xs font-semibold ${t.muted}`}>Money Collected (Paid Sales)</span>
            <IndianRupee className="w-5 h-5 text-emerald-500" />
          </div>
          <div className={`font-heading text-3xl font-bold mt-2 ${t.incomeText}`}>
            {formatINR(metrics.paymentsCollected)}
          </div>
          <div className={`text-xs mt-1 ${t.muted}`}>
            {metrics.unpaidReceivables > 0
              ? `${formatINR(metrics.unpaidReceivables)} still unpaid (not counted as sales)`
              : `From ${metrics.paidOrdersCount} paid orders`}
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('tasks')}
          className={`p-5 text-left transition-all ${t.card} ${t.cardHover}`}
        >
          <div className="flex items-center justify-between">
            <span className={`text-xs font-semibold ${t.muted}`}>Tasks Completed</span>
            <ClipboardCheck className={`w-5 h-5 ${t.accentText}`} />
          </div>
          <div className={`font-heading text-3xl font-bold mt-2 ${t.heading}`}>
            {metrics.taskCompletionRate}%
          </div>
          <div className={`text-xs mt-1 ${t.muted}`}>
            {metrics.completedTasks} of {metrics.totalTasks} done • {metrics.overdueTasks} overdue
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('crm')}
          className={`p-5 text-left transition-all ${t.card} ${t.cardHover}`}
        >
          <div className="flex items-center justify-between">
            <span className={`text-xs font-semibold ${t.muted}`}>Paying Shops & Repeats</span>
            <Store className={`w-5 h-5 ${t.accentText}`} />
          </div>
          <div className={`font-heading text-3xl font-bold mt-2 ${t.heading}`}>
            {metrics.firstTimePayingRetailers} paying
          </div>
          <div className={`text-xs mt-1 ${t.muted}`}>
            {metrics.repeatCustomers} repeat buyers • {metrics.totalRetailerVisits} total shop visits
          </div>
        </button>
      </div>

      {/* 4. Secondary Numbers Strip (Clean, Scannable) */}
      <div className={`p-5 ${t.card}`}>
        <h3 className={`text-xs font-bold uppercase tracking-wider mb-3 ${t.muted}`}>
          More Key Numbers at a Glance
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          <div>
            <div className={`text-xs flex items-center gap-1 ${t.muted}`}>
              <Store className="w-3.5 h-3.5" /> Shop Visits
            </div>
            <div className={`text-lg font-bold mt-0.5 ${t.heading}`}>{metrics.totalRetailerVisits}</div>
          </div>
          <div>
            <div className={`text-xs flex items-center gap-1 ${t.muted}`}>
              <Users className="w-3.5 h-3.5" /> Qualified Leads
            </div>
            <div className={`text-lg font-bold mt-0.5 ${t.heading}`}>
              {metrics.qualifiedLeads} <span className={`text-xs font-normal ${t.muted}`}>/ {metrics.leadsGenerated}</span>
            </div>
          </div>
          <div>
            <div className={`text-xs flex items-center gap-1 ${t.muted}`}>
              <CheckCircle2 className="w-3.5 h-3.5" /> Paid Sales Value
            </div>
            <div className={`text-lg font-bold mt-0.5 ${t.incomeText}`}>{formatINR(metrics.totalSales)}</div>
          </div>
          <div>
            <div className={`text-xs flex items-center gap-1 ${t.muted}`}>
              <Repeat className="w-3.5 h-3.5" /> Repeat Buyers
            </div>
            <div className={`text-lg font-bold mt-0.5 ${t.heading}`}>{metrics.repeatCustomers}</div>
          </div>
          <div>
            <div className={`text-xs flex items-center gap-1 ${t.muted}`}>
              <Receipt className="w-3.5 h-3.5" /> Approved Expenses
            </div>
            <div className={`text-lg font-bold mt-0.5 ${t.heading}`}>{formatINR(metrics.approvedExpenses)}</div>
          </div>
          <div>
            <div className={`text-xs flex items-center gap-1 ${t.muted}`}>
              <TrendingUp className="w-3.5 h-3.5" /> This Week Score
            </div>
            <div className={`text-lg font-bold mt-0.5 ${t.accentText}`}>{metrics.currentWeeklyScore} / 100</div>
          </div>
        </div>
      </div>

      {/* 5. Simple 60-Day Progress Bar + Expandable Week-by-Week Calendar */}
      <div className={`p-5 sm:p-6 space-y-4 ${t.card}`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className={`font-heading text-base font-bold ${t.heading}`}>
              60-Day Journey Progress ({metrics.progressPct}%)
            </h3>
            <p className={`text-xs mt-0.5 ${t.muted}`}>
              Started {state.config.startDate} • Currently on Day {metrics.evaluationDay}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowFullCalendar((v) => !v)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 self-start sm:self-auto ${t.pillInactive}`}
          >
            <span>{showFullCalendar ? 'Hide 60-Day Calendar' : 'Open 60-Day Calendar'}</span>
            {showFullCalendar ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>

        {/* Clean Progress Bar + 4 Checkpoints */}
        <div>
          <div className={`w-full h-3 rounded-full overflow-hidden ${isDark ? 'bg-white/10' : 'bg-slate-100'}`}>
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                isDark ? 'bg-[#E2B866]' : 'bg-[#00629B]'
              }`}
              style={{ width: `${metrics.progressPct}%` }}
            />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-3">
            {[
              { day: 15, title: 'Day 15 Check-In', desc: 'Routine & shop visits' },
              { day: 30, title: 'Day 30 Halfway', desc: 'First paying shops' },
              { day: 45, title: 'Day 45 Audit', desc: 'Repeat orders & cash' },
              { day: 60, title: 'Day 60 Decision', desc: 'Partner or part ways' },
            ].map((cp) => {
              const done = metrics.evaluationDay >= cp.day;
              return (
                <div
                  key={cp.day}
                  className={`px-3 py-2.5 rounded-xl border text-xs ${
                    done
                      ? isDark
                        ? 'bg-[#E2B866]/10 border-[#E2B866]/30 text-[#F5F0E6]'
                        : 'bg-[#00629B]/5 border-[#00629B]/25 text-[#0B253A]'
                      : isDark
                      ? 'bg-white/[0.02] border-white/[0.06] text-[#9E9990]'
                      : 'bg-slate-50 border-slate-200 text-slate-500'
                  }`}
                >
                  <div className="font-bold flex items-center justify-between">
                    <span>{cp.title}</span>
                    {done && <CheckCircle2 className={`w-3.5 h-3.5 ${t.accentText}`} />}
                  </div>
                  <div className="text-[11px] opacity-80 mt-0.5">{cp.desc}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Week-by-Week Calendar (Shown when expanded) */}
        {showFullCalendar && (
          <div className={`pt-4 border-t space-y-3 ${t.borderSubtle}`}>
            <div className="flex flex-wrap items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-emerald-500 inline-block" />
                <span className={t.muted}>Approved</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-sky-500 inline-block" />
                <span className={t.muted}>Submitted</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-amber-500 inline-block" />
                <span className={t.muted}>Needs Action / Today</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-rose-500 inline-block" />
                <span className={t.muted}>Missed</span>
              </span>
            </div>

            <div className="space-y-2">
              {weeks.map((wk) => (
                <div key={wk.weekNumber} className="flex flex-col sm:flex-row sm:items-center gap-2">
                  <span className={`text-xs font-bold w-20 shrink-0 ${t.muted}`}>
                    Week {wk.weekNumber}
                  </span>
                  <div className="grid grid-cols-7 gap-1.5 flex-1">
                    {wk.days.map((day) => {
                      const isSelected = selectedDay?.dayNumber === day.dayNumber;
                      let bg = isDark
                        ? 'bg-white/[0.04] text-[#9E9990] border-white/[0.06]'
                        : 'bg-slate-100 text-slate-600 border-slate-200';
                      if (day.status === 'approved') {
                        bg = isDark
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/35'
                          : 'bg-emerald-100 text-emerald-800 border-emerald-300';
                      } else if (day.status === 'submitted') {
                        bg = isDark
                          ? 'bg-sky-500/20 text-sky-300 border-sky-500/35'
                          : 'bg-sky-100 text-sky-800 border-sky-300';
                      } else if (day.status === 'clarification' || day.status === 'today_due') {
                        bg = isDark
                          ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                          : 'bg-amber-100 text-amber-800 border-amber-300';
                      } else if (day.status === 'missed') {
                        bg = isDark
                          ? 'bg-rose-500/20 text-rose-300 border-rose-500/35'
                          : 'bg-rose-100 text-rose-800 border-rose-300';
                      }
                      return (
                        <button
                          key={day.dayNumber}
                          type="button"
                          onClick={() => setSelectedDay(day)}
                          className={`py-2 rounded-xl border text-xs font-semibold transition-all ${bg} ${
                            day.isToday ? 'ring-2 ring-[#F5B841]' : ''
                          } ${isSelected ? 'scale-105 shadow' : ''}`}
                        >
                          Day {day.dayNumber}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {selectedDay && (
              <div
                className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  isDark ? 'bg-[#0B0B0D] border-white/10' : 'bg-[#F3F8FC] border-[#00629B]/15'
                }`}
              >
                <div>
                  <div className={`text-sm font-bold ${t.heading}`}>
                    Day {selectedDay.dayNumber} ({selectedDay.dateStr})
                  </div>
                  <p className={`text-xs mt-1 ${t.muted}`}>
                    {selectedDay.report
                      ? `${selectedDay.report.workingHours} hrs • ${selectedDay.report.retailerVisitsCount} shop visits • ${formatINR(selectedDay.report.paymentCollectionsAmount)} collected — ${selectedDay.report.completedTasksSummary}`
                      : selectedDay.isFuture
                      ? 'Upcoming day in the 60-day schedule.'
                      : 'No report logged on this date.'}
                  </p>
                </div>
                {!selectedDay.isFuture && (
                  <button
                    type="button"
                    onClick={() => onNavigate('daily')}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold shrink-0 ${t.primaryBtn}`}
                  >
                    Open Daily Check-In
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* 6. Simple 5-Area Performance Snapshot */}
      <div className={`p-5 sm:p-6 ${t.card}`}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className={`font-heading text-base font-bold flex items-center gap-2 ${t.heading}`}>
              <Award className={`w-4 h-4 ${t.accentText}`} />
              How the Score Is Calculated (5 Areas)
            </h3>
            <p className={`text-xs mt-0.5 ${t.muted}`}>
              Each area adds up to 100% of the final score
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('evaluation')}
            className={`text-xs font-bold flex items-center gap-1 ${t.accentLink}`}
          >
            <span>Open Scorecard</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          {metrics.categories.map((cat) => (
            <div
              key={cat.key}
              className={`p-3.5 rounded-xl border ${
                isDark ? 'bg-[#0B0B0D] border-white/[0.07]' : 'bg-[#F3F8FC]/70 border-[#00629B]/10'
              }`}
            >
              <div className={`text-xs font-bold ${t.heading}`}>{cat.title}</div>
              <div className={`text-[11px] ${t.muted}`}>Counts for {cat.weight}%</div>
              <div className={`font-heading text-2xl font-bold mt-2 ${t.accentText}`}>
                {cat.effectiveScore}
                <span className={`text-xs font-normal ${t.muted}`}> / 100</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
