'use client';

import React, { useState } from 'react';
import {
  Award,
  Save,
  Lock,
  EyeOff,
  Plus,
  Trash2,
  ChevronDown,
  ChevronUp,
  Sparkles,
} from 'lucide-react';
import {
  EvaluationCategoryKey,
  IndicatorScore,
  PartnershipState,
  PrivateFounderNote,
  UserRole,
} from '../../types/partnership';
import { PartnershipMetrics } from '../../lib/partnershipEngine';
import { getErpTheme } from '../erp/erpTheme';

interface Props {
  state: PartnershipState;
  metrics: PartnershipMetrics;
  role: UserRole;
  isDark: boolean;
  onUpdateCategory: (
    key: EvaluationCategoryKey,
    payload: {
      founderScore: number | null;
      writtenEvidence: string;
      indicators: IndicatorScore[];
    }
  ) => void;
  onAddPrivateNote: (payload: Omit<PrivateFounderNote, 'id' | 'createdAt'>) => void;
  onDeletePrivateNote: (noteId: string) => void;
}

function scoreLabel(score: number): string {
  if (score >= 85) return 'Excellent';
  if (score >= 70) return 'Good';
  if (score >= 55) return 'Needs Improvement';
  return 'Poor / Risk';
}

export const PerformanceEvaluationView: React.FC<Props> = ({
  state,
  metrics,
  role,
  isDark,
  onUpdateCategory,
  onAddPrivateNote,
  onDeletePrivateNote,
}) => {
  const t = getErpTheme(isDark);
  const [expandedKey, setExpandedKey] = useState<EvaluationCategoryKey | null>(null);
  const [savedBanner, setSavedBanner] = useState<string | null>(null);

  const [drafts, setDrafts] = useState<
    Record<
      EvaluationCategoryKey,
      {
        founderScore: number;
        hasFounderScore: boolean;
        writtenEvidence: string;
        indicators: IndicatorScore[];
      }
    >
  >(() => {
    const build = (key: EvaluationCategoryKey, fallbackAuto: number) => ({
      founderScore:
        typeof state.evaluations[key].founderScore === 'number'
          ? state.evaluations[key].founderScore
          : fallbackAuto,
      hasFounderScore: typeof state.evaluations[key].founderScore === 'number',
      writtenEvidence: state.evaluations[key].writtenEvidence || '',
      indicators: state.evaluations[key].indicators || [],
    });
    return {
      commitment: build(
        'commitment',
        metrics.categories.find((c) => c.key === 'commitment')?.systemScore ?? 75
      ),
      execution: build(
        'execution',
        metrics.categories.find((c) => c.key === 'execution')?.systemScore ?? 75
      ),
      sales: build(
        'sales',
        metrics.categories.find((c) => c.key === 'sales')?.systemScore ?? 75
      ),
      financial: build(
        'financial',
        metrics.categories.find((c) => c.key === 'financial')?.systemScore ?? 75
      ),
      teamwork: build(
        'teamwork',
        metrics.categories.find((c) => c.key === 'teamwork')?.systemScore ?? 75
      ),
    };
  });

  // Private Notes
  const [noteCategory, setNoteCategory] = useState<EvaluationCategoryKey | 'general'>('general');
  const [noteSentiment, setNoteSentiment] = useState<'positive' | 'watch' | 'risk'>('watch');
  const [noteText, setNoteText] = useState('');

  const saveCategory = (key: EvaluationCategoryKey, title: string) => {
    const d = drafts[key];
    onUpdateCategory(key, {
      founderScore: d.founderScore,
      writtenEvidence: d.writtenEvidence.trim(),
      indicators: d.indicators,
    });
    setSavedBanner(`Saved score & notes for "${title}".`);
    setTimeout(() => setSavedBanner(null), 3000);
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteText.trim() || role !== 'founder') return;
    onAddPrivateNote({
      dayNumber: metrics.evaluationDay,
      category: noteCategory,
      sentiment: noteSentiment,
      note: noteText.trim(),
    });
    setNoteText('');
  };

  return (
    <div className="space-y-6">
      {/* Overall Header */}
      <div className={`p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${t.card}`}>
        <div>
          <h2 className={`font-heading text-lg font-bold flex items-center gap-2 ${t.heading}`}>
            <Award className={`w-5 h-5 ${t.accentText}`} />
            Partner Scorecard (5 Areas = 100%)
          </h2>
          <p className={`text-sm mt-1 ${t.muted}`}>
            Use the sliders below to rate each area based on real work and written proof.
          </p>
        </div>

        <div className="text-left sm:text-right shrink-0">
          <div className={`text-xs font-semibold ${t.muted}`}>Total Score</div>
          <div className={`font-heading text-3xl font-black ${t.accentText}`}>
            {metrics.overallScore} <span className="text-sm font-normal opacity-70">/ 100</span>
          </div>
          <div className={`text-xs font-bold ${t.heading}`}>{metrics.readinessBand}</div>
        </div>
      </div>

      {savedBanner && (
        <div className="px-4 py-3 rounded-xl bg-emerald-500/15 text-emerald-500 text-sm font-bold">
          {savedBanner}
        </div>
      )}

      {/* 5 Clean Category Cards */}
      <div className="space-y-4">
        {metrics.categories.map((cat) => {
          const d = drafts[cat.key];
          const isExpanded = expandedKey === cat.key;
          const displayVal = role === 'founder' ? d.founderScore : cat.effectiveScore;

          return (
            <div key={cat.key} className={`p-5 sm:p-6 space-y-4 ${t.card}`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className={`font-heading text-base font-bold ${t.heading}`}>
                      {cat.title}
                    </h3>
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${t.tagBadge}`}>
                      {cat.weight}% weight
                    </span>
                  </div>
                  <p className={`text-xs mt-1 ${t.muted}`}>
                    Suggested by system data: <strong>{cat.systemScore}/100</strong>
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <div className={`font-heading text-2xl font-bold ${t.accentText}`}>
                      {displayVal} <span className={`text-xs font-normal ${t.muted}`}>/ 100</span>
                    </div>
                    <div className={`text-xs font-semibold ${t.muted}`}>
                      {scoreLabel(displayVal)}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setExpandedKey(isExpanded ? null : cat.key)}
                    className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1 ${t.pillInactive}`}
                  >
                    <span>{isExpanded ? 'Hide Details' : 'See Data'}</span>
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Simple Slider & Evidence Box */}
              {role === 'founder' ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-4">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={d.founderScore}
                      onChange={(e) =>
                        setDrafts((prev) => ({
                          ...prev,
                          [cat.key]: {
                            ...prev[cat.key],
                            founderScore: Number(e.target.value),
                            hasFounderScore: true,
                          },
                        }))
                      }
                      className="flex-1 accent-[#00629B] cursor-pointer"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setDrafts((prev) => ({
                          ...prev,
                          [cat.key]: {
                            ...prev[cat.key],
                            founderScore: cat.systemScore,
                            hasFounderScore: true,
                          },
                        }))
                      }
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold shrink-0 flex items-center gap-1 ${t.pillInactive}`}
                    >
                      <Sparkles className="w-3.5 h-3.5" /> Use Auto ({cat.systemScore})
                    </button>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <input
                      type="text"
                      value={d.writtenEvidence}
                      onChange={(e) =>
                        setDrafts((prev) => ({
                          ...prev,
                          [cat.key]: { ...prev[cat.key], writtenEvidence: e.target.value },
                        }))
                      }
                      placeholder="Write short proof / reason for this score..."
                      className={`flex-1 px-3.5 py-2.5 rounded-xl text-sm ${t.input}`}
                    />
                    <button
                      type="button"
                      onClick={() => saveCategory(cat.key, cat.title)}
                      className={`px-5 py-2.5 rounded-xl text-sm flex items-center justify-center gap-1.5 shrink-0 ${t.primaryBtn}`}
                    >
                      <Save className="w-4 h-4" /> Save Score
                    </button>
                  </div>
                </div>
              ) : (
                <div className={`p-3.5 rounded-xl text-sm flex items-center justify-between gap-3 ${isDark ? 'bg-white/[0.04]' : 'bg-[#F3F8FC]'}`}>
                  <span className={t.muted}>
                    <strong className={t.heading}>Founder Feedback:</strong>{' '}
                    {cat.writtenEvidence || 'Not reviewed yet.'}
                  </span>
                  <span className={`text-xs flex items-center gap-1 shrink-0 ${t.muted}`}>
                    <Lock className="w-3.5 h-3.5" /> Read-only
                  </span>
                </div>
              )}

              {/* Expandable Sub-indicators */}
              {isExpanded && (
                <div className={`pt-4 border-t grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 ${t.borderSubtle}`}>
                  {cat.indicatorMetrics.map((ind) => (
                    <div
                      key={ind.key}
                      className={`p-3 rounded-xl border text-xs ${
                        isDark ? 'bg-[#0B0B0D] border-white/10' : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      <div className={`font-bold ${t.heading}`}>{ind.label}</div>
                      <div className={`mt-1 ${t.muted}`}>{ind.systemSignal}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Private Founder Journal (Hidden from Partner) */}
      {role === 'founder' && (
        <div className={`p-5 sm:p-6 space-y-4 ${t.card}`}>
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className={`font-heading text-base font-bold flex items-center gap-2 ${t.heading}`}>
                <EyeOff className={`w-4 h-4 ${t.accentText}`} />
                Private Founder Journal (Only You Can See This)
              </h3>
              <p className={`text-xs mt-0.5 ${t.muted}`}>
                Keep confidential notes on character, honesty, and trust. Hidden from the Proposed Partner.
              </p>
            </div>
          </div>

          <form onSubmit={handleAddNote} className="flex flex-col sm:flex-row gap-2.5">
            <select
              value={noteCategory}
              onChange={(e) =>
                setNoteCategory(e.target.value as EvaluationCategoryKey | 'general')
              }
              className={`px-3 py-2.5 rounded-xl text-xs ${t.input}`}
            >
              <option value="general">General</option>
              <option value="commitment">Commitment</option>
              <option value="execution">Execution</option>
              <option value="sales">Sales</option>
              <option value="financial">Money & Stock</option>
              <option value="teamwork">Trust & Teamwork</option>
            </select>
            <select
              value={noteSentiment}
              onChange={(e) =>
                setNoteSentiment(e.target.value as 'positive' | 'watch' | 'risk')
              }
              className={`px-3 py-2.5 rounded-xl text-xs ${t.input}`}
            >
              <option value="positive">Good Sign</option>
              <option value="watch">Keep Watching</option>
              <option value="risk">Warning / Risk</option>
            </select>
            <input
              type="text"
              required
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              placeholder="Write a private observation..."
              className={`flex-1 px-3.5 py-2.5 rounded-xl text-sm ${t.input}`}
            />
            <button type="submit" className={`px-5 py-2.5 rounded-xl text-xs flex items-center gap-1 ${t.primaryBtn}`}>
              <Plus className="w-4 h-4" /> Add Note
            </button>
          </form>

          <div className="space-y-2">
            {state.privateNotes.map((note) => (
              <div
                key={note.id}
                className={`p-3.5 rounded-xl border flex items-start justify-between gap-3 ${
                  isDark ? 'bg-[#0B0B0D] border-white/10' : 'bg-[#F3F8FC] border-[#00629B]/10'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2 text-xs mb-1">
                    <span className={`font-bold ${t.heading}`}>Day {note.dayNumber}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                        note.sentiment === 'positive'
                          ? 'bg-emerald-500/15 text-emerald-500'
                          : note.sentiment === 'risk'
                          ? 'bg-rose-500/15 text-rose-500'
                          : 'bg-amber-500/15 text-amber-500'
                      }`}
                    >
                      {note.sentiment === 'positive'
                        ? 'Good Sign'
                        : note.sentiment === 'risk'
                        ? 'Warning'
                        : 'Watch'}
                    </span>
                  </div>
                  <p className={`text-sm ${t.heading}`}>{note.note}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onDeletePrivateNote(note.id)}
                  className={`p-2 rounded-xl ${
                    isDark ? 'hover:bg-rose-500/20 text-rose-400' : 'hover:bg-rose-50 text-rose-600'
                  }`}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
