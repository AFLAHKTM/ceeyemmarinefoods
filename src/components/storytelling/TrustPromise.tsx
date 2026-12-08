'use client';

import React from 'react';
import { ShieldCheck, ThermometerSnowflake, Sparkles, Check, Fish, Droplets, RefreshCw, HeartHandshake } from 'lucide-react';
import { MaskedText } from '../motion/MaskedText';

const PROMISES = [
  {
    title: 'Premium Quality',
    desc: 'Only Grade-A wild and certified aquaculture catches make our cut. Zero compromise on flavor, marbling, or firmness.',
    metric: 'Top 5%',
    tag: 'Strict Sorting',
    icon: Sparkles,
  },
  {
    title: 'Hygienic Processing',
    desc: 'Ozonated chilled water rinse and descaling inside surgically clean 4°C rooms. Zero chemical additives or formalin.',
    metric: '100% Ozone',
    tag: 'No Chemicals',
    icon: Droplets,
  },
  {
    title: 'Carefully Selected Seafood',
    desc: 'Partnering exclusively with traditional day-boat fishers who respect ocean seasons, size limits, and breeding cycles.',
    metric: 'Day-Boat',
    tag: 'Sustainable',
    icon: Fish,
  },
  {
    title: 'Secure Packaging',
    desc: 'Multi-layer vacuum-skin packs prevent oxidation, freezer burn, and dehydration while locking in oceanic flavor.',
    metric: 'Skin-Pouched',
    tag: 'Leak-Proof',
    icon: ShieldCheck,
  },
  {
    title: 'Reliable Cold Chain',
    desc: 'Continuous -18°C temperature control through refrigerated transport and eutectic ice packs right up to your doorstep.',
    metric: '-18°C Stable',
    tag: 'Active Monitoring',
    icon: ThermometerSnowflake,
  },
  {
    title: 'Quality Controlled',
    desc: 'Every batch undergoes microbiological inspection and sensory testing by certified marine food scientists.',
    metric: 'HACCP & ISO',
    tag: 'Lab Certified',
    icon: ShieldCheck,
  },
  {
    title: 'Fresh Taste',
    desc: 'Flash-freezing at -40°C crystallizes water molecules instantaneously without bursting cell membranes.',
    metric: 'Peak Taste',
    tag: 'Cellular Lock',
    icon: Sparkles,
  },
  {
    title: 'Customer Satisfaction',
    desc: 'If your seafood does not arrive impeccably chilled and fragrant, we will replace your order immediately without hassle.',
    metric: '100% Fresh',
    tag: 'Money-Back Guarantee',
    icon: HeartHandshake,
  },
];

export const TrustPromise: React.FC = () => {
  return (
    <section className="py-24 bg-bucks-dark relative overflow-hidden border-t border-bucks-cream/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-bucks-card border border-bucks-cream/15 text-bucks-orange font-mono text-xs font-bold uppercase tracking-widest mb-4">
            <ShieldCheck className="w-3.5 h-3.5 text-bucks-orange" />
            [ THE CEEYME PLEDGE ]
          </div>
          <MaskedText
            tag="h2"
            text="WE TAKE SEAFOOD SERIOUSLY."
            charByChar
            delay={0.1}
            highlightWords={['SERIOUSLY.']}
            highlightClass="not-italic font-bold text-bucks-orange"
            className="font-serif italic font-normal text-3xl sm:text-5xl lg:text-6xl text-bucks-cream tracking-tight uppercase"
          />
          <p className="text-bucks-cream/70 text-xs sm:text-sm mt-4 font-mono leading-relaxed">
            Our 8-point quality benchmark ensures complete integrity across our harvest, cold logistics, and consumer experience.
          </p>
        </div>

        {/* 8 Sophisticated Visual Modules */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PROMISES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="group relative p-6 rounded-2xl bg-bucks-card border border-bucks-cream/15 hover:border-bucks-cream/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-bucks-dark border border-bucks-cream/20 text-bucks-orange flex items-center justify-center group-hover:scale-110 transition-all">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-bucks-dark text-bucks-cream/70 border border-bucks-cream/10">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="font-serif font-bold text-base text-bucks-cream uppercase tracking-tight">
                    {item.title}
                  </h3>

                  <p className="text-xs text-bucks-cream/70 font-sans mt-2 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-bucks-cream/10 flex items-center justify-between text-xs font-mono">
                  <span className="text-bucks-cream/50 text-[11px]">Benchmark:</span>
                  <span className="font-bold text-bucks-orange text-xs">
                    {item.metric}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
