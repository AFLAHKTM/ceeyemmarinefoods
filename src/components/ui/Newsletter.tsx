'use client';

import React, { useState } from 'react';
import { Mail, Check, ArrowRight, Sparkles } from 'lucide-react';
import { MaskedText } from '../motion/MaskedText';
import { RollingText } from '../motion/RollingText';
import { pushToRealtimeDb } from '../../lib/firebase';

export const Newsletter: React.FC = () => {
  const [submission, setSubmission] = useState<'idle' | 'saving' | 'error'>('idle');
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submission === 'saving') return;
    if (email) {
      setSubmission('saving');
      const result = await pushToRealtimeDb('storefront/newsletter', { email });
      setSubmission(result.ok ? 'idle' : 'error');
      if (!result.ok) return;
      setIsSubscribed(true);
    }
  };

  return (
    <section className="py-20 bg-bucks-dark relative overflow-hidden border-t border-bucks-cream/15">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-bucks-card border border-bucks-cream/15 text-bucks-orange font-mono text-xs font-bold uppercase tracking-widest mb-4">
          <Sparkles className="w-3.5 h-3.5 text-bucks-orange" />
          [ CULINARY DISPATCHES ]
        </div>

        <MaskedText
          tag="h2"
          text="STAY IN THE CURRENT."
          charByChar
          delay={0.1}
          highlightWords={['CURRENT.']}
          highlightClass="not-italic font-bold text-bucks-orange"
          className="font-serif italic font-normal text-3xl sm:text-5xl lg:text-6xl text-bucks-cream tracking-tight uppercase"
        />

        <p className="text-bucks-cream/70 text-xs sm:text-sm mt-4 font-mono leading-relaxed max-w-xl mx-auto">
          Recipes, new catches, seafood preparation tips and small-batch updates from Ceeyem Marine Foods. Join our culinary circle and receive 10% off your first cold catch tote.
        </p>

        <div className="mt-8 max-w-md mx-auto">
          {submission === 'error' && (
            <p role="alert" className="mb-2 text-sm text-amber-200">Could not save your subscription. Check your email and try again.</p>
          )}
          {!isSubscribed ? (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 font-mono">
              <div className="relative flex-1">
                <Mail className="w-4 h-4 text-bucks-cream/40 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  required
                  type="email"
                  placeholder="YOUR EMAIL"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-11 pr-4 py-4 rounded-full bg-bucks-card border border-bucks-cream/20 text-xs uppercase tracking-wider text-bucks-cream placeholder-bucks-cream/40 focus:outline-none focus:border-bucks-orange"
                />
              </div>

              <button
                type="submit"
                disabled={submission === 'saving'}
                aria-busy={submission === 'saving'}
                className="group px-8 py-4 rounded-full bg-bucks-orange hover:bg-bucks-cream hover:text-bucks-dark text-bucks-dark font-mono font-bold text-xs uppercase tracking-widest transition-all shadow-2xl active:scale-95 flex items-center justify-center gap-2"
              >
                {submission === 'saving' ? 'SAVING…' : <RollingText text="JOIN CEEYEM" />}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          ) : (
            <div className="p-4 rounded-2xl bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 text-xs flex items-center justify-center gap-2 font-mono">
              <Check className="w-4 h-4" />
              <span>You’re subscribed with {email}.</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
