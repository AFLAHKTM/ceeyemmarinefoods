import {
  CategoryEvaluation,
  DailyReport,
  EvaluationCategoryKey,
  LeadStage,
  PartnerTask,
  PartnershipState,
  RetailerLead,
} from '../types/partnership';

export const LEAD_STAGES_ORDER: LeadStage[] = [
  'New',
  'Contacted',
  'Interested',
  'Sample Given',
  'First Paid Order',
  'Active Retailer',
  'Repeat Customer',
];

export const QUALIFIED_STAGES: LeadStage[] = [
  'Interested',
  'Sample Given',
  'First Paid Order',
  'Active Retailer',
  'Repeat Customer',
];

export const SAMPLE_STAGES: LeadStage[] = [
  'Sample Given',
  'First Paid Order',
  'Active Retailer',
  'Repeat Customer',
];

export const PAYING_STAGES: LeadStage[] = [
  'First Paid Order',
  'Active Retailer',
  'Repeat Customer',
];

export const TASK_CATEGORIES = [
  'Sales',
  'Retailer acquisition',
  'Customer follow-up',
  'Procurement',
  'Inventory',
  'Packaging coordination',
  'Delivery',
  'Finance',
  'Administration',
] as const;

export const EXPENSE_CATEGORIES = [
  'Fuel & Travel',
  'Sample Distribution',
  'Packaging & Supplies',
  'Procurement / Freight',
  'Market Promotion',
  'Administration',
] as const;

export interface TimelineDay {
  dayNumber: number;
  dateStr: string;
  weekNumber: number;
  isPast: boolean;
  isToday: boolean;
  isFuture: boolean;
  report?: DailyReport;
  status: 'approved' | 'submitted' | 'clarification' | 'missed' | 'upcoming' | 'today_due';
}

export interface CategoryScoreBreakdown {
  key: EvaluationCategoryKey;
  title: string;
  weight: number;
  systemScore: number; // 0-100 derived from live metrics
  founderScore: number | null; // 0-100 manually scored by Founder
  effectiveScore: number; // Uses founderScore if assigned, else systemScore
  weightedContribution: number; // (effectiveScore * weight) / 100
  indicatorMetrics: {
    key: string;
    label: string;
    systemSignal: string;
    founderScore: number | null;
    note: string;
  }[];
  writtenEvidence: string;
}

export interface WeeklyPerformancePoint {
  weekNumber: number;
  label: string;
  dayRange: string;
  reportsCount: number;
  attendanceRate: number;
  paidSales: number;
  collectedAmount: number;
  visitsCount: number;
  score: number;
}

export interface PartnershipMetrics {
  todayIso: string;
  evaluationDay: number; // 1..60
  daysRemaining: number; // 0..59
  progressPct: number;
  attendancePct: number;
  presentDays: number;
  expectedWorkingDays: number;
  eodSubmissionRate: number;
  avgWorkingHours: number;

  // Tasks
  totalTasks: number;
  completedTasks: number;
  approvedTasks: number;
  overdueTasks: number;
  missedDeadlinesCount: number;
  repeatedIncompleteCount: number;
  taskCompletionRate: number;

  // CRM & Revenue Funnel (Strictly separating unpaid vs paid)
  totalRetailerVisits: number;
  leadsGenerated: number;
  qualifiedLeads: number;
  samplesDistributed: number;
  confirmedOrdersCount: number;
  confirmedOrdersValue: number;
  paidOrdersCount: number;
  totalSales: number; // Paid orders / completed sales ONLY
  paymentsCollected: number; // Actual cash/UPI collected
  unpaidReceivables: number; // Confirmed orders not yet paid
  firstTimePayingRetailers: number;
  repeatCustomers: number;

  // Finance & Capital
  approvedExpenses: number;
  pendingExpenses: number;
  rejectedExpenses: number;
  founderCapitalVerified: number;
  partnerCapitalVerified: number;
  partnerCapitalPending: number;
  compensationPaid: number;

  // Performance Engine
  categories: CategoryScoreBreakdown[];
  weeklyScores: WeeklyPerformancePoint[];
  currentWeeklyScore: number;
  overallScore: number;
  readinessBand:
    | 'Ready to Start'
    | 'Strong Fit'
    | 'Promising — Monitor Gaps'
    | 'Needs Corrective Action'
    | 'High Risk';
  timeline: TimelineDay[];
}

export function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDaysIso(startIso: string, offsetDays: number): string {
  const [y, m, d] = startIso.split('-').map(Number);
  const dt = new Date(y, (m || 1) - 1, (d || 1) + offsetDays);
  const ry = dt.getFullYear();
  const rm = String(dt.getMonth() + 1).padStart(2, '0');
  const rd = String(dt.getDate()).padStart(2, '0');
  return `${ry}-${rm}-${rd}`;
}

export function diffDaysIso(fromIso: string, toIso: string): number {
  const [y1, m1, d1] = fromIso.split('-').map(Number);
  const [y2, m2, d2] = toIso.split('-').map(Number);
  const a = Date.UTC(y1, (m1 || 1) - 1, d1 || 1);
  const b = Date.UTC(y2, (m2 || 1) - 1, d2 || 1);
  return Math.floor((b - a) / (24 * 60 * 60 * 1000));
}

export function calculateHoursBetween(start: string, end: string): number {
  if (!start || !end) return 0;
  const [sh, sm] = start.split(':').map(Number);
  const [eh, em] = end.split(':').map(Number);
  if (Number.isNaN(sh) || Number.isNaN(sm) || Number.isNaN(eh) || Number.isNaN(em)) return 0;
  const diffMin = eh * 60 + em - (sh * 60 + sm);
  if (diffMin <= 0) return 0;
  return Math.round((diffMin / 60) * 10) / 10;
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

function clampScore(val: number): number {
  if (!Number.isFinite(val)) return 0;
  return Math.max(0, Math.min(100, Math.round(val)));
}

export function isTaskOverdue(task: PartnerTask, todayIso: string): boolean {
  if (task.status === 'Overdue') return true;
  if (task.status === 'Completed' && task.founderApproval === 'approved') return false;
  if (task.status === 'Rejected') return false;
  return task.dueDate < todayIso && task.status !== 'Completed';
}

export function computePartnershipMetrics(
  state: PartnershipState,
  todayOverride?: string
): PartnershipMetrics {
  const todayIso = todayOverride || getTodayIso();
  const totalDays = state.config.totalDays || 60;
  const rawElapsed = diffDaysIso(state.config.startDate, todayIso) + 1;
  const evaluationDay = Math.max(1, Math.min(totalDays, rawElapsed));
  const daysRemaining = Math.max(0, totalDays - evaluationDay);
  const progressPct = Math.round((evaluationDay / totalDays) * 100);

  // Map daily reports by date
  const reportByDate = new Map<string, DailyReport>();
  state.dailyReports.forEach((r) => {
    reportByDate.set(r.date, r);
  });

  // Build 60-day timeline
  const timeline: TimelineDay[] = [];
  let expectedWorkingDays = 0;
  let presentUnits = 0;
  let eodCount = 0;
  let totalHours = 0;
  let hoursLoggedDays = 0;

  for (let i = 0; i < totalDays; i++) {
    const dayNumber = i + 1;
    const dateStr = addDaysIso(state.config.startDate, i);
    const weekNumber = Math.min(9, Math.ceil(dayNumber / 7));
    const report = reportByDate.get(dateStr);
    const isToday = dateStr === todayIso;
    const isPast = dateStr < todayIso;
    const isFuture = dateStr > todayIso;

    // Exclude Sundays from expected working days unless partner worked on Sunday
    const [yy, mm, dd] = dateStr.split('-').map(Number);
    const dayOfWeek = new Date(yy, (mm || 1) - 1, dd || 1).getDay();
    const isSunday = dayOfWeek === 0;

    if ((isPast || isToday) && (!isSunday || report)) {
      if (report?.attendanceStatus !== 'leave') {
        expectedWorkingDays += 1;
      }
    }

    if (report) {
      if (report.founderStatus === 'approved') {
        if (report.attendanceStatus === 'present') presentUnits += 1;
        else if (report.attendanceStatus === 'half_day') presentUnits += 0.5;
      }
      if (report.founderStatus !== 'rejected') {
        if (report.submittedBeforeEod) eodCount += 1;
        if (report.workingHours > 0) {
          totalHours += report.workingHours;
          hoursLoggedDays += 1;
        }
      }
    }

    let status: TimelineDay['status'] = 'upcoming';
    if (report) {
      if (report.founderStatus === 'approved') status = 'approved';
      else if (report.founderStatus === 'rejected') status = 'missed';
      else if (report.founderStatus === 'clarification_requested') status = 'clarification';
      else status = 'submitted';
    } else if (isToday) {
      status = 'today_due';
    } else if (isPast) {
      status = isSunday ? 'approved' : 'missed';
    }

    timeline.push({
      dayNumber,
      dateStr,
      weekNumber,
      isPast,
      isToday,
      isFuture,
      report,
      status,
    });
  }

  const attendancePct =
    expectedWorkingDays > 0
      ? clampScore((presentUnits / expectedWorkingDays) * 100)
      : 100;
  const submittedReportsCount = state.dailyReports.length;
  const eodSubmissionRate =
    submittedReportsCount > 0
      ? clampScore((eodCount / submittedReportsCount) * 100)
      : 0;
  const avgWorkingHours =
    hoursLoggedDays > 0 ? Math.round((totalHours / hoursLoggedDays) * 10) / 10 : 0;

  // Task metrics
  const totalTasks = state.tasks.length;
  const completedTasks = state.tasks.filter(
    (t) => t.status === 'Completed' && t.founderApproval !== 'rejected'
  ).length;
  const approvedTasks = state.tasks.filter(
    (t) => t.founderApproval === 'approved'
  ).length;
  const overdueTasks = state.tasks.filter((t) => isTaskOverdue(t, todayIso)).length;
  const missedDeadlinesCount = state.tasks.reduce(
    (sum, t) => sum + (t.missedDeadlineCount || (isTaskOverdue(t, todayIso) ? 1 : 0)),
    0
  );
  const repeatedIncompleteCount = state.tasks.filter(
    (t) => t.reopenedCount > 0 || t.missedDeadlineCount > 1 || t.status === 'Rejected'
  ).length;
  const taskCompletionRate =
    totalTasks > 0 ? clampScore((completedTasks / totalTasks) * 100) : 0;

  // CRM & Sales metrics — strictly separate unpaid vs paid
  const leadsGenerated = state.retailers.length;
  const qualifiedLeads = state.retailers.filter((r) =>
    QUALIFIED_STAGES.includes(r.stage)
  ).length;
  const samplesDistributed = state.retailers.filter(
    (r) => r.sampleProvided || SAMPLE_STAGES.includes(r.stage)
  ).length;

  const visitLogsCount = state.retailers.reduce((sum, r) => sum + r.visits.length, 0);
  const reportVisitsCount = state.dailyReports.reduce(
    (sum, d) => sum + (d.retailerVisitsCount || 0),
    0
  );
  const totalRetailerVisits = Math.max(visitLogsCount, reportVisitsCount);

  let confirmedOrdersCount = 0;
  let confirmedOrdersValue = 0;
  let paidOrdersCount = 0;
  let totalSales = 0; // Completed paid sales ONLY
  let paymentsCollected = 0;
  let firstTimePayingRetailers = 0;
  let repeatCustomers = 0;

  state.retailers.forEach((r: RetailerLead) => {
    const orders = r.orders || [];
    confirmedOrdersCount += orders.length;
    let retailerHasPaidOrder = false;

    orders.forEach((o) => {
      confirmedOrdersValue += o.amount;
      paymentsCollected += o.paidAmount;
      if (o.paymentStatus === 'Paid') {
        paidOrdersCount += 1;
        totalSales += o.amount;
        retailerHasPaidOrder = true;
      } else if (o.paymentStatus === 'Partial' && o.paidAmount > 0) {
        // Only count actually collected paid amount, never unpaid remainder
        totalSales += o.paidAmount;
        retailerHasPaidOrder = true;
      }
    });

    if (
      retailerHasPaidOrder ||
      PAYING_STAGES.includes(r.stage)
    ) {
      firstTimePayingRetailers += 1;
    }

    if (r.stage === 'Repeat Customer' || r.repeatOrdersCount > 0) {
      repeatCustomers += 1;
    }
  });

  const unpaidReceivables = Math.max(0, confirmedOrdersValue - paymentsCollected);

  // Expenses & Capital
  const approvedExpenses = state.expenses
    .filter((e) => e.approvalStatus === 'approved')
    .reduce((sum, e) => sum + e.amount, 0);
  const pendingExpenses = state.expenses
    .filter((e) => e.approvalStatus === 'pending')
    .reduce((sum, e) => sum + e.amount, 0);
  const rejectedExpenses = state.expenses
    .filter((e) => e.approvalStatus === 'rejected')
    .reduce((sum, e) => sum + e.amount, 0);

  const founderCapitalVerified = state.capitalEntries
    .filter(
      (c) =>
        c.party === 'Founder' &&
        c.verificationStatus === 'verified' &&
        c.type !== 'Partner Evaluation Compensation'
    )
    .reduce((sum, c) => sum + c.amount, 0);
  const partnerCapitalVerified = state.capitalEntries
    .filter(
      (c) =>
        c.party === 'Proposed Partner' &&
        c.verificationStatus === 'verified' &&
        c.type !== 'Partner Evaluation Compensation'
    )
    .reduce((sum, c) => sum + c.amount, 0);
  const partnerCapitalPending = state.capitalEntries
    .filter(
      (c) =>
        c.party === 'Proposed Partner' &&
        c.verificationStatus === 'pending' &&
        c.type !== 'Partner Evaluation Compensation'
    )
    .reduce((sum, c) => sum + c.amount, 0);
  const compensationPaid = state.capitalEntries
    .filter(
      (c) =>
        c.type === 'Partner Evaluation Compensation' &&
        c.verificationStatus === 'verified'
    )
    .reduce((sum, c) => sum + c.amount, 0);

  // Automatic Weighted Performance Engine (rejections explicitly reduce marks)
  const rejectedReports = state.dailyReports.filter(
    (r) => r.founderStatus === 'rejected'
  ).length;
  const rejectedTasksCount = state.tasks.filter(
    (t) => t.status === 'Rejected' || t.founderApproval === 'rejected'
  ).length;
  const rejectedExpensesCount = state.expenses.filter(
    (e) => e.approvalStatus === 'rejected'
  ).length;
  const disputedCapitalCount = state.capitalEntries.filter(
    (c) => c.verificationStatus === 'disputed'
  ).length;

  const scheduleCompliance = avgWorkingHours > 0 ? clampScore((avgWorkingHours / 8.5) * 100) : 0;
  const commitmentSystemScore =
    submittedReportsCount > 0
      ? clampScore(
          attendancePct * 0.4 +
            eodSubmissionRate * 0.35 +
            scheduleCompliance * 0.25 -
            rejectedReports * 15
        )
      : 0;

  const deadlineDiscipline =
    totalTasks > 0
      ? clampScore(100 - (missedDeadlinesCount / totalTasks) * 55 - repeatedIncompleteCount * 8)
      : 0;
  const approvalRate =
    completedTasks > 0 ? clampScore((approvedTasks / completedTasks) * 100) : 0;
  const executionSystemScore =
    totalTasks > 0
      ? clampScore(
          taskCompletionRate * 0.45 +
            deadlineDiscipline * 0.35 +
            approvalRate * 0.2 -
            rejectedTasksCount * 15
        )
      : 0;

  const leadQualRate =
    leadsGenerated > 0 ? clampScore((qualifiedLeads / leadsGenerated) * 100) : 0;
  const payingConvRate =
    qualifiedLeads > 0
      ? clampScore((firstTimePayingRetailers / qualifiedLeads) * 100)
      : 0;
  const repeatRatio =
    firstTimePayingRetailers > 0
      ? clampScore((repeatCustomers / firstTimePayingRetailers) * 100)
      : 0;
  const salesTargetProgress = clampScore((totalSales / 150000) * 100);
  const salesSystemScore =
    leadsGenerated > 0
      ? clampScore(
          leadQualRate * 0.25 +
            payingConvRate * 0.3 +
            repeatRatio * 0.2 +
            salesTargetProgress * 0.25
        )
      : 0;

  const collectionEfficiency =
    confirmedOrdersValue > 0
      ? clampScore((paymentsCollected / confirmedOrdersValue) * 100)
      : 0;
  const expenseEvidenceRate =
    state.expenses.length > 0
      ? clampScore(
          (state.expenses.filter((e) => e.evidenceRef.trim().length > 0 && e.approvalStatus !== 'rejected').length /
            state.expenses.length) *
            100
        )
      : 0;
  const financialSystemScore =
    confirmedOrdersValue > 0 || state.expenses.length > 0 || disputedCapitalCount > 0
      ? clampScore(
          (confirmedOrdersValue > 0 ? collectionEfficiency : expenseEvidenceRate) * 0.55 +
            (state.expenses.length > 0 ? expenseEvidenceRate : collectionEfficiency) * 0.45 -
            (rejectedExpensesCount + disputedCapitalCount) * 15
        )
      : 0;

  const clarificationReports = state.dailyReports.filter(
    (r) => r.founderStatus === 'clarification_requested'
  ).length;
  const approvedReports = state.dailyReports.filter(
    (r) => r.founderStatus === 'approved'
  ).length;
  const transparencyScore =
    submittedReportsCount > 0
      ? clampScore(
          ((approvedReports +
            (submittedReportsCount - clarificationReports - rejectedReports) * 0.5) /
            (submittedReportsCount * 1.15)) *
            100
        )
      : 0;
  const teamworkSystemScore =
    submittedReportsCount > 0 || rejectedTasksCount > 0
      ? clampScore(
          transparencyScore * 0.65 +
            (100 - repeatedIncompleteCount * 10) * 0.35 -
            rejectedReports * 15 -
            rejectedTasksCount * 10
        )
      : 0;

  const systemScoresByKey: Record<EvaluationCategoryKey, number> = {
    commitment: commitmentSystemScore,
    execution: executionSystemScore,
    sales: salesSystemScore,
    financial: financialSystemScore,
    teamwork: teamworkSystemScore,
  };

  const indicatorSignals: Record<EvaluationCategoryKey, Record<string, string>> = {
    commitment: {
      attendance: `${attendancePct}% (${presentUnits}/${expectedWorkingDays} days)`,
      schedule: `${avgWorkingHours} hrs/day avg`,
      daily_report: `${eodSubmissionRate}% submitted before EOD`,
      availability: `${submittedReportsCount} daily logs recorded`,
      consistency: `${timeline.filter((t) => t.status === 'missed').length} missed workdays`,
    },
    execution: {
      task_completion: `${taskCompletionRate}% (${completedTasks}/${totalTasks})`,
      problem_solving: `${state.dailyReports.filter((r) => r.problemsEncountered.trim().length > 10).length} field issues documented`,
      deadline_mgmt: `${missedDeadlinesCount} missed deadlines`,
      ownership: `${approvedTasks} Founder-approved tasks`,
    },
    sales: {
      qualified_leads: `${qualifiedLeads} of ${leadsGenerated} leads qualified`,
      conversion: `${payingConvRate}% qualified-to-paid`,
      paid_orders: `${paidOrdersCount} paid orders (${formatINR(totalSales)})`,
      repeat_customers: `${repeatCustomers} repeat retailers`,
      relationships: `${totalRetailerVisits} documented retailer visits`,
    },
    financial: {
      sales_records: `${confirmedOrdersCount} orders tracked (${formatINR(unpaidReceivables)} unpaid)`,
      collection: `${collectionEfficiency}% collected (${formatINR(paymentsCollected)})`,
      expense_docs: `${state.expenses.filter((e) => e.evidenceRef).length}/${state.expenses.length} with receipts`,
      stock_accountability: `${state.retailers.reduce((s, r) => s + r.orders.filter((o) => o.stockBatchNote).length, 0)} batch-linked dispatches`,
      cash_discipline: `${rejectedExpenses === 0 ? '0 rejected claims' : formatINR(rejectedExpenses) + ' rejected'}`,
    },
    teamwork: {
      communication: `${approvedReports}/${submittedReportsCount} approved${rejectedReports > 0 ? ` (${rejectedReports} rejected -${rejectedReports * 15} pts)` : ''}`,
      transparency: `${clarificationReports} questions • ${rejectedReports} rejected`,
      responsibility: `${repeatedIncompleteCount} repeated incomplete • ${rejectedTasksCount} rejected tasks`,
      feedback: `${state.dailyReports.filter((r) => r.founderFeedback).length} feedback threads addressed`,
      professionalism: 'Evaluated by Founder observations',
    },
  };

  const categoryOrder: EvaluationCategoryKey[] = [
    'commitment',
    'execution',
    'sales',
    'financial',
    'teamwork',
  ];

  const categories: CategoryScoreBreakdown[] = categoryOrder.map((key) => {
    const evalItem: CategoryEvaluation = state.evaluations[key];
    const systemScore = systemScoresByKey[key];
    const indicatorsList = Array.isArray(evalItem.indicators) ? evalItem.indicators : [];
    // If Founder scored individual indicators but not overall category, average them, else use founderScore
    const scoredIndicators = indicatorsList.filter(
      (i) => typeof i.founderScore === 'number' && Number.isFinite(i.founderScore)
    );
    const hasCatScore =
      typeof evalItem.founderScore === 'number' && Number.isFinite(evalItem.founderScore);
    const derivedFounderScore = hasCatScore
      ? (evalItem.founderScore as number)
      : scoredIndicators.length > 0
      ? Math.round(
          scoredIndicators.reduce((s, i) => s + (i.founderScore || 0), 0) /
            scoredIndicators.length
        )
      : null;

    const effectiveScore =
      derivedFounderScore !== null
        ? clampScore(derivedFounderScore * 0.7 + systemScore * 0.3)
        : systemScore;
    const weightedContribution =
      Math.round(((effectiveScore * evalItem.weight) / 100) * 10) / 10;

    return {
      key,
      title: evalItem.title,
      weight: evalItem.weight,
      systemScore,
      founderScore: derivedFounderScore,
      effectiveScore,
      weightedContribution,
      writtenEvidence: evalItem.writtenEvidence || '',
      indicatorMetrics: indicatorsList.map((ind) => ({
        key: ind.key,
        label: ind.label,
        systemSignal: indicatorSignals[key][ind.key] || 'Tracked',
        founderScore:
          typeof ind.founderScore === 'number' && Number.isFinite(ind.founderScore)
            ? ind.founderScore
            : null,
        note: ind.note || '',
      })),
    };
  });

  const overallScore = clampScore(
    categories.reduce((sum, c) => sum + c.weightedContribution, 0)
  );

  // Weekly Performance Breakdown
  const currentWeek = Math.min(9, Math.ceil(evaluationDay / 7));
  const weeklyScores: WeeklyPerformancePoint[] = [];
  for (let w = 1; w <= currentWeek; w++) {
    const startDay = (w - 1) * 7 + 1;
    const endDay = Math.min(totalDays, w * 7);
    const weekDays = timeline.filter(
      (d) => d.dayNumber >= startDay && d.dayNumber <= endDay && !d.isFuture
    );
    const weekReports = weekDays.map((d) => d.report).filter(Boolean) as DailyReport[];
    const expectedDaysInWeek = weekDays.filter((d) => {
      const [yy, mm, dd] = d.dateStr.split('-').map(Number);
      const isSun = new Date(yy, (mm || 1) - 1, dd || 1).getDay() === 0;
      return !isSun || Boolean(d.report);
    }).length;
    const presentInWeek = weekReports.reduce((sum, r) => {
      if (r.founderStatus !== 'approved') return sum;
      if (r.attendanceStatus === 'present') return sum + 1;
      if (r.attendanceStatus === 'half_day') return sum + 0.5;
      return sum;
    }, 0);
    const attRate =
      expectedDaysInWeek > 0
        ? clampScore((presentInWeek / expectedDaysInWeek) * 100)
        : 100;
    const visitsCount = weekReports.reduce((s, r) => s + r.retailerVisitsCount, 0);
    const collectedAmount = weekReports.reduce(
      (s, r) => s + r.paymentCollectionsAmount,
      0
    );
    const paidSales = weekReports.reduce((s, r) => s + r.ordersGeneratedValue, 0);
    const eodInWeek = weekReports.filter((r) => r.submittedBeforeEod).length;
    const eodRate =
      weekReports.length > 0 ? (eodInWeek / weekReports.length) * 100 : 0;
    const visitFactor = Math.min(100, (visitsCount / Math.max(1, expectedDaysInWeek * 3)) * 100);
    const score =
      weekReports.length > 0
        ? clampScore(attRate * 0.4 + eodRate * 0.3 + visitFactor * 0.3)
        : 0;

    weeklyScores.push({
      weekNumber: w,
      label: `Week ${w}`,
      dayRange: `Days ${startDay}–${endDay}`,
      reportsCount: weekReports.length,
      attendanceRate: attRate,
      paidSales,
      collectedAmount,
      visitsCount,
      score,
    });
  }

  const currentWeeklyScore =
    weeklyScores.length > 0 ? weeklyScores[weeklyScores.length - 1].score : 0;

  const hasAnyData =
    submittedReportsCount > 0 ||
    totalTasks > 0 ||
    leadsGenerated > 0 ||
    state.expenses.length > 0;

  let readinessBand: PartnershipMetrics['readinessBand'] = hasAnyData
    ? 'High Risk'
    : 'Ready to Start';
  if (hasAnyData) {
    if (overallScore >= 80) readinessBand = 'Strong Fit';
    else if (overallScore >= 65) readinessBand = 'Promising — Monitor Gaps';
    else if (overallScore >= 50) readinessBand = 'Needs Corrective Action';
  }

  return {
    todayIso,
    evaluationDay,
    daysRemaining,
    progressPct,
    attendancePct,
    presentDays: presentUnits,
    expectedWorkingDays,
    eodSubmissionRate,
    avgWorkingHours,
    totalTasks,
    completedTasks,
    approvedTasks,
    overdueTasks,
    missedDeadlinesCount,
    repeatedIncompleteCount,
    taskCompletionRate,
    totalRetailerVisits,
    leadsGenerated,
    qualifiedLeads,
    samplesDistributed,
    confirmedOrdersCount,
    confirmedOrdersValue,
    paidOrdersCount,
    totalSales,
    paymentsCollected,
    unpaidReceivables,
    firstTimePayingRetailers,
    repeatCustomers,
    approvedExpenses,
    pendingExpenses,
    rejectedExpenses,
    founderCapitalVerified,
    partnerCapitalVerified,
    partnerCapitalPending,
    compensationPaid,
    categories,
    weeklyScores,
    currentWeeklyScore,
    overallScore,
    readinessBand,
    timeline,
  };
}
