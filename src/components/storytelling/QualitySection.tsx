'use client';

import React from 'react';
import { Check, ShieldCheck, ThermometerSnowflake, Droplets, Box } from 'lucide-react';
import { MaskedText } from '../motion/MaskedText';

const STAGES = [
  {
    step: '01',
    title: 'THE DOCK SELECTION',
    subtitle: 'Direct day-boat inspection',
    description: 'We partner directly with artisanal day-boat fishers of Kerala. Every catch is hand-graded on the dock for clear obsidian eyes, bright crimson gills, and firm muscle resilience before acceptance.',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80',
    icon: ShieldCheck,
    highlight: 'HACCP Export Certified',
  },
  {
    step: '02',
    title: 'OZONE PURIFICATION',
    subtitle: '4°C surgical clean environment',
    description: 'Scaled, gutted, and rinsed with triple-filtered ozonated sea-brine within 90 minutes. Zero ammonia, zero formalin, zero artificial water glazing. Pure natural seafood.',
    image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=800&q=80',
    icon: Droplets,
    highlight: '100% Chemical Free',
  },
  {
    step: '03',
    title: 'CRYO-LOCKED -40°C',
    subtitle: 'Micro-crystal flash freezing',
    description: 'Individually vacuum-skin packed to eliminate oxidation. Blast-frozen at -40°C, locking the moisture inside the cellular membrane so zero juice is lost upon thawing.',
    image: 'https://images.unsplash.com/photo-1559742811-822873691df8?auto=format&fit=crop&w=800&q=80',
    icon: Box,
    highlight: 'Cellular Sweetness Locked',
  },
  {
    step: '04',
    title: 'UNBROKEN -18°C COLD',
    subtitle: 'Dock to doorstep temperature log',
    description: 'Dispatched in insulated thermal boxes packed with sub-zero eutectic gel packs. Continuous digital temperature logging ensures -18°C right up to your kitchen table.',
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80',
    icon: ThermometerSnowflake,
    highlight: 'Strict Cold-Chain Assured',
  },
];

export const QualitySection: React.FC = () => {
  return (
    <section id="quality-section" className="py-24 bg-bucks-dark text-bucks-cream relative overflow-hidden border-t border-bucks-cream/10 select-none">
      <div className="absolute inset-0 bucks-dot-grid opacity-25 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:pl-16">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-bucks-cream/20 text-bucks-cream text-[11px] font-mono font-bold uppercase tracking-widest mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-bucks-orange" />
            <span>STANDARDS & PROCESS</span>
          </div>
          <MaskedText
            tag="h2"
            text="REAL SEAFOOD. ZERO BULL."
            charByChar
            delay={0.1}
            highlightWords={['BULL.']}
            highlightClass="text-bucks-orange"
            className="font-serif font-black text-4xl sm:text-6xl text-bucks-cream tracking-tight uppercase leading-[0.95]"
          />
          <p className="text-bucks-cream/70 text-xs sm:text-sm mt-4 font-mono uppercase tracking-wide leading-relaxed">
            NO AMMONIA. NO FORMALIN. NO FRESHWATER GLAZING TRICKS. JUST OCEAN-FRESH PROTEIN PRESERVED WITH SURGICAL HYGIENE.
          </p>
        </div>

        {/* 4 Stage Obsidian Black & Gold Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {STAGES.map((stage) => {
            const Icon = stage.icon;
            return (
              <div
                key={stage.step}
                className="group relative flex flex-col bg-bucks-card text-bucks-cream rounded-3xl p-6 shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-bucks-orange/25 hover:border-bucks-orange/60 justify-between"
              >
                <div>
                  {/* Top Row: Number & Icon */}
                  <div className="flex items-center justify-between pb-4 border-b border-bucks-cream/10">
                    <span className="font-serif font-black text-3xl text-bucks-orange">
                      {stage.step}
                    </span>
                    <div className="w-9 h-9 rounded-full border border-bucks-orange/35 flex items-center justify-center text-bucks-orange">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Card Image Thumbnail */}
                  <div className="relative aspect-[16/10] my-4 overflow-hidden rounded-2xl bg-bucks-dark/70 border border-bucks-cream/10">
                    <div
                      className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-108"
                      style={{ backgroundImage: `url(${stage.image})` }}
                    />
                  </div>

                  <h3 className="font-serif font-black text-xl text-bucks-cream uppercase tracking-tight leading-tight group-hover:text-bucks-orange transition-colors">
                    {stage.title}
                  </h3>
                  <p className="text-[11px] font-mono text-bucks-orange font-bold uppercase mt-1">
                    {stage.subtitle}
                  </p>
                  <p className="text-xs font-mono text-bucks-cream/70 mt-3 leading-relaxed">
                    {stage.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-bucks-cream/10 flex items-center gap-2 text-[10px] font-mono font-bold text-bucks-cream uppercase">
                  <div className="w-4 h-4 rounded-full bg-bucks-orange text-bucks-dark flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5 text-bucks-dark" />
                  </div>
                  <span>{stage.highlight}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
