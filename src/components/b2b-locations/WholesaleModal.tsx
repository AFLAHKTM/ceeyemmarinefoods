'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Building2, CheckCircle2, Send, Phone, Mail, FileText } from 'lucide-react';
import { useUI } from '../../context/UIContext';
import { RollingText } from '../motion/RollingText';
import { pushToRealtimeDb } from '../../lib/firebase';

export const WholesaleModal: React.FC = () => {
  const { isWholesaleOpen, setIsWholesaleOpen } = useUI();
  const [submission, setSubmission] = useState<'idle' | 'saving' | 'error'>('idle');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    businessName: '',
    contactName: '',
    email: '',
    phone: '',
    businessType: 'Restaurant',
    estimatedMonthlyKg: '50-100 kg',
    city: '',
    notes: '',
  });

  useEffect(() => {
    if (isWholesaleOpen) {
      document.body.style.overflow = 'hidden';
      setIsSubmitted(false);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isWholesaleOpen]);

  if (!isWholesaleOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submission === 'saving') return;
    setSubmission('saving');
    const result = await pushToRealtimeDb('storefront/wholesale_inquiries', { ...formData });
    setSubmission(result.ok ? 'idle' : 'error');
    if (!result.ok) return;
    setIsSubmitted(true);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[140] flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsWholesaleOpen(false)}
          className="fixed inset-0 bg-bucks-dark/85 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-2xl bg-bucks-dark border border-bucks-cream/20 rounded-3xl shadow-2xl overflow-hidden z-10 p-6 sm:p-10 text-bucks-cream"
        >
          {/* Close button */}
          <button
            onClick={() => setIsWholesaleOpen(false)}
            aria-label="Close modal"
            className="absolute top-5 right-5 p-2.5 rounded-full bg-bucks-card border border-bucks-cream/20 text-bucks-cream/70 hover:text-white hover:bg-bucks-orange transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {!isSubmitted ? (
            <div>
              <div className="flex items-center gap-3 mb-2 font-mono">
                <div className="w-10 h-10 rounded-xl bg-bucks-card border border-bucks-cream/20 text-bucks-orange flex items-center justify-center">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-bucks-orange font-bold uppercase tracking-widest">
                    [ CEEYEM FOODSERVICE DIVISION ]
                  </span>
                  <h2 className="font-serif font-black text-2xl text-bucks-cream uppercase tracking-tight">
                    WHOLESALE PARTNERSHIP
                  </h2>
                </div>
              </div>

              <p className="text-xs text-bucks-cream/70 font-mono mt-2 mb-6">
                Direct dock-to-kitchen cold chain supply for luxury hotels, fine dining restaurants, catering groups, and supermarket chains.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-bucks-cream/80 mb-1">
                      Business / Restaurant Name *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Coastal Bistro & Bar"
                      value={formData.businessName}
                      onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-bucks-card border border-bucks-cream/20 text-bucks-cream placeholder-bucks-cream/40 focus:outline-none focus:border-bucks-orange"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-bucks-cream/80 mb-1">
                      Contact Person & Title *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Chef Sanjay (Head Chef)"
                      value={formData.contactName}
                      onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-bucks-card border border-bucks-cream/20 text-bucks-cream placeholder-bucks-cream/40 focus:outline-none focus:border-bucks-orange"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-bucks-cream/80 mb-1">
                      Official Email *
                    </label>
                    <input
                      required
                      type="email"
                      placeholder="procurement@restaurant.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-bucks-card border border-bucks-cream/20 text-bucks-cream placeholder-bucks-cream/40 focus:outline-none focus:border-bucks-orange"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-bucks-cream/80 mb-1">
                      Phone / Mobile *
                    </label>
                    <input
                      required
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-bucks-card border border-bucks-cream/20 text-bucks-cream placeholder-bucks-cream/40 focus:outline-none focus:border-bucks-orange"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-bucks-cream/80 mb-1">
                      Business Category
                    </label>
                    <select
                      value={formData.businessType}
                      onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-bucks-card border border-bucks-cream/20 text-bucks-cream focus:outline-none focus:border-bucks-orange"
                    >
                      <option value="Restaurant">Restaurant / Bistro</option>
                      <option value="Hotel">Hotel / Resort</option>
                      <option value="CloudKitchen">Cloud Kitchen Chain</option>
                      <option value="Supermarket">Supermarket / Retailer</option>
                      <option value="Catering">Catering / Events</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-bucks-cream/80 mb-1">
                      Monthly Volume Est.
                    </label>
                    <select
                      value={formData.estimatedMonthlyKg}
                      onChange={(e) => setFormData({ ...formData, estimatedMonthlyKg: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-bucks-card border border-bucks-cream/20 text-bucks-cream focus:outline-none focus:border-bucks-orange"
                    >
                      <option value="25-50 kg">25 - 50 kg</option>
                      <option value="50-100 kg">50 - 100 kg</option>
                      <option value="100-300 kg">100 - 300 kg</option>
                      <option value="300+ kg">300+ kg Bulk Grade</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-bucks-cream/80 mb-1">
                      City / Location *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Mumbai"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-bucks-card border border-bucks-cream/20 text-bucks-cream placeholder-bucks-cream/40 focus:outline-none focus:border-bucks-orange"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-bucks-cream/80 mb-1">
                    Specific Seafood Cuts / Frequency Requirements
                  </label>
                  <textarea
                    rows={3}
                    placeholder="e.g. Bi-weekly King Seer steaks (40kg) and deveined Tiger prawns (20kg) with cold certificate."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-bucks-card border border-bucks-cream/20 text-bucks-cream placeholder-bucks-cream/40 focus:outline-none focus:border-bucks-orange"
                  />
                </div>

                <div className="pt-2">
                  {submission === 'error' && (
                    <p role="alert" className="mb-2 text-sm text-amber-200">Could not save your enquiry. Check your details and try again.</p>
                  )}
                  <button
                    type="submit"
                    disabled={submission === 'saving'}
                    aria-busy={submission === 'saving'}
                    className="w-full py-4 rounded-full bg-bucks-orange hover:bg-bucks-cream hover:text-bucks-dark text-bucks-dark font-mono font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-2xl transition-all active:scale-98"
                  >
                    <Send className="w-4 h-4" />
                    {submission === 'saving' ? 'SAVING…' : <RollingText text="SUBMIT WHOLESALE APPLICATION" />}
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <div className="text-center py-10 space-y-4 font-mono">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-serif font-black text-2xl text-bucks-cream uppercase tracking-tight">
                INQUIRY RECEIVED
              </h3>
              <p className="text-xs text-bucks-cream/70 max-w-md mx-auto leading-relaxed font-sans">
                Thank you, {formData.contactName || 'Partner'}! Our B2B Foodservice Key Account Manager for {formData.city || 'your region'} will contact you within 4 business hours with our institutional price book and cold delivery schedule.
              </p>
              <div className="pt-4">
                <button
                  onClick={() => setIsWholesaleOpen(false)}
                  className="px-6 py-3 rounded-full bg-bucks-card border border-bucks-cream/20 text-bucks-cream font-bold text-xs uppercase tracking-widest hover:bg-bucks-orange hover:text-bucks-dark transition-colors"
                >
                  <RollingText text="CLOSE WINDOW" />
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
