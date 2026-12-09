'use client';

import React, { useState, useMemo, useEffect } from 'react';
import {
  Clock,
  CheckCircle2,
  XCircle,
  MessageSquareWarning,
  MapPin,
  Plus,
  Edit3,
  Lock,
  CalendarCheck,
  Trash2,
} from 'lucide-react';
import {
  AttendanceStatus,
  DailyReport,
  PartnershipState,
  ReportReviewStatus,
  UserRole,
  VisitGeoTag,
} from '../../types/partnership';
import {
  calculateHoursBetween,
  formatINR,
  getTodayIso,
} from '../../lib/partnershipEngine';
import { getErpTheme } from '../erp/erpTheme';
import { SimpleModal } from './SimpleModal';

interface Props {
  state: PartnershipState;
  role: UserRole;
  isDark: boolean;
  externalOpenNew?: boolean;
  onExternalHandled?: () => void;
  onSubmitReport: (
    payload: Omit<
      DailyReport,
      'id' | 'dayNumber' | 'workingHours' | 'submittedAt' | 'founderStatus' | 'submittedBeforeEod'
    > & { id?: string; submittedBeforeEod?: boolean }
  ) => void;
  onReviewReport: (
    reportId: string,
    status: ReportReviewStatus,
    feedback?: string
  ) => void;
  onDeleteReport?: (reportId: string) => void;
}

export const DailyActivityView: React.FC<Props> = ({
  state,
  role,
  isDark,
  externalOpenNew,
  onExternalHandled,
  onSubmitReport,
  onReviewReport,
  onDeleteReport,
}) => {
  const t = getErpTheme(isDark);
  const todayIso = getTodayIso();

  const [modalOpen, setModalOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState<'all' | ReportReviewStatus>('all');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [questionTargetId, setQuestionTargetId] = useState<string | null>(null);
  const [questionMode, setQuestionMode] = useState<'clarification_requested' | 'rejected'>(
    'clarification_requested'
  );
  const [questionText, setQuestionText] = useState('');

  // Form states
  const [date, setDate] = useState(todayIso);
  const [loginTime, setLoginTime] = useState('09:00');
  const [workStartTime, setWorkStartTime] = useState('09:10');
  const [workEndTime, setWorkEndTime] = useState('18:15');
  const [attendanceStatus, setAttendanceStatus] = useState<AttendanceStatus>('present');
  const [assignedTaskIds, setAssignedTaskIds] = useState<string[]>([]);
  const [completedTaskIds, setCompletedTaskIds] = useState<string[]>([]);
  const [completedTasksSummary, setCompletedTasksSummary] = useState('');
  const [retailerVisitsCount, setRetailerVisitsCount] = useState('3');
  const [newLeadsCount, setNewLeadsCount] = useState('1');
  const [ordersGeneratedCount, setOrdersGeneratedCount] = useState('0');
  const [ordersGeneratedValue, setOrdersGeneratedValue] = useState('0');
  const [paymentCollectionsAmount, setPaymentCollectionsAmount] = useState('0');
  const [problemsEncountered, setProblemsEncountered] = useState('');
  const [tomorrowsPlan, setTomorrowsPlan] = useState('');
  const [supportingNotes, setSupportingNotes] = useState('');
  const [evidenceRef, setEvidenceRef] = useState('');
  const [locationConsent, setLocationConsent] = useState(false);
  const [visitLocationLabel, setVisitLocationLabel] = useState('');
  const [visitGeo, setVisitGeo] = useState<VisitGeoTag | undefined>(undefined);
  const [geoStatus, setGeoStatus] = useState('');

  const openReportForm = (existing?: DailyReport) => {
    if (existing) {
      setDate(existing.date);
      setLoginTime(existing.loginTime);
      setWorkStartTime(existing.workStartTime);
      setWorkEndTime(existing.workEndTime);
      setAttendanceStatus(existing.attendanceStatus);
      setAssignedTaskIds(existing.assignedTaskIds || []);
      setCompletedTaskIds(existing.completedTaskIds || []);
      setCompletedTasksSummary(existing.completedTasksSummary);
      setRetailerVisitsCount(String(existing.retailerVisitsCount));
      setNewLeadsCount(String(existing.newLeadsCount));
      setOrdersGeneratedCount(String(existing.ordersGeneratedCount));
      setOrdersGeneratedValue(String(existing.ordersGeneratedValue));
      setPaymentCollectionsAmount(String(existing.paymentCollectionsAmount));
      setProblemsEncountered(existing.problemsEncountered);
      setTomorrowsPlan(existing.tomorrowsPlan);
      setSupportingNotes(existing.supportingNotes);
      setEvidenceRef(existing.evidenceRef);
      setVisitGeo(existing.visitLocation);
      setVisitLocationLabel(existing.visitLocation?.label || '');
      setLocationConsent(Boolean(existing.visitLocation));
    } else {
      const todayRep = state.dailyReports.find((r) => r.date === todayIso);
      if (todayRep && (role === 'founder' || todayRep.founderStatus !== 'approved')) {
        openReportForm(todayRep);
        return;
      }
      let defaultLoginTime = '09:00';
      if (state.lastPartnerLoginAt) {
        const dt = new Date(state.lastPartnerLoginAt);
        const dtIso = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
        if (dtIso === todayIso) {
          defaultLoginTime = `${String(dt.getHours()).padStart(2, '0')}:${String(dt.getMinutes()).padStart(2, '0')}`;
        }
      }
      setDate(todayIso);
      setLoginTime(defaultLoginTime);
      setWorkStartTime('09:10');
      setWorkEndTime('18:15');
      setAttendanceStatus('present');
      setAssignedTaskIds(
        state.tasks
          .filter((tsk) => tsk.status !== 'Completed' && tsk.status !== 'Rejected')
          .slice(0, 4)
          .map((tsk) => tsk.id)
      );
      setCompletedTaskIds([]);
      setCompletedTasksSummary('');
      setRetailerVisitsCount('3');
      setNewLeadsCount('1');
      setOrdersGeneratedCount('0');
      setOrdersGeneratedValue('0');
      setPaymentCollectionsAmount('0');
      setProblemsEncountered('');
      setTomorrowsPlan('');
      setSupportingNotes('');
      setEvidenceRef('');
      setVisitGeo(undefined);
      setVisitLocationLabel('');
      setLocationConsent(false);
    }
    setGeoStatus('');
    setModalOpen(true);
  };

  useEffect(() => {
    if (externalOpenNew) {
      openReportForm();
      onExternalHandled?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalOpenNew]);

  const existingForDate = useMemo(
    () => state.dailyReports.find((r) => r.date === date),
    [state.dailyReports, date]
  );
  const computedHours = calculateHoursBetween(workStartTime, workEndTime);
  const todayReport = state.dailyReports.find((r) => r.date === todayIso);

  const captureConsentedVisitLocation = () => {
    if (!locationConsent) {
      setGeoStatus('Please tick the box first to give permission.');
      return;
    }
    if (!navigator.geolocation) {
      setVisitGeo({
        label: visitLocationLabel || 'Malappuram Shop Visit',
        consentedAt: new Date().toISOString(),
      });
      setGeoStatus('Visit area saved.');
      return;
    }
    setGeoStatus('Getting one-time visit location...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setVisitGeo({
          label: visitLocationLabel || 'Documented Shop Visit',
          lat: Number(pos.coords.latitude.toFixed(5)),
          lng: Number(pos.coords.longitude.toFixed(5)),
          consentedAt: new Date().toISOString(),
        });
        setGeoStatus('Visit location attached.');
      },
      () => {
        setVisitGeo({
          label: visitLocationLabel || 'Malappuram Shop Visit',
          consentedAt: new Date().toISOString(),
        });
        setGeoStatus('GPS unavailable; shop area saved.');
      },
      { timeout: 6000 }
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitReport({
      id: existingForDate?.id,
      date,
      loginTime,
      workStartTime,
      workEndTime,
      assignedTaskIds,
      completedTaskIds,
      completedTasksSummary: completedTasksSummary.trim() || 'Daily work completed.',
      retailerVisitsCount: Number(retailerVisitsCount) || 0,
      newLeadsCount: Number(newLeadsCount) || 0,
      ordersGeneratedCount: Number(ordersGeneratedCount) || 0,
      ordersGeneratedValue: Number(ordersGeneratedValue) || 0,
      paymentCollectionsAmount: Number(paymentCollectionsAmount) || 0,
      problemsEncountered: problemsEncountered.trim() || 'No major blockers.',
      tomorrowsPlan: tomorrowsPlan.trim() || 'Continue Malappuram retailer visits.',
      supportingNotes: supportingNotes.trim(),
      evidenceRef: evidenceRef.trim(),
      visitLocation: locationConsent
        ? visitGeo ||
          (visitLocationLabel.trim()
            ? { label: visitLocationLabel.trim(), consentedAt: new Date().toISOString() }
            : undefined)
        : undefined,
      attendanceStatus,
    });
    setModalOpen(false);
  };

  const filteredReports = state.dailyReports.filter((r) =>
    statusFilter === 'all' ? true : r.founderStatus === statusFilter
  );

  return (
    <div className="space-y-6">
      {/* Top Action Header */}
      <div className={`p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${t.card}`}>
        <div>
          <h2 className={`font-heading text-lg font-bold flex items-center gap-2 ${t.heading}`}>
            <CalendarCheck className={`w-5 h-5 ${t.accentText}`} />
            Daily Work & Attendance Log
          </h2>
          <p className={`text-sm mt-1 ${t.muted}`}>
            {todayReport
              ? `Today's report (${todayIso}) is submitted. Attendance is added only after the Founder approves the report.`
              : `Today's report (${todayIso}) has not been submitted yet. Attendance is added only after the Founder approves it.`}
          </p>
        </div>

        <button
          type="button"
          onClick={() => openReportForm()}
          className={`px-5 py-3 rounded-xl text-sm flex items-center justify-center gap-2 shrink-0 ${t.primaryBtn}`}
        >
          {todayReport ? <Edit3 className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          <span>{todayReport ? "Update Today's Check-In" : "Submit Today's Check-In"}</span>
        </button>
      </div>

      {/* Simple Filter Pills */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'all', label: `All Reports (${state.dailyReports.length})` },
              {
                id: 'pending_review',
                label: `Waiting Approval (${state.dailyReports.filter((r) => r.founderStatus === 'pending_review').length})`,
              },
              {
                id: 'clarification_requested',
                label: `Needs Answer (${state.dailyReports.filter((r) => r.founderStatus === 'clarification_requested').length})`,
              },
              {
                id: 'approved',
                label: `Approved (${state.dailyReports.filter((r) => r.founderStatus === 'approved').length})`,
              },
              {
                id: 'rejected',
                label: `Rejected (${state.dailyReports.filter((r) => r.founderStatus === 'rejected').length})`,
              },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setStatusFilter(f.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                statusFilter === f.id ? t.pillActive : t.pillInactive
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <span className={`text-xs flex items-center gap-1.5 ${t.muted}`}>
          <MapPin className="w-3.5 h-3.5" /> No background GPS tracking — location is only saved if you choose to attach it.
        </span>
      </div>

      {/* Clean Daily Report Cards */}
      <div className="space-y-4">
        {filteredReports.length === 0 ? (
          <div className={`p-10 text-center ${t.card}`}>
            <p className={`text-sm ${t.muted}`}>No daily reports in this view yet.</p>
          </div>
        ) : (
          filteredReports.map((report) => {
            const canEdit = role === 'founder' || report.founderStatus !== 'approved';
            const badge =
              report.founderStatus === 'approved'
                ? { label: 'Approved', cls: 'bg-emerald-500/15 text-emerald-500' }
                : report.founderStatus === 'rejected'
                ? { label: 'Rejected (-Marks)', cls: 'bg-rose-500/15 text-rose-500' }
                : report.founderStatus === 'clarification_requested'
                ? { label: 'Question Asked', cls: 'bg-amber-500/15 text-amber-500' }
                : { label: 'Waiting Review', cls: 'bg-sky-500/15 text-sky-500' };

            return (
              <div key={report.id} className={`p-5 sm:p-6 space-y-4 ${t.card}`}>
                {/* Card Header */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className={`px-3 py-1 rounded-lg text-xs font-bold ${t.tagBadge}`}>
                      Day {report.dayNumber}
                    </span>
                    <span className={`text-base font-bold ${t.heading}`}>{report.date}</span>
                    <span className={`text-xs flex items-center gap-1 ${t.muted}`}>
                      <Clock className="w-3.5 h-3.5" />
                      {report.workStartTime} – {report.workEndTime} ({report.workingHours} hrs)
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${badge.cls}`}>
                      {badge.label}
                    </span>
                    {report.founderStatus === 'approved' && role === 'partner' && (
                      <span className={`text-xs flex items-center gap-1 ${t.muted}`}>
                        <Lock className="w-3.5 h-3.5" /> Locked
                      </span>
                    )}
                    {canEdit && (
                      <button
                        type="button"
                        onClick={() => openReportForm(report)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold ${t.pillInactive}`}
                      >
                        Edit
                      </button>
                    )}
                    {role === 'founder' && onDeleteReport && (
                      confirmDeleteId === report.id ? (
                        <button
                          type="button"
                          onClick={() => {
                            onDeleteReport(report.id);
                            setConfirmDeleteId(null);
                          }}
                          className="px-3 py-1.5 rounded-xl text-xs font-bold bg-rose-600 text-white"
                        >
                          Confirm Delete
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(report.id)}
                          title="Delete report"
                          className={`p-1.5 rounded-xl ${
                            isDark ? 'hover:bg-rose-500/20 text-rose-400' : 'hover:bg-rose-50 text-rose-600'
                          }`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )
                    )}
                  </div>
                </div>

                {/* Main Summary */}
                <p className={`text-sm leading-relaxed ${t.heading}`}>
                  {report.completedTasksSummary}
                </p>

                {/* 4 Simple Stat Pills */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className={`p-3 rounded-xl ${isDark ? 'bg-white/[0.04]' : 'bg-[#F3F8FC]'}`}>
                    <div className={`text-xs ${t.muted}`}>Shops Visited</div>
                    <div className={`text-base font-bold mt-0.5 ${t.heading}`}>
                      {report.retailerVisitsCount}
                    </div>
                  </div>
                  <div className={`p-3 rounded-xl ${isDark ? 'bg-white/[0.04]' : 'bg-[#F3F8FC]'}`}>
                    <div className={`text-xs ${t.muted}`}>New Leads</div>
                    <div className={`text-base font-bold mt-0.5 ${t.heading}`}>
                      {report.newLeadsCount}
                    </div>
                  </div>
                  <div className={`p-3 rounded-xl ${isDark ? 'bg-white/[0.04]' : 'bg-[#F3F8FC]'}`}>
                    <div className={`text-xs ${t.muted}`}>Orders Taken</div>
                    <div className={`text-base font-bold mt-0.5 ${t.heading}`}>
                      {formatINR(report.ordersGeneratedValue)}
                    </div>
                  </div>
                  <div className={`p-3 rounded-xl ${isDark ? 'bg-white/[0.04]' : 'bg-[#F3F8FC]'}`}>
                    <div className={`text-xs ${t.muted}`}>Cash / UPI Collected</div>
                    <div className={`text-base font-bold mt-0.5 ${t.incomeText}`}>
                      {formatINR(report.paymentCollectionsAmount)}
                    </div>
                  </div>
                </div>

                {/* Challenges & Tomorrow's Plan */}
                <div className={`grid grid-cols-1 md:grid-cols-2 gap-3 text-sm ${t.muted}`}>
                  <div>
                    <strong className={t.heading}>Problems Faced:</strong> {report.problemsEncountered}
                  </div>
                  <div>
                    <strong className={t.heading}>Tomorrow’s Plan:</strong> {report.tomorrowsPlan}
                  </div>
                </div>

                {(report.evidenceRef || report.visitLocation) && (
                  <div className={`text-xs flex flex-wrap gap-4 ${t.muted}`}>
                    {report.evidenceRef && <span>Proof / Note: {report.evidenceRef}</span>}
                    {report.visitLocation && (
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" /> {report.visitLocation.label}
                      </span>
                    )}
                  </div>
                )}

                {report.founderFeedback && (
                  <div
                    className={`p-3.5 rounded-xl text-sm flex items-start gap-2.5 ${
                      isDark ? 'bg-amber-500/10 text-amber-200' : 'bg-amber-50 text-amber-900 border border-amber-200'
                    }`}
                  >
                    <MessageSquareWarning className="w-4 h-4 shrink-0 mt-0.5" />
                    <div>
                      <strong>Founder Note:</strong> {report.founderFeedback}
                    </div>
                  </div>
                )}

                {/* Founder Actions */}
                {role === 'founder' && (
                  <div className={`pt-3 border-t flex flex-wrap items-center justify-end gap-2.5 ${t.borderSubtle}`}>
                    {questionTargetId === report.id ? (
                      <div className="w-full flex flex-col sm:flex-row gap-2">
                        <input
                          type="text"
                          value={questionText}
                          onChange={(e) => setQuestionText(e.target.value)}
                          placeholder={
                            questionMode === 'rejected'
                              ? 'Reason for rejecting report (reduces marks)...'
                              : 'Type what you want the partner to clarify...'
                          }
                          className={`flex-1 px-3.5 py-2 rounded-xl text-sm ${t.input}`}
                        />
                        <button
                          type="button"
                          onClick={() => {
                            onReviewReport(
                              report.id,
                              questionMode,
                              questionText.trim() ||
                                (questionMode === 'rejected'
                                  ? 'Rejected by Founder — incomplete or inaccurate details.'
                                  : 'Please add more detail on today’s visits/collections.')
                            );
                            setQuestionTargetId(null);
                            setQuestionText('');
                          }}
                          className={`px-4 py-2 rounded-xl text-xs font-bold ${
                            questionMode === 'rejected'
                              ? 'bg-rose-600 text-white'
                              : 'bg-amber-500 text-slate-950'
                          }`}
                        >
                          {questionMode === 'rejected' ? 'Confirm Reject' : 'Send Question'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setQuestionTargetId(null)}
                          className={`px-3 py-2 rounded-xl text-xs ${t.pillInactive}`}
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => {
                            setQuestionTargetId(report.id);
                            setQuestionMode('clarification_requested');
                            setQuestionText(report.founderFeedback || '');
                          }}
                          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 ${t.pillInactive}`}
                        >
                          <MessageSquareWarning className="w-4 h-4" /> Ask Question
                        </button>
                        {report.founderStatus !== 'rejected' && (
                          <button
                            type="button"
                            onClick={() => {
                              setQuestionTargetId(report.id);
                              setQuestionMode('rejected');
                              setQuestionText(report.founderFeedback || '');
                            }}
                            className="px-4 py-2 rounded-xl text-xs font-bold bg-rose-600 hover:bg-rose-500 text-white flex items-center gap-1.5"
                          >
                            <XCircle className="w-4 h-4" /> Reject
                          </button>
                        )}
                        {report.founderStatus !== 'approved' && (
                          <button
                            type="button"
                            onClick={() => onReviewReport(report.id, 'approved')}
                            className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white flex items-center gap-1.5"
                          >
                            <CheckCircle2 className="w-4 h-4" /> Approve Report
                          </button>
                        )}
                      </>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Clean Modal for Submitting / Updating Daily Check-In */}
      <SimpleModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={existingForDate ? `Edit Check-In (${date})` : 'Submit Daily Check-In'}
        subtitle={`Auto-calculated working time: ${computedHours} hours`}
        isDark={isDark}
      >
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Step 1: Time */}
          <div className="space-y-3">
            <h4 className={`text-xs font-bold uppercase tracking-wider ${t.accentText}`}>
              1. Date & Working Hours
            </h4>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Date</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                  className={`w-full px-3 py-2.5 rounded-xl text-sm ${t.input}`}
                />
              </div>
              <div>
                <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Attendance</label>
                <select
                  value={attendanceStatus}
                  onChange={(e) => setAttendanceStatus(e.target.value as AttendanceStatus)}
                  className={`w-full px-3 py-2.5 rounded-xl text-sm ${t.input}`}
                >
                  <option value="present">Full Day</option>
                  <option value="half_day">Half Day</option>
                  <option value="leave">Leave</option>
                  <option value="absent">Absent</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Login Time</label>
                <input
                  type="time"
                  value={loginTime}
                  onChange={(e) => setLoginTime(e.target.value)}
                  className={`w-full px-3 py-2.5 rounded-xl text-sm ${t.input}`}
                />
              </div>
              <div>
                <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Start Work</label>
                <input
                  type="time"
                  value={workStartTime}
                  onChange={(e) => setWorkStartTime(e.target.value)}
                  className={`w-full px-3 py-2.5 rounded-xl text-sm ${t.input}`}
                />
              </div>
              <div>
                <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>End Work</label>
                <input
                  type="time"
                  value={workEndTime}
                  onChange={(e) => setWorkEndTime(e.target.value)}
                  className={`w-full px-3 py-2.5 rounded-xl text-sm ${t.input}`}
                />
              </div>
            </div>
          </div>

          {/* Step 2: Today's Work & Numbers */}
          <div className="space-y-3">
            <h4 className={`text-xs font-bold uppercase tracking-wider ${t.accentText}`}>
              2. Work Done, Shop Visits & Money
            </h4>
            <div>
              <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>
                What did you finish today? *
              </label>
              <textarea
                rows={2}
                required
                value={completedTasksSummary}
                onChange={(e) => setCompletedTasksSummary(e.target.value)}
                placeholder="e.g., Visited 4 supermarkets in Manjeri, delivered 20 packs, collected ₹12,500..."
                className={`w-full px-3 py-2.5 rounded-xl text-sm ${t.input}`}
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div>
                <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Shops Visited</label>
                <input
                  type="number"
                  min="0"
                  value={retailerVisitsCount}
                  onChange={(e) => setRetailerVisitsCount(e.target.value)}
                  className={`w-full px-3 py-2.5 rounded-xl text-sm ${t.input}`}
                />
              </div>
              <div>
                <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>New Leads</label>
                <input
                  type="number"
                  min="0"
                  value={newLeadsCount}
                  onChange={(e) => setNewLeadsCount(e.target.value)}
                  className={`w-full px-3 py-2.5 rounded-xl text-sm ${t.input}`}
                />
              </div>
              <div>
                <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Orders Count</label>
                <input
                  type="number"
                  min="0"
                  value={ordersGeneratedCount}
                  onChange={(e) => setOrdersGeneratedCount(e.target.value)}
                  className={`w-full px-3 py-2.5 rounded-xl text-sm ${t.input}`}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Order Value (₹)</label>
                <input
                  type="number"
                  min="0"
                  value={ordersGeneratedValue}
                  onChange={(e) => setOrdersGeneratedValue(e.target.value)}
                  className={`w-full px-3 py-2.5 rounded-xl text-sm ${t.input}`}
                />
              </div>
              <div>
                <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Money Collected (₹)</label>
                <input
                  type="number"
                  min="0"
                  value={paymentCollectionsAmount}
                  onChange={(e) => setPaymentCollectionsAmount(e.target.value)}
                  className={`w-full px-3 py-2.5 rounded-xl text-sm ${t.input}`}
                />
              </div>
            </div>
          </div>

          {/* Step 3: Blockers & Tomorrow */}
          <div className="space-y-3">
            <h4 className={`text-xs font-bold uppercase tracking-wider ${t.accentText}`}>
              3. Problems, Next Plan & Proof
            </h4>
            <div>
              <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Problems Faced</label>
              <input
                type="text"
                value={problemsEncountered}
                onChange={(e) => setProblemsEncountered(e.target.value)}
                placeholder="Any delay, stock issue, or customer objection..."
                className={`w-full px-3 py-2.5 rounded-xl text-sm ${t.input}`}
              />
            </div>
            <div>
              <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Tomorrow’s Plan *</label>
              <input
                type="text"
                required
                value={tomorrowsPlan}
                onChange={(e) => setTomorrowsPlan(e.target.value)}
                placeholder="e.g., Follow up Tirur shops & collect pending ₹6,000..."
                className={`w-full px-3 py-2.5 rounded-xl text-sm ${t.input}`}
              />
            </div>
            <div>
              <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Bill / UPI / Photo Reference</label>
              <input
                type="text"
                value={evidenceRef}
                onChange={(e) => setEvidenceRef(e.target.value)}
                placeholder="Optional receipt or UPI transaction ID"
                className={`w-full px-3 py-2.5 rounded-xl text-sm ${t.input}`}
              />
            </div>

            <div className={`p-3 rounded-xl border space-y-2 ${t.borderSubtle}`}>
              <label className="flex items-center gap-2 text-xs cursor-pointer">
                <input
                  type="checkbox"
                  checked={locationConsent}
                  onChange={(e) => setLocationConsent(e.target.checked)}
                />
                <span className={t.heading}>
                  Attach one-time shop visit area (optional, with your permission)
                </span>
              </label>
              {locationConsent && (
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={visitLocationLabel}
                    onChange={(e) => setVisitLocationLabel(e.target.value)}
                    placeholder="Town / Market name"
                    className={`flex-1 px-3 py-2 rounded-xl text-xs ${t.input}`}
                  />
                  <button
                    type="button"
                    onClick={captureConsentedVisitLocation}
                    className={`px-3 py-2 rounded-xl text-xs font-bold ${t.pillActive}`}
                  >
                    Attach Pin
                  </button>
                </div>
              )}
              {geoStatus && <p className={`text-xs ${t.accentText}`}>{geoStatus}</p>}
            </div>
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className={`px-4 py-2.5 rounded-xl text-sm ${t.pillInactive}`}
            >
              Cancel
            </button>
            <button type="submit" className={`px-6 py-2.5 rounded-xl text-sm ${t.primaryBtn}`}>
              Save Daily Check-In
            </button>
          </div>
        </form>
      </SimpleModal>
    </div>
  );
};
