'use client';

import React from 'react';
import { Building2, ShieldCheck, ThermometerSnowflake, FileCheck, ArrowRight, Truck, Clock, Sparkles } from 'lucide-react';
import { useUI } from '../../context/UIContext';
import { WholesaleModal } from './WholesaleModal';
import { MaskedText } from '../motion/MaskedText';
import { RollingText } from '../motion/RollingText';

const TARGET_SECTORS = [
  'Fine Dining Restaurants',
  '5-Star Luxury Hotels',
  'Coastal Beach Resorts',
  'Gourmet Supermarkets',
  'Seafood Specialty Retailers',
  'High-Volume Caterers',
  'Multi-Brand Cloud Kitchens',
  'Corporate Hospitality',
];

export const WholesaleSection: React.FC = () => {
  const { setIsWholesaleOpen } = useUI();

  return (
    <section id="wholesale-section" className="py-24 bg-bucks-dark relative overflow-hidden border-t border-bucks-cream/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Info (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-bucks-card border border-bucks-cream/15 text-bucks-orange font-mono text-xs font-bold uppercase tracking-widest">
              <Building2 className="w-3.5 h-3.5 text-bucks-orange" />
              [ B2B & FOODSERVICE DIVISION ]
            </div>

            <MaskedText
              tag="h2"
              text="BUILT FOR COMMERCE."
              charByChar
              delay={0.1}
              highlightWords={['COMMERCE.']}
              highlightClass="not-italic font-bold text-bucks-orange"
              className="font-serif italic font-normal text-3xl sm:text-5xl lg:text-6xl text-bucks-cream tracking-tight uppercase leading-none"
            />

            <p className="text-bucks-cream/70 text-sm sm:text-base font-sans leading-relaxed max-w-xl">
              "Reliable marine-food supply for culinary programs that demand uncompromising quality."
              Eliminate supply chain instability, volatile harbour grading, and fragmented cold transit. Ceeyme delivers standardized, HACCP-certified, export-grade seafood tailored to your kitchen’s exact portion specifications.
            </p>

            {/* Target Sectors Grid */}
            <div className="pt-2 font-mono">
              <span className="text-xs font-bold uppercase tracking-wider text-bucks-cream/60 block mb-3">
                SERVING LEADING FOODSERVICE PARTNERS:
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {TARGET_SECTORS.map((sector, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-xl bg-bucks-card border border-bucks-cream/15 text-[11px] font-medium text-bucks-cream/80 flex items-center gap-1.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-bucks-orange shrink-0" />
                    <span className="truncate">{sector}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="pt-4 flex flex-col sm:flex-row gap-4 font-mono">
              <button
                onClick={() => setIsWholesaleOpen(true)}
                className="group px-8 py-4 rounded-full bg-bucks-orange hover:bg-bucks-cream hover:text-bucks-dark text-bucks-dark font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-2xl transition-all active:scale-98"
              >
                <RollingText text="BECOME A PARTNER" />
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => setIsWholesaleOpen(true)}
                className="px-6 py-4 rounded-full bg-bucks-card hover:bg-bucks-dark border border-bucks-cream/20 text-bucks-cream font-bold text-xs uppercase tracking-widest transition-colors"
              >
                REQUEST CATALOGUE
              </button>
            </div>
          </div>

          {/* Right Highlights Cards (5 cols) */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono">
            <div className="p-6 rounded-2xl bg-bucks-card border border-bucks-cream/15 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-bucks-dark text-bucks-orange flex items-center justify-center border border-bucks-cream/20">
                <Truck className="w-5 h-5" />
              </div>
              <h3 className="font-serif font-bold text-sm text-bucks-cream uppercase">
                Reefer Fleet Logistics
              </h3>
              <p className="text-xs text-bucks-cream/60 leading-relaxed font-sans">
                Dedicated temperature-controlled transport maintaining sub-zero degrees with active telematics.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-bucks-card border border-bucks-cream/15 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-bucks-dark text-bucks-orange flex items-center justify-center border border-bucks-cream/20">
                <FileCheck className="w-5 h-5" />
              </div>
              <h3 className="font-serif font-bold text-sm text-bucks-cream uppercase">
                Batch Lab Clearance
              </h3>
              <p className="text-xs text-bucks-cream/60 leading-relaxed font-sans">
                Microbiology lab clearance reports, histamine tests, and formal COA with every commercial shipment.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-bucks-card border border-bucks-cream/15 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-bucks-dark text-emerald-400 flex items-center justify-center border border-bucks-cream/20">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="font-serif font-bold text-sm text-bucks-cream uppercase">
                Pre-Dawn Dispatch
              </h3>
              <p className="text-xs text-bucks-cream/60 leading-relaxed font-sans">
                Pre-dawn delivery slots before kitchen mise-en-place begins (5:30 AM - 8:30 AM).
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-bucks-card border border-bucks-cream/15 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-bucks-dark text-bucks-orange flex items-center justify-center border border-bucks-cream/20">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-serif font-bold text-sm text-bucks-cream uppercase">
                Custom Yield & Specs
              </h3>
              <p className="text-xs text-bucks-cream/60 leading-relaxed font-sans">
                Center-cut steaks, pin-bone out fillets, or peeled & deveined tail-on specs per chef recipes.
              </p>
            </div>
          </div>
        </div>
      </div>

      <WholesaleModal />
    </section>
  );
};
