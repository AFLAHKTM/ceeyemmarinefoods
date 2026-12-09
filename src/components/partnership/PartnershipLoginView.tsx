'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Shield,
  User,
  Lock,
  ArrowRight,
  Sun,
  Moon,
  ArrowLeft,
  Anchor,
  Eye,
  EyeOff,
} from 'lucide-react';
import { EvaluationConfig } from '../../types/partnership';
import { getErpTheme } from '../erp/erpTheme';
import { CeeyemBrandBadge } from '../erp/ErpPortal';

interface Props {
  mode?: 'founder' | 'partner' | 'both';
  config: EvaluationConfig;
  isDark: boolean;
  onToggleTheme: () => void;
  onLoginFounder: (pin: string) => { ok: boolean; error?: string };
  onLoginPartner: (loginId: string, passcode: string) => { ok: boolean; error?: string };
}

export const PartnershipLoginView: React.FC<Props> = ({
  mode = 'both',
  config,
  isDark,
  onToggleTheme,
  onLoginFounder,
  onLoginPartner,
}) => {
  const t = getErpTheme(isDark);

  // Founder Login State
  const [founderPin, setFounderPin] = useState('');
  const [founderError, setFounderError] = useState('');
  const [showFounderPin, setShowFounderPin] = useState(false);

  // Partner Login State
  const [partnerId, setPartnerId] = useState('');
  const [partnerPasscode, setPartnerPasscode] = useState('');
  const [partnerError, setPartnerError] = useState('');
  const [showPartnerPass, setShowPartnerPass] = useState(false);

  const handleFounderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = onLoginFounder(founderPin);
    if (!res.ok) {
      setFounderError(res.error || 'Invalid Founder PIN');
    } else {
      setFounderError('');
    }
  };

  const handlePartnerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = onLoginPartner(partnerId, partnerPasscode);
    if (!res.ok) {
      setPartnerError(res.error || 'Invalid Partner credentials');
    } else {
      setPartnerError('');
    }
  };

  return (
    <div className={`min-h-screen flex flex-col font-sans transition-colors duration-200 ${t.pageBg}`}>
      {/* Top Bar */}
      <header className={`px-4 sm:px-8 py-4 border-b ${t.borderSubtle}`}>
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <CeeyemBrandBadge isDark={isDark} />
            <div className="hidden sm:block">
              <div className={`text-sm font-bold ${t.heading}`}>
                60-Day Partnership Role Decision System
              </div>
              <div className={`text-xs ${t.muted}`}>{config.marketFocus}</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/erp"
              className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 ${t.pillInactive}`}
            >
              <Anchor className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">ERP</span>
            </Link>
            <Link
              href="/"
              className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 ${t.pillInactive}`}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Website</span>
            </Link>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Toggle theme"
              className={`p-2 rounded-xl border ${t.pillInactive}`}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Center Login Area */}
      <main className="flex-1 flex items-center justify-center px-4 py-10">
        <div className={`w-full ${mode === 'both' ? 'max-w-4xl' : 'max-w-md'} space-y-6`}>
          <div className="text-center space-y-2">
            <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${t.tagBadge}`}>
              {mode === 'founder'
                ? 'FOUNDER PORTAL • /founder'
                : mode === 'partner'
                ? 'PARTNER PORTAL • /partner'
                : 'CEEYEM MARINE FOODS • PORTAL ACCESS'}
            </span>
            <h1 className={`font-heading text-2xl sm:text-3xl font-bold ${t.heading}`}>
              {mode === 'founder'
                ? 'Founder / CEO Sign In'
                : mode === 'partner'
                ? 'Proposed Partner Sign In'
                : 'Sign in to Your Workspace'}
            </h1>
            <p className={`text-sm max-w-xl mx-auto ${t.muted}`}>
              {mode === 'founder'
                ? 'Access approvals, task assignment, weighted scoring, private notes, and the final partnership decision.'
                : mode === 'partner'
                ? 'Log in daily to submit your work report, update tasks, record shop visits, and track collections.'
                : 'Separate login for the Founder and the Proposed Partner.'}
            </p>
          </div>

          <div
            className={`grid grid-cols-1 ${
              mode === 'both' ? 'md:grid-cols-2' : ''
            } gap-6`}
          >
            {/* 1. Founder / CEO Login */}
            {(mode === 'both' || mode === 'founder') && (
            <form
              onSubmit={handleFounderSubmit}
              className={`p-6 sm:p-7 space-y-5 border-2 ${
                isDark
                  ? 'bg-[#141519] border-[#E2B866]/35 rounded-2xl shadow-xl'
                  : 'bg-white border-[#00629B]/25 rounded-2xl shadow-lg'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className={t.iconBadge}>
                    <Shield className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className={`font-heading text-lg font-bold ${t.heading}`}>
                      Founder / CEO Login
                    </h2>
                    <p className={`text-xs ${t.muted}`}>
                      Full control, approvals, scoring & final decision
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>
                    Founder Account
                  </label>
                  <div
                    className={`px-3.5 py-2.5 rounded-xl text-sm font-semibold border ${
                      isDark
                        ? 'bg-[#0B0B0D] border-white/10 text-[#F5F0E6]'
                        : 'bg-slate-50 border-slate-200 text-[#0B253A]'
                    }`}
                  >
                    {config.founderName}
                  </div>
                </div>

                <div>
                  <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>
                    Founder PIN / Password *
                  </label>
                  <div className="relative">
                    <Lock className={`w-4 h-4 absolute left-3.5 top-3 ${t.muted}`} />
                    <input
                      type={showFounderPin ? 'text' : 'password'}
                      required
                      value={founderPin}
                      onChange={(e) => {
                        setFounderPin(e.target.value);
                        setFounderError('');
                      }}
                      placeholder="Enter Founder PIN"
                      className={`w-full pl-10 pr-10 py-2.5 rounded-xl text-sm font-mono ${t.input}`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowFounderPin((v) => !v)}
                      aria-label="Toggle Founder PIN visibility"
                      className={`absolute right-3 top-2.5 ${t.muted}`}
                    >
                      {showFounderPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>

              {founderError && (
                <p className="text-xs font-bold text-rose-500">{founderError}</p>
              )}

              <button
                type="submit"
                className={`w-full py-3 rounded-xl text-sm flex items-center justify-center gap-2 ${t.primaryBtn}`}
              >
                <span>Sign In as Founder</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className={`text-xs text-center ${t.muted}`}>
                Default PIN: <strong className={t.heading}>2026</strong> (changeable in Settings)
              </p>
            </form>
            )}

            {/* 2. Proposed Partner Login */}
            {(mode === 'both' || mode === 'partner') && (
            <form
              onSubmit={handlePartnerSubmit}
              className={`p-6 sm:p-7 space-y-5 ${t.card}`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      isDark
                        ? 'bg-emerald-500/15 text-emerald-400'
                        : 'bg-emerald-50 text-emerald-700'
                    }`}
                  >
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className={`font-heading text-lg font-bold ${t.heading}`}>
                      Proposed Partner Login
                    </h2>
                    <p className={`text-xs ${t.muted}`}>
                      Daily check-in, tasks, shop visits & collections
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>
                    Partner Login ID or Phone *
                  </label>
                  <input
                    type="text"
                    required
                    value={partnerId}
                    onChange={(e) => {
                      setPartnerId(e.target.value);
                      setPartnerError('');
                    }}
                    placeholder={`e.g., ${config.partnerLoginId || 'partner'}`}
                    className={`w-full px-3.5 py-2.5 rounded-xl text-sm ${t.input}`}
                  />
                </div>

                <div>
                  <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>
                    Partner Passcode *
                  </label>
                  <div className="relative">
                    <Lock className={`w-4 h-4 absolute left-3.5 top-3 ${t.muted}`} />
                    <input
                      type={showPartnerPass ? 'text' : 'password'}
                      required
                      value={partnerPasscode}
                      onChange={(e) => {
                        setPartnerPasscode(e.target.value);
                        setPartnerError('');
                      }}
                      placeholder="Enter Partner Passcode"
                      className={`w-full pl-10 pr-10 py-2.5 rounded-xl text-sm font-mono ${t.input}`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPartnerPass((v) => !v)}
                      aria-label="Toggle Partner Passcode visibility"
                      className={`absolute right-3 top-2.5 ${t.muted}`}
                    >
                      {showPartnerPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>

              {partnerError && (
                <p className="text-xs font-bold text-rose-500">{partnerError}</p>
              )}

              <button
                type="submit"
                className="w-full py-3 rounded-xl text-sm font-bold bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center gap-2 shadow-sm transition-colors"
              >
                <span>Sign In as Partner</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className={`text-xs text-center ${t.muted}`}>
                Default Login ID: <strong className={t.heading}>{config.partnerLoginId || 'partner'}</strong> • Passcode:{' '}
                <strong className={t.heading}>1234</strong>
              </p>
            </form>
            )}
          </div>

          {mode !== 'both' && (
            <div className={`text-center text-xs ${t.muted}`}>
              {mode === 'founder' ? (
                <Link href="/partner" className={`underline font-semibold ${t.accentLink}`}>
                  Proposed Partner? Open Partner Login (/partner) →
                </Link>
              ) : (
                <Link href="/founder" className={`underline font-semibold ${t.accentLink}`}>
                  Founder / CEO? Open Founder Login (/founder) →
                </Link>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
