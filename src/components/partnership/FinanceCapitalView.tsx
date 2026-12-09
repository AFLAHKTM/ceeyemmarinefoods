'use client';

import React, { useState } from 'react';
import {
  Receipt,
  Landmark,
  CheckCircle2,
  XCircle,
  Lock,
  Trash2,
  Plus,
} from 'lucide-react';
import {
  CapitalContribution,
  CapitalEntryType,
  ExpenseCategory,
  ExpenseRecord,
  PartnershipState,
  PaymentMode,
  UserRole,
} from '../../types/partnership';
import {
  EXPENSE_CATEGORIES,
  PartnershipMetrics,
  formatINR,
  getTodayIso,
} from '../../lib/partnershipEngine';
import { getErpTheme } from '../erp/erpTheme';
import { SimpleModal } from './SimpleModal';

interface Props {
  state: PartnershipState;
  metrics: PartnershipMetrics;
  role: UserRole;
  isDark: boolean;
  onAddExpense: (payload: Omit<ExpenseRecord, 'id' | 'submittedBy' | 'approvalStatus'>) => void;
  onReviewExpense: (
    expenseId: string,
    status: 'approved' | 'rejected',
    founderNote?: string
  ) => void;
  onDeleteExpense: (expenseId: string) => void;
  onAddCapital: (payload: Omit<CapitalContribution, 'id' | 'verificationStatus'>) => void;
  onReviewCapital: (entryId: string, status: 'verified' | 'disputed') => void;
  onDeleteCapital: (entryId: string) => void;
}

export const FinanceCapitalView: React.FC<Props> = ({
  state,
  metrics,
  role,
  isDark,
  onAddExpense,
  onReviewExpense,
  onDeleteExpense,
  onAddCapital,
  onReviewCapital,
  onDeleteCapital,
}) => {
  const t = getErpTheme(isDark);
  const todayIso = getTodayIso();

  const [subTab, setSubTab] = useState<'expenses' | 'capital'>('expenses');
  const [expenseModalOpen, setExpenseModalOpen] = useState(false);
  const [capitalModalOpen, setCapitalModalOpen] = useState(false);

  // Expense form
  const [expDate, setExpDate] = useState(todayIso);
  const [expCategory, setExpCategory] = useState<ExpenseCategory>('Fuel & Travel');
  const [expDesc, setExpDesc] = useState('');
  const [expAmount, setExpAmount] = useState('');
  const [expMode, setExpMode] = useState<PaymentMode>('UPI');
  const [expEvidence, setExpEvidence] = useState('');

  // Capital form
  const [capDate, setCapDate] = useState(todayIso);
  const [capParty, setCapParty] = useState<'Founder' | 'Proposed Partner'>(
    role === 'founder' ? 'Founder' : 'Proposed Partner'
  );
  const [capType, setCapType] = useState<CapitalEntryType>('Capital Deposit');
  const [capAmount, setCapAmount] = useState('');
  const [capMode, setCapMode] = useState<PaymentMode>('Bank Transfer');
  const [capRef, setCapRef] = useState('');
  const [capNotes, setCapNotes] = useState('');

  const pendingExpCount = state.expenses.filter((e) => e.approvalStatus === 'pending').length;

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Number(expAmount) || 0;
    if (!expDesc.trim() || amt <= 0) return;
    onAddExpense({
      date: expDate,
      category: expCategory,
      description: expDesc.trim(),
      amount: amt,
      paymentMode: expMode,
      evidenceRef: expEvidence.trim(),
    });
    setExpDesc('');
    setExpAmount('');
    setExpEvidence('');
    setExpenseModalOpen(false);
  };

  const handleAddCapital = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Number(capAmount) || 0;
    if (amt <= 0) return;
    onAddCapital({
      date: capDate,
      party: role === 'partner' ? 'Proposed Partner' : capParty,
      type:
        role === 'partner' && capType === 'Partner Evaluation Compensation'
          ? 'Capital Deposit'
          : capType,
      amount: amt,
      mode: capMode,
      reference: capRef.trim() || 'Pending Ref',
      notes: capNotes.trim(),
    });
    setCapAmount('');
    setCapRef('');
    setCapNotes('');
    setCapitalModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Top 4 Clear Financial Numbers */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className={`p-4 ${t.card}`}>
          <div className={`text-xs ${t.muted}`}>Approved Expenses</div>
          <div className={`font-heading text-2xl font-bold mt-1 ${t.heading}`}>
            {formatINR(metrics.approvedExpenses)}
          </div>
          <div className={`text-xs ${t.muted}`}>
            {pendingExpCount > 0 ? `${pendingExpCount} waiting approval` : 'All reviewed'}
          </div>
        </div>
        <div className={`p-4 ${t.card}`}>
          <div className={`text-xs ${t.muted}`}>Money Collected (Sales)</div>
          <div className={`font-heading text-2xl font-bold mt-1 ${t.incomeText}`}>
            {formatINR(metrics.paymentsCollected)}
          </div>
          <div className={`text-xs ${t.muted}`}>{formatINR(metrics.unpaidReceivables)} unpaid</div>
        </div>
        <div className={`p-4 ${t.card}`}>
          <div className={`text-xs ${t.muted}`}>Founder Capital Put In</div>
          <div className={`font-heading text-2xl font-bold mt-1 ${t.accentText}`}>
            {formatINR(metrics.founderCapitalVerified)}
          </div>
          <div className={`text-xs ${t.muted}`}>Goal: {formatINR(state.config.intendedFounderCapital)}</div>
        </div>
        <div className={`p-4 ${t.card}`}>
          <div className={`text-xs ${t.muted}`}>Partner Capital Put In</div>
          <div className={`font-heading text-2xl font-bold mt-1 ${t.accentText}`}>
            {formatINR(metrics.partnerCapitalVerified)}
          </div>
          <div className={`text-xs ${t.muted}`}>
            {metrics.partnerCapitalPending > 0
              ? `+ ${formatINR(metrics.partnerCapitalPending)} pending check`
              : `Goal: ${formatINR(state.config.intendedPartnerCapital)}`}
          </div>
        </div>
      </div>

      {/* Sub-navigation + Add Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setSubTab('expenses')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 ${
              subTab === 'expenses' ? t.pillActive : t.pillInactive
            }`}
          >
            <Receipt className="w-4 h-4" />
            <span>Field Expenses ({state.expenses.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab('capital')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 ${
              subTab === 'capital' ? t.pillActive : t.pillInactive
            }`}
          >
            <Landmark className="w-4 h-4" />
            <span>Capital & Compensation ({state.capitalEntries.length})</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() =>
            subTab === 'expenses' ? setExpenseModalOpen(true) : setCapitalModalOpen(true)
          }
          className={`px-5 py-2.5 rounded-xl text-sm flex items-center justify-center gap-2 ${t.primaryBtn}`}
        >
          <Plus className="w-4 h-4" />
          <span>{subTab === 'expenses' ? 'Add Expense' : 'Add Capital / Salary'}</span>
        </button>
      </div>

      {/* Expenses List */}
      {subTab === 'expenses' ? (
        <div className="space-y-3">
          {state.expenses.length === 0 && (
            <div className={`p-10 text-center ${t.card}`}>
              <p className={`text-sm ${t.muted}`}>
                No expenses logged yet. Click <strong>Add Expense</strong> above to record your first claim.
              </p>
            </div>
          )}
          {state.expenses.map((exp) => {
            const isLocked = exp.approvalStatus === 'approved' && role !== 'founder';
            return (
              <div
                key={exp.id}
                className={`p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${t.card}`}
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`px-2.5 py-0.5 rounded-lg text-xs font-bold ${t.tagBadge}`}>
                      {exp.category}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                        exp.approvalStatus === 'approved'
                          ? 'bg-emerald-500/15 text-emerald-500'
                          : exp.approvalStatus === 'rejected'
                          ? 'bg-rose-500/15 text-rose-500'
                          : 'bg-amber-500/15 text-amber-500'
                      }`}
                    >
                      {exp.approvalStatus === 'approved'
                        ? 'Approved (Locked)'
                        : exp.approvalStatus === 'rejected'
                        ? 'Rejected'
                        : 'Waiting Approval'}
                    </span>
                  </div>
                  <div className={`text-base font-bold ${t.heading}`}>{exp.description}</div>
                  <div className={`text-xs ${t.muted}`}>
                    {exp.date} • Paid via {exp.paymentMode} • Receipt: {exp.evidenceRef || 'Not added'}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <span className={`font-heading text-xl font-bold ${t.heading}`}>
                    {formatINR(exp.amount)}
                  </span>

                  {role === 'founder' && exp.approvalStatus === 'pending' && (
                    <>
                      <button
                        type="button"
                        onClick={() => onReviewExpense(exp.id, 'approved')}
                        className="px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-600 text-white flex items-center gap-1"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" /> Approve
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onReviewExpense(exp.id, 'rejected', 'Missing bill proof')
                        }
                        className="px-3.5 py-2 rounded-xl text-xs font-bold bg-rose-600 text-white flex items-center gap-1"
                      >
                        <XCircle className="w-3.5 h-3.5" /> Reject
                      </button>
                    </>
                  )}

                  {isLocked ? (
                    <Lock className={`w-4 h-4 ${t.muted}`} />
                  ) : (
                    <button
                      type="button"
                      onClick={() => onDeleteExpense(exp.id)}
                      className={`p-2 rounded-xl ${
                        isDark ? 'hover:bg-rose-500/20 text-rose-400' : 'hover:bg-rose-50 text-rose-600'
                      }`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="space-y-3">
          <div className={`p-4 rounded-xl text-xs ${isDark ? 'bg-white/[0.04] text-[#B5B0A6]' : 'bg-[#F3F8FC] text-[#5A748A]'}`}>
            Putting in capital during the 60-day trial does <strong>not</strong> give ownership yet. Agreed monthly evaluation pay: <strong>{formatINR(state.config.agreedMonthlyCompensation)}</strong>.
          </div>

          {state.capitalEntries.length === 0 && (
            <div className={`p-10 text-center ${t.card}`}>
              <p className={`text-sm ${t.muted}`}>
                No capital or salary entries recorded yet. Click <strong>Add Capital / Salary</strong> above to add one.
              </p>
            </div>
          )}

          {state.capitalEntries.map((entry) => {
            const isLocked = entry.verificationStatus === 'verified' && role !== 'founder';
            return (
              <div
                key={entry.id}
                className={`p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${t.card}`}
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`px-2.5 py-0.5 rounded-lg text-xs font-bold ${t.tagBadge}`}>
                      {entry.party}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                        entry.verificationStatus === 'verified'
                          ? 'bg-emerald-500/15 text-emerald-500'
                          : entry.verificationStatus === 'disputed'
                          ? 'bg-rose-500/15 text-rose-500'
                          : 'bg-amber-500/15 text-amber-500'
                      }`}
                    >
                      {entry.verificationStatus === 'verified'
                        ? 'Verified (Locked)'
                        : entry.verificationStatus === 'disputed'
                        ? 'Disputed'
                        : 'Pending Verification'}
                    </span>
                  </div>
                  <div className={`text-base font-bold ${t.heading}`}>{entry.type}</div>
                  <div className={`text-xs ${t.muted}`}>
                    {entry.date} • {entry.mode} • Ref: {entry.reference}
                    {entry.notes ? ` — ${entry.notes}` : ''}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <span className={`font-heading text-xl font-bold ${t.heading}`}>
                    {formatINR(entry.amount)}
                  </span>

                  {role === 'founder' && entry.verificationStatus === 'pending' && (
                    <>
                      <button
                        type="button"
                        onClick={() => onReviewCapital(entry.id, 'verified')}
                        className="px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-600 text-white"
                      >
                        Verify
                      </button>
                      <button
                        type="button"
                        onClick={() => onReviewCapital(entry.id, 'disputed')}
                        className="px-3.5 py-2 rounded-xl text-xs font-bold bg-rose-600 text-white"
                      >
                        Dispute
                      </button>
                    </>
                  )}

                  {isLocked ? (
                    <Lock className={`w-4 h-4 ${t.muted}`} />
                  ) : (
                    <button
                      type="button"
                      onClick={() => onDeleteCapital(entry.id)}
                      className={`p-2 rounded-xl ${
                        isDark ? 'hover:bg-rose-500/20 text-rose-400' : 'hover:bg-rose-50 text-rose-600'
                      }`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add Expense Modal */}
      <SimpleModal
        open={expenseModalOpen}
        onClose={() => setExpenseModalOpen(false)}
        title="Add Field Expense"
        subtitle="Approved expenses cannot be edited or deleted later"
        isDark={isDark}
      >
        <form onSubmit={handleAddExpense} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Date</label>
              <input
                type="date"
                value={expDate}
                onChange={(e) => setExpDate(e.target.value)}
                required
                className={`w-full px-3.5 py-2.5 rounded-xl text-sm ${t.input}`}
              />
            </div>
            <div>
              <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Amount (₹) *</label>
              <input
                type="number"
                min="1"
                required
                value={expAmount}
                onChange={(e) => setExpAmount(e.target.value)}
                className={`w-full px-3.5 py-2.5 rounded-xl text-sm ${t.input}`}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Category</label>
              <select
                value={expCategory}
                onChange={(e) => setExpCategory(e.target.value as ExpenseCategory)}
                className={`w-full px-3.5 py-2.5 rounded-xl text-sm ${t.input}`}
              >
                {EXPENSE_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Paid By</label>
              <select
                value={expMode}
                onChange={(e) => setExpMode(e.target.value as PaymentMode)}
                className={`w-full px-3.5 py-2.5 rounded-xl text-sm ${t.input}`}
              >
                <option value="UPI">UPI</option>
                <option value="Cash">Cash</option>
                <option value="Bank Transfer">Bank Transfer</option>
              </select>
            </div>
          </div>
          <div>
            <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>What was it spent on? *</label>
            <input
              type="text"
              required
              value={expDesc}
              onChange={(e) => setExpDesc(e.target.value)}
              placeholder="e.g., Petrol for Tirur–Ponnani shop visits"
              className={`w-full px-3.5 py-2.5 rounded-xl text-sm ${t.input}`}
            />
          </div>
          <div>
            <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Bill / Receipt Reference</label>
            <input
              type="text"
              value={expEvidence}
              onChange={(e) => setExpEvidence(e.target.value)}
              placeholder="Bill number or UPI ID"
              className={`w-full px-3.5 py-2.5 rounded-xl text-sm ${t.input}`}
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setExpenseModalOpen(false)}
              className={`px-4 py-2.5 rounded-xl text-sm ${t.pillInactive}`}
            >
              Cancel
            </button>
            <button type="submit" className={`px-6 py-2.5 rounded-xl text-sm ${t.primaryBtn}`}>
              Save Expense
            </button>
          </div>
        </form>
      </SimpleModal>

      {/* Add Capital Modal */}
      <SimpleModal
        open={capitalModalOpen}
        onClose={() => setCapitalModalOpen(false)}
        title="Add Capital or Compensation Entry"
        isDark={isDark}
      >
        <form onSubmit={handleAddCapital} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Date</label>
              <input
                type="date"
                value={capDate}
                onChange={(e) => setCapDate(e.target.value)}
                required
                className={`w-full px-3.5 py-2.5 rounded-xl text-sm ${t.input}`}
              />
            </div>
            <div>
              <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Amount (₹) *</label>
              <input
                type="number"
                min="1"
                required
                value={capAmount}
                onChange={(e) => setCapAmount(e.target.value)}
                className={`w-full px-3.5 py-2.5 rounded-xl text-sm ${t.input}`}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Who?</label>
              <select
                value={role === 'partner' ? 'Proposed Partner' : capParty}
                disabled={role === 'partner'}
                onChange={(e) =>
                  setCapParty(e.target.value as 'Founder' | 'Proposed Partner')
                }
                className={`w-full px-3.5 py-2.5 rounded-xl text-sm ${t.input}`}
              >
                <option value="Founder">Founder</option>
                <option value="Proposed Partner">Proposed Partner</option>
              </select>
            </div>
            <div>
              <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Type</label>
              <select
                value={capType}
                onChange={(e) => setCapType(e.target.value as CapitalEntryType)}
                className={`w-full px-3.5 py-2.5 rounded-xl text-sm ${t.input}`}
              >
                <option value="Capital Deposit">Capital Deposit</option>
                <option value="Working Capital Advance">Working Capital Advance</option>
                {role === 'founder' && (
                  <option value="Partner Evaluation Compensation">Partner Monthly Compensation</option>
                )}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Payment Mode</label>
              <select
                value={capMode}
                onChange={(e) => setCapMode(e.target.value as PaymentMode)}
                className={`w-full px-3.5 py-2.5 rounded-xl text-sm ${t.input}`}
              >
                <option value="Bank Transfer">Bank Transfer</option>
                <option value="UPI">UPI</option>
                <option value="Cash">Cash</option>
              </select>
            </div>
            <div>
              <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Bank / UPI Ref</label>
              <input
                type="text"
                value={capRef}
                onChange={(e) => setCapRef(e.target.value)}
                placeholder="UTR or Transaction ID"
                className={`w-full px-3.5 py-2.5 rounded-xl text-sm ${t.input}`}
              />
            </div>
          </div>
          <div>
            <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Notes</label>
            <input
              type="text"
              value={capNotes}
              onChange={(e) => setCapNotes(e.target.value)}
              placeholder="Optional note..."
              className={`w-full px-3.5 py-2.5 rounded-xl text-sm ${t.input}`}
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setCapitalModalOpen(false)}
              className={`px-4 py-2.5 rounded-xl text-sm ${t.pillInactive}`}
            >
              Cancel
            </button>
            <button type="submit" className={`px-6 py-2.5 rounded-xl text-sm ${t.primaryBtn}`}>
              Save Entry
            </button>
          </div>
        </form>
      </SimpleModal>
    </div>
  );
};
