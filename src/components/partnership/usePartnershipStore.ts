'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { ref, onValue, set } from 'firebase/database';
import {
  CapitalContribution,
  CategoryEvaluation,
  DailyReport,
  EvaluationCategoryKey,
  EvaluationConfig,
  ExpenseRecord,
  FinalDecisionRecord,
  IndicatorScore,
  LeadStage,
  PartnerTask,
  PartnershipState,
  PaymentMode,
  PaymentStatus,
  PrivateFounderNote,
  ReportReviewStatus,
  RetailerLead,
  RetailerOrderRecord,
  RetailerVisitLog,
  TaskApprovalStatus,
  TaskStatus,
  UserRole,
} from '../../types/partnership';
import {
  createBlankPartnershipState,
  createDefaultCategories,
  createSeedPartnershipState,
} from '../../data/partnershipSeed';
import { getRealtimeDb } from '../../lib/firebase';
import { calculateHoursBetween, diffDaysIso, getTodayIso } from '../../lib/partnershipEngine';

const LEGACY_STORAGE_KEY = 'ceeyem_partnership_v1';
const STORAGE_KEY = 'ceeyem_partnership_v2';
const LEGACY_ROLE_STORAGE_KEY = 'ceeyem_partnership_role_v1';
const AUTH_STORAGE_KEY = 'ceeyem_partnership_auth_v2';
const PARTNERSHIP_DB_PATH = 'partnership/v2_state';

export type PartnershipSyncStatus =
  | 'connecting'
  | 'connected'
  | 'permission_denied'
  | 'offline';

function sanitizeForRealtimeDb<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj)) as T;
}

function normalizeRemoteState(remote: Partial<PartnershipState> | null): PartnershipState {
  const blank = createBlankPartnershipState();
  if (!remote || !remote.config) return blank;

  const defaultCats = createDefaultCategories();
  const remoteEvals = (remote.evaluations || {}) as Partial<
    Record<EvaluationCategoryKey, Partial<CategoryEvaluation>>
  >;
  const evaluations = { ...defaultCats };
  (Object.keys(defaultCats) as EvaluationCategoryKey[]).forEach((key) => {
    const defCat = defaultCats[key];
    const remCat = remoteEvals[key];
    const remInds = Array.isArray(remCat?.indicators) ? remCat.indicators : [];
    evaluations[key] = {
      ...defCat,
      ...(remCat || {}),
      founderScore:
        typeof remCat?.founderScore === 'number' && Number.isFinite(remCat.founderScore)
          ? remCat.founderScore
          : null,
      writtenEvidence: remCat?.writtenEvidence || '',
      indicators: defCat.indicators.map((defInd) => {
        const match = remInds.find((ri) => ri && ri.key === defInd.key);
        return {
          ...defInd,
          ...(match || {}),
          founderScore:
            typeof match?.founderScore === 'number' && Number.isFinite(match.founderScore)
              ? match.founderScore
              : null,
          note: match?.note || '',
        };
      }),
    };
  });

  return {
    config: {
      ...blank.config,
      ...remote.config,
      initialOwnershipAllocated: false,
    },
    dailyReports: Array.isArray(remote.dailyReports) ? remote.dailyReports : [],
    tasks: Array.isArray(remote.tasks) ? remote.tasks : [],
    retailers: Array.isArray(remote.retailers)
      ? remote.retailers.map((r) => ({
          ...r,
          visits: Array.isArray(r.visits) ? r.visits : [],
          orders: Array.isArray(r.orders) ? r.orders : [],
        }))
      : [],
    expenses: Array.isArray(remote.expenses) ? remote.expenses : [],
    capitalEntries: Array.isArray(remote.capitalEntries) ? remote.capitalEntries : [],
    evaluations,
    privateNotes: Array.isArray(remote.privateNotes) ? remote.privateNotes : [],
    finalDecision: remote.finalDecision
      ? {
          ...blank.finalDecision,
          ...remote.finalDecision,
          legalChecklist: {
            ...blank.finalDecision.legalChecklist,
            ...(remote.finalDecision.legalChecklist || {}),
          },
        }
      : blank.finalDecision,
    lastUpdatedAt: remote.lastUpdatedAt || new Date().toISOString(),
  };
}

export type PortalMode = 'founder' | 'partner' | 'both';

function getAuthKeyForMode(mode: PortalMode): string {
  if (mode === 'founder') return 'ceeyem_auth_founder_v2';
  if (mode === 'partner') return 'ceeyem_auth_partner_v2';
  return AUTH_STORAGE_KEY;
}

export function usePartnershipStore(portalMode: PortalMode = 'both') {
  const authStorageKey = getAuthKeyForMode(portalMode);
  const [state, setState] = useState<PartnershipState>(() => createBlankPartnershipState());
  const [authenticatedRole, setAuthenticatedRole] = useState<UserRole | null>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const role: UserRole = authenticatedRole || 'partner';
  const isFounderUnlocked = authenticatedRole === 'founder';
  const [syncStatus, setSyncStatus] = useState<PartnershipSyncStatus>('connecting');
  const [actionAlert, setActionAlert] = useState<string | null>(null);
  const stateRef = useRef<PartnershipState>(state);

  const showAlert = useCallback((msg: string) => {
    setActionAlert(msg);
    setTimeout(() => {
      setActionAlert((prev) => (prev === msg ? null : prev));
    }, 4000);
  }, []);

  useEffect(() => {
    let initial = createBlankPartnershipState();
    try {
      localStorage.removeItem(LEGACY_STORAGE_KEY);
      localStorage.removeItem(LEGACY_ROLE_STORAGE_KEY);
      const savedAuth = localStorage.getItem(authStorageKey);
      if (savedAuth === 'partner' || savedAuth === 'founder') {
        if (portalMode === 'both' || savedAuth === portalMode) {
          setAuthenticatedRole(savedAuth);
        }
      }
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PartnershipState>;
        initial = normalizeRemoteState(parsed);
      }
    } catch {
      // Fallback to clean blank state
    } finally {
      setIsAuthReady(true);
    }

    stateRef.current = initial;
    setState(initial);

    // Keep /founder and /partner tabs synced automatically via localStorage events
    const onStorageSync = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          const parsed = normalizeRemoteState(
            JSON.parse(e.newValue) as Partial<PartnershipState>
          );
          stateRef.current = parsed;
          setState(parsed);
        } catch {
          // ignore malformed sync
        }
      }
    };
    window.addEventListener('storage', onStorageSync);

    const db = getRealtimeDb();
    if (!db) {
      setSyncStatus('offline');
      return () => window.removeEventListener('storage', onStorageSync);
    }

    const dbRef = ref(db, PARTNERSHIP_DB_PATH);
    const unsubscribe = onValue(
      dbRef,
      (snapshot) => {
        if (snapshot.exists()) {
          const remote = normalizeRemoteState(snapshot.val() as Partial<PartnershipState>);
          stateRef.current = remote;
          setState(remote);
          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(remote));
          } catch {
            // Ignore local cache quota issues
          }
          setSyncStatus('connected');
        } else {
          const seeded = sanitizeForRealtimeDb(stateRef.current);
          set(dbRef, seeded)
            .then(() => setSyncStatus('connected'))
            .catch(() => setSyncStatus('permission_denied'));
        }
      },
      (err) => {
        const msg = err?.message?.toLowerCase() || '';
        if (msg.includes('permission') || msg.includes('denied')) {
          setSyncStatus('permission_denied');
        } else {
          setSyncStatus('offline');
        }
      }
    );

    return () => {
      window.removeEventListener('storage', onStorageSync);
      unsubscribe();
    };
  }, [authStorageKey, portalMode]);

  const commitState = useCallback((updater: (prev: PartnershipState) => PartnershipState) => {
    const next = {
      ...updater(stateRef.current),
      lastUpdatedAt: new Date().toISOString(),
    };
    stateRef.current = next;
    setState(next);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage error
    }

    const db = getRealtimeDb();
    if (db) {
      const dbRef = ref(db, PARTNERSHIP_DB_PATH);
      set(dbRef, sanitizeForRealtimeDb(next)).catch((err) => {
        const msg = err?.message?.toLowerCase() || '';
        if (msg.includes('permission') || msg.includes('denied')) {
          setSyncStatus('permission_denied');
        }
      });
    }
  }, []);

  const loginAsFounder = useCallback(
    (pinInput: string): { ok: boolean; error?: string } => {
      const expectedPin = stateRef.current.config.founderPin || '2026';
      if (pinInput.trim() !== expectedPin) {
        return { ok: false, error: 'Incorrect Founder PIN.' };
      }
      setAuthenticatedRole('founder');
      try {
        localStorage.setItem(authStorageKey, 'founder');
      } catch {
        // ignore
      }
      return { ok: true };
    },
    [authStorageKey]
  );

  const loginAsPartner = useCallback(
    (loginIdInput: string, passcodeInput: string): { ok: boolean; error?: string } => {
      const cfg = stateRef.current.config;
      const expectedId = (cfg.partnerLoginId || 'partner').trim().toLowerCase();
      const expectedPass = (cfg.partnerPasscode || '1234').trim();
      const cleanId = loginIdInput.trim().toLowerCase();
      const cleanPass = passcodeInput.trim();

      const phoneDigits = (cfg.partnerPhone || '').replace(/\s+/g, '').toLowerCase();
      const idMatches =
        cleanId === expectedId ||
        (phoneDigits.length > 0 && cleanId.replace(/\s+/g, '') === phoneDigits);

      if (!idMatches) {
        return { ok: false, error: 'Partner Login ID not recognized.' };
      }
      if (cleanPass !== expectedPass) {
        return { ok: false, error: 'Incorrect Partner Passcode.' };
      }

      setAuthenticatedRole('partner');
      try {
        localStorage.setItem(authStorageKey, 'partner');
      } catch {
        // ignore
      }
      commitState((prev) => ({
        ...prev,
        lastPartnerLoginAt: new Date().toISOString(),
      }));
      return { ok: true };
    },
    [authStorageKey, commitState]
  );

  const logout = useCallback(() => {
    setAuthenticatedRole(null);
    try {
      localStorage.removeItem(authStorageKey);
    } catch {
      // ignore
    }
  }, [authStorageKey]);

  // ── Configuration (Founder Only) ─────────────────────────────────────────────
  const updateConfig = useCallback(
    (patch: Partial<EvaluationConfig>) => {
      if (role !== 'founder') {
        showAlert('Only the Founder can modify evaluation settings.');
        return;
      }
      commitState((prev) => ({
        ...prev,
        config: {
          ...prev.config,
          ...patch,
          initialOwnershipAllocated: false, // Never automatically allocated
        },
      }));
    },
    [role, commitState, showAlert]
  );

  // ── Daily Activity Reports ───────────────────────────────────────────────────
  const submitDailyReport = useCallback(
    (
      payload: Omit<
        DailyReport,
        'id' | 'dayNumber' | 'workingHours' | 'submittedAt' | 'founderStatus' | 'submittedBeforeEod'
      > & { id?: string; submittedBeforeEod?: boolean }
    ) => {
      const existing = payload.id
        ? stateRef.current.dailyReports.find((r) => r.id === payload.id)
        : stateRef.current.dailyReports.find((r) => r.date === payload.date);

      if (existing && existing.founderStatus === 'approved' && role !== 'founder') {
        showAlert('Approved daily reports cannot be modified by the Proposed Partner.');
        return;
      }

      const dayNumber = Math.max(
        1,
        Math.min(
          stateRef.current.config.totalDays || 60,
          diffDaysIso(stateRef.current.config.startDate, payload.date) + 1
        )
      );
      const workingHours = calculateHoursBetween(payload.workStartTime, payload.workEndTime);
      const now = new Date();
      const submittedBeforeEod =
        payload.submittedBeforeEod !== undefined
          ? payload.submittedBeforeEod
          : payload.date >= getTodayIso() && now.getHours() < 22;

      const record: DailyReport = {
        ...payload,
        id: existing?.id || `dr-${Date.now()}`,
        dayNumber,
        workingHours,
        submittedBeforeEod,
        submittedAt: new Date().toISOString(),
        founderStatus:
          existing?.founderStatus === 'approved' && role === 'founder'
            ? 'approved'
            : 'pending_review',
        founderFeedback: existing?.founderFeedback,
        reviewedAt: existing?.reviewedAt,
      };

      commitState((prev) => {
        const filtered = prev.dailyReports.filter(
          (r) => r.id !== record.id && r.date !== record.date
        );
        return {
          ...prev,
          dailyReports: [record, ...filtered].sort((a, b) =>
            b.date.localeCompare(a.date)
          ),
        };
      });
    },
    [role, commitState, showAlert]
  );

  const reviewDailyReport = useCallback(
    (reportId: string, status: ReportReviewStatus, feedback?: string) => {
      if (role !== 'founder') {
        showAlert('Only the Founder can approve or request clarification on reports.');
        return;
      }
      commitState((prev) => ({
        ...prev,
        dailyReports: prev.dailyReports.map((r) =>
          r.id === reportId
            ? {
                ...r,
                founderStatus: status,
                founderFeedback: feedback !== undefined ? feedback : r.founderFeedback,
                reviewedAt: new Date().toISOString(),
              }
            : r
        ),
      }));
    },
    [role, commitState, showAlert]
  );

  const deleteDailyReport = useCallback(
    (reportId: string) => {
      if (role !== 'founder') {
        showAlert('Only the Founder can delete daily reports.');
        return;
      }
      commitState((prev) => ({
        ...prev,
        dailyReports: prev.dailyReports.filter((r) => r.id !== reportId),
      }));
    },
    [role, commitState, showAlert]
  );

  // ── Task Management ──────────────────────────────────────────────────────────
  const addTask = useCallback(
    (
      payload: Omit<
        PartnerTask,
        | 'id'
        | 'founderApproval'
        | 'missedDeadlineCount'
        | 'reopenedCount'
        | 'createdAt'
        | 'updatedAt'
      >
    ) => {
      if (role !== 'founder') {
        showAlert('Only the Founder can create and assign official tasks.');
        return;
      }
      const now = new Date().toISOString();
      const task: PartnerTask = {
        ...payload,
        id: `tsk-${Date.now()}`,
        founderApproval: 'pending_review',
        missedDeadlineCount: 0,
        reopenedCount: 0,
        createdAt: now,
        updatedAt: now,
      };
      commitState((prev) => ({
        ...prev,
        tasks: [task, ...prev.tasks],
      }));
    },
    [role, commitState, showAlert]
  );

  const updateTaskProgress = useCallback(
    (
      taskId: string,
      patch: { status: TaskStatus; completionNotes: string; evidence: string }
    ) => {
      const existing = stateRef.current.tasks.find((t) => t.id === taskId);
      if (!existing) return;

      if (existing.founderApproval === 'approved' && role !== 'founder') {
        showAlert('Founder-approved tasks cannot be altered by the Proposed Partner.');
        return;
      }

      const todayIso = getTodayIso();
      const isLateCompletion =
        patch.status === 'Completed' && existing.dueDate < todayIso;

      commitState((prev) => ({
        ...prev,
        tasks: prev.tasks.map((t) =>
          t.id === taskId
            ? {
                ...t,
                status: patch.status,
                completionNotes: patch.completionNotes,
                evidence: patch.evidence,
                missedDeadlineCount: isLateCompletion
                  ? Math.max(1, t.missedDeadlineCount)
                  : t.missedDeadlineCount,
                completedAt:
                  patch.status === 'Completed' ? new Date().toISOString() : t.completedAt,
                updatedAt: new Date().toISOString(),
              }
            : t
        ),
      }));
    },
    [role, commitState, showAlert]
  );

  const reviewTask = useCallback(
    (taskId: string, approval: TaskApprovalStatus, remarks?: string) => {
      if (role !== 'founder') {
        showAlert('Only the Founder can approve or reject tasks.');
        return;
      }
      commitState((prev) => ({
        ...prev,
        tasks: prev.tasks.map((t) => {
          if (t.id !== taskId) return t;
          const isRejected = approval === 'rejected';
          return {
            ...t,
            founderApproval: approval,
            status: isRejected ? 'Rejected' : approval === 'approved' ? 'Completed' : t.status,
            founderRemarks: remarks !== undefined ? remarks : t.founderRemarks,
            reopenedCount: isRejected ? t.reopenedCount + 1 : t.reopenedCount,
            updatedAt: new Date().toISOString(),
          };
        }),
      }));
    },
    [role, commitState, showAlert]
  );

  const deleteTask = useCallback(
    (taskId: string) => {
      if (role !== 'founder') {
        showAlert('Only the Founder can delete tasks.');
        return;
      }
      commitState((prev) => ({
        ...prev,
        tasks: prev.tasks.filter((t) => t.id !== taskId),
      }));
    },
    [role, commitState, showAlert]
  );

  // ── CRM & Retailer Evaluation ────────────────────────────────────────────────
  const addRetailerLead = useCallback(
    (
      payload: Omit<
        RetailerLead,
        | 'id'
        | 'totalOrderValue'
        | 'paidAmount'
        | 'paymentStatus'
        | 'repeatOrdersCount'
        | 'visits'
        | 'orders'
        | 'createdAt'
        | 'updatedAt'
      >
    ) => {
      const now = new Date().toISOString();
      const lead: RetailerLead = {
        ...payload,
        id: `ret-${Date.now()}`,
        totalOrderValue: 0,
        paidAmount: 0,
        paymentStatus: 'Unpaid',
        repeatOrdersCount: 0,
        visits: [],
        orders: [],
        createdAt: now,
        updatedAt: now,
      };
      commitState((prev) => ({
        ...prev,
        retailers: [lead, ...prev.retailers],
      }));
    },
    [commitState]
  );

  const updateRetailerStage = useCallback(
    (
      retailerId: string,
      patch: {
        stage?: LeadStage;
        followUpDate?: string;
        sampleProvided?: boolean;
        sampleDetails?: string;
        customerFeedback?: string;
      }
    ) => {
      commitState((prev) => ({
        ...prev,
        retailers: prev.retailers.map((r) =>
          r.id === retailerId
            ? {
                ...r,
                ...patch,
                updatedAt: new Date().toISOString(),
              }
            : r
        ),
      }));
    },
    [commitState]
  );

  const logRetailerVisit = useCallback(
    (retailerId: string, visit: Omit<RetailerVisitLog, 'id'>) => {
      commitState((prev) => ({
        ...prev,
        retailers: prev.retailers.map((r) =>
          r.id === retailerId
            ? {
                ...r,
                visits: [{ ...visit, id: `v-${Date.now()}` }, ...r.visits],
                updatedAt: new Date().toISOString(),
              }
            : r
        ),
      }));
    },
    [commitState]
  );

  const addRetailerOrder = useCallback(
    (
      retailerId: string,
      orderInput: {
        date: string;
        productSummary: string;
        amount: number;
        paidAmount: number;
        paymentMode?: PaymentMode;
        stockBatchNote?: string;
      }
    ) => {
      commitState((prev) => ({
        ...prev,
        retailers: prev.retailers.map((r) => {
          if (r.id !== retailerId) return r;
          const isFirst = r.orders.length === 0;
          const clampedPaid = Math.max(0, Math.min(orderInput.amount, orderInput.paidAmount));
          const pStatus: PaymentStatus =
            clampedPaid >= orderInput.amount && orderInput.amount > 0
              ? 'Paid'
              : clampedPaid > 0
              ? 'Partial'
              : 'Unpaid';

          const newOrder: RetailerOrderRecord = {
            id: `ord-${Date.now()}`,
            date: orderInput.date,
            productSummary: orderInput.productSummary,
            amount: orderInput.amount,
            paidAmount: clampedPaid,
            paymentStatus: pStatus,
            paymentMode: orderInput.paymentMode,
            isFirstOrder: isFirst,
            isRepeatOrder: !isFirst,
            approvedByFounder: role === 'founder',
            collectionDate: clampedPaid > 0 ? orderInput.date : undefined,
            stockBatchNote: orderInput.stockBatchNote,
          };

          const orders = [newOrder, ...r.orders];
          const totalOrderValue = orders.reduce((s, o) => s + o.amount, 0);
          const paidAmount = orders.reduce((s, o) => s + o.paidAmount, 0);
          const overallPaymentStatus: PaymentStatus =
            paidAmount >= totalOrderValue && totalOrderValue > 0
              ? 'Paid'
              : paidAmount > 0
              ? 'Partial'
              : 'Unpaid';

          const paidOrdersCount = orders.filter((o) => o.paidAmount > 0).length;
          let nextStage = r.stage;
          if (paidOrdersCount >= 2) nextStage = 'Repeat Customer';
          else if (paidOrdersCount === 1 && (r.stage === 'New' || r.stage === 'Contacted' || r.stage === 'Interested' || r.stage === 'Sample Given')) {
            nextStage = 'First Paid Order';
          }

          return {
            ...r,
            orders,
            totalOrderValue,
            paidAmount,
            paymentStatus: overallPaymentStatus,
            firstOrderDate: r.firstOrderDate || orderInput.date,
            repeatOrdersCount: Math.max(0, orders.length - 1),
            stage: nextStage,
            updatedAt: new Date().toISOString(),
          };
        }),
      }));
    },
    [role, commitState]
  );

  const recordOrderPayment = useCallback(
    (retailerId: string, orderId: string, additionalPaid: number, mode: PaymentMode) => {
      const retailer = stateRef.current.retailers.find((r) => r.id === retailerId);
      const order = retailer?.orders.find((o) => o.id === orderId);
      if (!retailer || !order) return;

      if (order.approvedByFounder && order.paymentStatus === 'Paid' && role !== 'founder') {
        showAlert('Approved & paid financial records cannot be edited by the Proposed Partner.');
        return;
      }

      commitState((prev) => ({
        ...prev,
        retailers: prev.retailers.map((r) => {
          if (r.id !== retailerId) return r;
          const orders = r.orders.map((o) => {
            if (o.id !== orderId) return o;
            const nextPaid = Math.min(o.amount, o.paidAmount + Math.max(0, additionalPaid));
            const nextStatus: PaymentStatus =
              nextPaid >= o.amount ? 'Paid' : nextPaid > 0 ? 'Partial' : 'Unpaid';
            return {
              ...o,
              paidAmount: nextPaid,
              paymentStatus: nextStatus,
              paymentMode: mode,
              collectionDate: getTodayIso(),
            };
          });
          const totalOrderValue = orders.reduce((s, o) => s + o.amount, 0);
          const paidAmount = orders.reduce((s, o) => s + o.paidAmount, 0);
          const overallPaymentStatus: PaymentStatus =
            paidAmount >= totalOrderValue && totalOrderValue > 0
              ? 'Paid'
              : paidAmount > 0
              ? 'Partial'
              : 'Unpaid';
          const paidOrdersCount = orders.filter((o) => o.paidAmount > 0).length;
          let nextStage = r.stage;
          if (paidOrdersCount >= 2) nextStage = 'Repeat Customer';
          else if (paidOrdersCount === 1 && r.stage !== 'Active Retailer' && r.stage !== 'Repeat Customer') {
            nextStage = 'First Paid Order';
          }
          return {
            ...r,
            orders,
            totalOrderValue,
            paidAmount,
            paymentStatus: overallPaymentStatus,
            stage: nextStage,
            updatedAt: new Date().toISOString(),
          };
        }),
      }));
    },
    [role, commitState, showAlert]
  );

  const approveOrderRecord = useCallback(
    (retailerId: string, orderId: string) => {
      if (role !== 'founder') {
        showAlert('Only the Founder can verify and lock sales records.');
        return;
      }
      commitState((prev) => ({
        ...prev,
        retailers: prev.retailers.map((r) =>
          r.id === retailerId
            ? {
                ...r,
                orders: r.orders.map((o) =>
                  o.id === orderId ? { ...o, approvedByFounder: true } : o
                ),
              }
            : r
        ),
      }));
    },
    [role, commitState, showAlert]
  );

  const deleteRetailer = useCallback(
    (retailerId: string) => {
      if (role !== 'founder') {
        showAlert('Only the Founder can delete shop records.');
        return;
      }
      commitState((prev) => ({
        ...prev,
        retailers: prev.retailers.filter((r) => r.id !== retailerId),
      }));
    },
    [role, commitState, showAlert]
  );

  const deleteRetailerOrder = useCallback(
    (retailerId: string, orderId: string) => {
      if (role !== 'founder') {
        showAlert('Only the Founder can delete order records.');
        return;
      }
      commitState((prev) => ({
        ...prev,
        retailers: prev.retailers.map((r) => {
          if (r.id !== retailerId) return r;
          const orders = r.orders.filter((o) => o.id !== orderId);
          const totalOrderValue = orders.reduce((s, o) => s + o.amount, 0);
          const paidAmount = orders.reduce((s, o) => s + o.paidAmount, 0);
          const overallPaymentStatus: PaymentStatus =
            paidAmount >= totalOrderValue && totalOrderValue > 0
              ? 'Paid'
              : paidAmount > 0
              ? 'Partial'
              : 'Unpaid';
          return {
            ...r,
            orders,
            totalOrderValue,
            paidAmount,
            paymentStatus: overallPaymentStatus,
            repeatOrdersCount: Math.max(0, orders.length - 1),
            updatedAt: new Date().toISOString(),
          };
        }),
      }));
    },
    [role, commitState, showAlert]
  );

  // ── Expenses & Capital (Strict Immutability Once Approved) ───────────────────
  const addExpense = useCallback(
    (payload: Omit<ExpenseRecord, 'id' | 'submittedBy' | 'approvalStatus'>) => {
      const expense: ExpenseRecord = {
        ...payload,
        id: `exp-${Date.now()}`,
        submittedBy: role,
        approvalStatus: role === 'founder' ? 'approved' : 'pending',
        approvedAt: role === 'founder' ? new Date().toISOString() : undefined,
      };
      commitState((prev) => ({
        ...prev,
        expenses: [expense, ...prev.expenses],
      }));
    },
    [role, commitState]
  );

  const reviewExpense = useCallback(
    (expenseId: string, status: 'approved' | 'rejected', founderNote?: string) => {
      if (role !== 'founder') {
        showAlert('Only the Founder can approve or reject expenses.');
        return;
      }
      commitState((prev) => ({
        ...prev,
        expenses: prev.expenses.map((e) =>
          e.id === expenseId
            ? {
                ...e,
                approvalStatus: status,
                founderNote: founderNote !== undefined ? founderNote : e.founderNote,
                approvedAt: new Date().toISOString(),
              }
            : e
        ),
      }));
    },
    [role, commitState, showAlert]
  );

  const deleteExpense = useCallback(
    (expenseId: string) => {
      const target = stateRef.current.expenses.find((e) => e.id === expenseId);
      if (!target) return;
      if (target.approvalStatus === 'approved' && role !== 'founder') {
        showAlert('Approved financial records cannot be deleted by the Proposed Partner.');
        return;
      }
      commitState((prev) => ({
        ...prev,
        expenses: prev.expenses.filter((e) => e.id !== expenseId),
      }));
    },
    [role, commitState, showAlert]
  );

  const addCapitalEntry = useCallback(
    (payload: Omit<CapitalContribution, 'id' | 'verificationStatus'>) => {
      const entry: CapitalContribution = {
        ...payload,
        id: `cap-${Date.now()}`,
        verificationStatus: role === 'founder' ? 'verified' : 'pending',
        verifiedAt: role === 'founder' ? new Date().toISOString() : undefined,
      };
      commitState((prev) => ({
        ...prev,
        capitalEntries: [entry, ...prev.capitalEntries],
      }));
    },
    [role, commitState]
  );

  const reviewCapitalEntry = useCallback(
    (entryId: string, status: 'verified' | 'disputed') => {
      if (role !== 'founder') {
        showAlert('Only the Founder can verify capital entries.');
        return;
      }
      commitState((prev) => ({
        ...prev,
        capitalEntries: prev.capitalEntries.map((c) =>
          c.id === entryId
            ? {
                ...c,
                verificationStatus: status,
                verifiedAt: status === 'verified' ? new Date().toISOString() : undefined,
              }
            : c
        ),
      }));
    },
    [role, commitState, showAlert]
  );

  const deleteCapitalEntry = useCallback(
    (entryId: string) => {
      const target = stateRef.current.capitalEntries.find((c) => c.id === entryId);
      if (!target) return;
      if (target.verificationStatus === 'verified' && role !== 'founder') {
        showAlert('Verified capital records cannot be deleted by the Proposed Partner.');
        return;
      }
      commitState((prev) => ({
        ...prev,
        capitalEntries: prev.capitalEntries.filter((c) => c.id !== entryId),
      }));
    },
    [role, commitState, showAlert]
  );

  // ── Performance Evaluation & Private Notes (Founder Only) ────────────────────
  const updateCategoryEvaluation = useCallback(
    (
      key: EvaluationCategoryKey,
      payload: {
        founderScore: number | null;
        writtenEvidence: string;
        indicators: IndicatorScore[];
      }
    ) => {
      if (role !== 'founder') {
        showAlert('Evaluation scores can only be modified by the Founder.');
        return;
      }
      commitState((prev) => ({
        ...prev,
        evaluations: {
          ...prev.evaluations,
          [key]: {
            ...prev.evaluations[key],
            founderScore: payload.founderScore,
            writtenEvidence: payload.writtenEvidence,
            indicators: payload.indicators,
            updatedAt: new Date().toISOString(),
          },
        },
      }));
    },
    [role, commitState, showAlert]
  );

  const addPrivateNote = useCallback(
    (payload: Omit<PrivateFounderNote, 'id' | 'createdAt'>) => {
      if (role !== 'founder') {
        showAlert('Private Founder notes are restricted to the Founder.');
        return;
      }
      const note: PrivateFounderNote = {
        ...payload,
        id: `pn-${Date.now()}`,
        createdAt: new Date().toISOString(),
      };
      commitState((prev) => ({
        ...prev,
        privateNotes: [note, ...prev.privateNotes],
      }));
    },
    [role, commitState, showAlert]
  );

  const deletePrivateNote = useCallback(
    (noteId: string) => {
      if (role !== 'founder') {
        showAlert('Private Founder notes are restricted to the Founder.');
        return;
      }
      commitState((prev) => ({
        ...prev,
        privateNotes: prev.privateNotes.filter((n) => n.id !== noteId),
      }));
    },
    [role, commitState, showAlert]
  );

  // ── Final Partnership Decision (Founder Only, Never Automated) ───────────────
  const updateFinalDecision = useCallback(
    (patch: Partial<FinalDecisionRecord>) => {
      if (role !== 'founder') {
        showAlert('Final partnership decision belongs exclusively to the Founder.');
        return;
      }
      commitState((prev) => ({
        ...prev,
        finalDecision: {
          ...prev.finalDecision,
          ...patch,
          legalChecklist: {
            ...prev.finalDecision.legalChecklist,
            ...(patch.legalChecklist || {}),
          },
          decisionDate:
            patch.status && patch.status !== 'pending'
              ? getTodayIso()
              : prev.finalDecision.decisionDate,
          decidedBy:
            patch.status && patch.status !== 'pending'
              ? prev.config.founderName
              : prev.finalDecision.decidedBy,
        },
      }));
    },
    [role, commitState, showAlert]
  );

  // ── Reset Modes (Founder Only) ───────────────────────────────────────────────
  const resetToDemoData = useCallback(() => {
    if (role !== 'founder') {
      showAlert('Only the Founder can reset evaluation data.');
      return;
    }
    commitState(() => createSeedPartnershipState());
  }, [role, commitState, showAlert]);

  const startFreshDay1 = useCallback(() => {
    if (role !== 'founder') {
      showAlert('Only the Founder can reset evaluation data.');
      return;
    }
    commitState((prev) => ({
      ...createBlankPartnershipState(prev.config.startDate),
      config: prev.config,
    }));
  }, [role, commitState, showAlert]);

  return {
    state,
    role,
    authenticatedRole,
    isAuthReady,
    isFounderUnlocked,
    syncStatus,
    actionAlert,
    loginAsFounder,
    loginAsPartner,
    logout,
    updateConfig,
    submitDailyReport,
    reviewDailyReport,
    deleteDailyReport,
    addTask,
    updateTaskProgress,
    reviewTask,
    deleteTask,
    addRetailerLead,
    updateRetailerStage,
    logRetailerVisit,
    addRetailerOrder,
    recordOrderPayment,
    approveOrderRecord,
    deleteRetailer,
    deleteRetailerOrder,
    addExpense,
    reviewExpense,
    deleteExpense,
    addCapitalEntry,
    reviewCapitalEntry,
    deleteCapitalEntry,
    updateCategoryEvaluation,
    addPrivateNote,
    deletePrivateNote,
    updateFinalDecision,
    resetToDemoData,
    startFreshDay1,
  };
}
