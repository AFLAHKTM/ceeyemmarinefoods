'use client';

import React, { useState } from 'react';
import {
  Scale,
  FileDown,
  ShieldCheck,
  CheckCircle2,
  Lock,
} from 'lucide-react';
import {
  FinalDecisionRecord,
  FinalDecisionStatus,
  LegalChecklist,
  PartnershipState,
  UserRole,
} from '../../types/partnership';
import { PartnershipMetrics, formatINR } from '../../lib/partnershipEngine';
import { getErpTheme } from '../erp/erpTheme';
import { exportPartnershipReportPdf } from './exportPartnershipPdf';

interface Props {
  state: PartnershipState;
  metrics: PartnershipMetrics;
  role: UserRole;
  isDark: boolean;
  onUpdateDecision: (patch: Partial<FinalDecisionRecord>) => void;
}

export const FinalDecisionView: React.FC<Props> = ({
  state,
  metrics,
  role,
  isDark,
  onUpdateDecision,
}) => {
  const t = getErpTheme(isDark);

  const [decisionStatus, setDecisionStatus] = useState<FinalDecisionStatus>(
    state.finalDecision.status
  );
  const [rationale, setRationale] = useState(state.finalDecision.rationale);
  const [equityTerms, setEquityTerms] = useState(state.finalDecision.proposedEquityTerms);
  const [checklist, setChecklist] = useState<LegalChecklist>(state.finalDecision.legalChecklist);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const handleSaveDecision = (e: React.FormEvent) => {
    e.preventDefault();
    if (role !== 'founder') return;
    onUpdateDecision({
      status: decisionStatus,
      rationale,
      proposedEquityTerms: equityTerms,
      legalChecklist: checklist,
    });
    setSavedNotice('Final decision & checklist saved.');
    setTimeout(() => setSavedNotice(null), 3500);
  };

  const checklistItems: { key: keyof LegalChecklist; label: string }[] = [
    { key: 'financialRecordsReconciled', label: 'All sales, unpaid dues & expenses are checked' },
    { key: 'capitalAuditCompleted', label: 'Both sides’ capital deposits are verified' },
    { key: 'roleCharterSigned', label: 'Long-term roles & duties are agreed' },
    { key: 'partnershipDeedDrafted', label: 'Legal Partnership Deed is drafted' },
    { key: 'founderFinalSignoff', label: 'Founder final approval signed' },
  ];

  const completedCount = Object.values(checklist).filter(Boolean).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className={`p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${t.card}`}>
        <div>
          <h2 className={`font-heading text-lg font-bold flex items-center gap-2 ${t.heading}`}>
            <Scale className={`w-5 h-5 ${t.accentText}`} />
            Founder Final Decision
          </h2>
          <p className={`text-sm mt-1 ${t.muted}`}>
            Scores do not automatically make someone a partner. The final decision belongs to the Founder + legal agreement.
          </p>
        </div>

        <button
          type="button"
          onClick={() => exportPartnershipReportPdf(state, metrics, role === 'founder')}
          className={`px-5 py-3 rounded-xl text-sm flex items-center justify-center gap-2 shrink-0 ${t.primaryBtn}`}
        >
          <FileDown className="w-4 h-4" /> Download 60-Day PDF
        </button>
      </div>

      {savedNotice && (
        <div className="px-4 py-3 rounded-xl bg-emerald-500/15 text-emerald-500 text-sm font-bold">
          {savedNotice}
        </div>
      )}

      {/* Simple Summary Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className={`p-5 ${t.card}`}>
          <div className={`text-xs ${t.muted}`}>Time Completed</div>
          <div className={`font-heading text-2xl font-bold mt-1 ${t.heading}`}>
            Day {metrics.evaluationDay} of {state.config.totalDays}
          </div>
          <div className={`text-xs mt-1 ${t.muted}`}>{metrics.daysRemaining} days left</div>
        </div>
        <div className={`p-5 ${t.card}`}>
          <div className={`text-xs ${t.muted}`}>Overall Score</div>
          <div className={`font-heading text-2xl font-bold mt-1 ${t.accentText}`}>
            {metrics.overallScore} / 100
          </div>
          <div className={`text-xs mt-1 ${t.muted}`}>{metrics.readinessBand}</div>
        </div>
        <div className={`p-5 ${t.card}`}>
          <div className={`text-xs ${t.muted}`}>Money & Legal Readiness</div>
          <div className={`font-heading text-2xl font-bold mt-1 ${t.heading}`}>
            {completedCount} / 5 Ready
          </div>
          <div className={`text-xs mt-1 ${t.muted}`}>
            Paid sales: {formatINR(metrics.totalSales)}
          </div>
        </div>
      </div>

      {role === 'founder' ? (
        <form onSubmit={handleSaveDecision} className={`p-5 sm:p-6 space-y-6 ${t.card}`}>
          <div className="space-y-3">
            <label className={`text-sm font-bold block ${t.heading}`}>
              Choose Your Decision
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {(
                [
                  { id: 'pending', label: 'Still Evaluating', sub: 'Keep tracking until Day 60' },
                  { id: 'approve_partnership', label: 'Approve Partnership', sub: 'Proceed to legal deed' },
                  { id: 'extend_evaluation', label: 'Extend 30 Days', sub: 'Need more proof first' },
                  { id: 'decline_partnership', label: 'Do Not Proceed', sub: 'End partnership trial' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setDecisionStatus(opt.id)}
                  className={`p-4 rounded-xl border text-left transition-all ${
                    decisionStatus === opt.id ? t.pillActive : t.pillInactive
                  }`}
                >
                  <div className="text-sm font-bold">{opt.label}</div>
                  <div className="text-xs opacity-80 mt-0.5">{opt.sub}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 space-y-4">
              <div>
                <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>
                  Why did you make this decision?
                </label>
                <textarea
                  rows={3}
                  value={rationale}
                  onChange={(e) => setRationale(e.target.value)}
                  placeholder="Write your main reasons (sales results, discipline, cash honesty, trust)..."
                  className={`w-full px-3.5 py-2.5 rounded-xl text-sm ${t.input}`}
                />
              </div>
              <div>
                <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>
                  Agreed Terms / Next Legal Steps
                </label>
                <textarea
                  rows={2}
                  value={equityTerms}
                  onChange={(e) => setEquityTerms(e.target.value)}
                  className={`w-full px-3.5 py-2.5 rounded-xl text-sm ${t.input}`}
                />
              </div>
            </div>

            <div className="lg:col-span-5 space-y-3">
              <div className={`text-sm font-bold flex items-center gap-2 ${t.heading}`}>
                <ShieldCheck className={`w-4 h-4 ${t.accentText}`} />
                Checklist Before Signing Partnership
              </div>
              <div className="space-y-2">
                {checklistItems.map((item) => (
                  <label
                    key={item.key}
                    className={`p-3 rounded-xl border flex items-center gap-3 cursor-pointer text-xs ${
                      isDark ? 'bg-[#0B0B0D] border-white/10' : 'bg-[#F3F8FC] border-[#00629B]/10'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checklist[item.key]}
                      onChange={(e) =>
                        setChecklist((prev) => ({ ...prev, [item.key]: e.target.checked }))
                      }
                    />
                    <span className={checklist[item.key] ? `${t.heading} font-bold` : t.muted}>
                      {item.label}
                    </span>
                  </label>
                ))}
              </div>

              <button
                type="submit"
                className={`w-full py-3 rounded-xl text-sm flex items-center justify-center gap-2 ${t.primaryBtn}`}
              >
                <CheckCircle2 className="w-4 h-4" /> Save Final Decision
              </button>
            </div>
          </div>
        </form>
      ) : (
        <div className={`p-6 rounded-2xl border flex items-center gap-3 ${t.card}`}>
          <Lock className={`w-5 h-5 ${t.accentText}`} />
          <div className="text-sm">
            <div className={`font-bold ${t.heading}`}>
              Decision Status: {state.finalDecision.status.replace('_', ' ').toUpperCase()}
            </div>
            <p className={t.muted}>
              Only the Founder can change the final partnership decision.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
