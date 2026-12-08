'use client';

import React from 'react';
import { ArrowRight, Compass, Waves } from 'lucide-react';
import { MaskedText } from '../motion/MaskedText';

const JOURNEY_STEPS = [
  {
    step: '01',
    name: 'OCEAN',
    tagline: 'Day-boat Wild Catch',
    time: '04:30 AM',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=600&q=80',
    description: 'Harvested in deep coastal currents by certified day-boat fishers.',
  },
  {
    step: '02',
    name: 'SELECTION',
    tagline: 'Harbour Inspection',
    time: '06:15 AM',
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80',
    description: 'Master grading: firm elasticity, natural ocean scent, bright gills.',
  },
  {
    step: '03',
    name: 'PROCESSING',
    tagline: 'Ozone Cold Facility',
    time: '07:45 AM',
    image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=600&q=80',
    description: 'Descaled and degutted in a temperature-controlled 4°C sterile clean room.',
  },
  {
    step: '04',
    name: 'PACKAGING',
    tagline: 'Cryo Blast -40°C',
    time: '09:00 AM',
    image: 'https://images.unsplash.com/photo-1559742811-822873691df8?auto=format&fit=crop&w=600&q=80',
    description: 'Vacuum skin sealed; quick-frozen at -40°C to preserve cellular structure.',
  },
  {
    step: '05',
    name: 'DELIVERY',
    tagline: 'Reefer Cold Fleet',
    time: '01:00 PM',
    image: 'https://images.unsplash.com/photo-1548811579-017cf2a4268b?auto=format&fit=crop&w=600&q=80',
    description: 'Insulated packaging with eutectic gel logs monitored at -18°C.',
  },
  {
    step: '06',
    name: 'YOUR TABLE',
    tagline: 'Gourmet Dining',
    time: '07:00 PM',
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80',
    description: 'Cooks with clean ocean sweetness, luscious flaky texture, and restaurant flavor.',
  },
];

export const FreshnessJourney: React.FC = () => {
  return (
    <section className="py-24 bg-bucks-dark relative overflow-hidden border-t border-bucks-cream/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-bucks-card border border-bucks-cream/15 text-bucks-orange font-mono text-xs font-bold uppercase tracking-widest mb-4">
            <Waves className="w-3.5 h-3.5 text-bucks-orange" />
            [ 24-HOUR COLD CHAIN LOGISTICS ]
          </div>
          <MaskedText
            tag="h2"
            text="FROM SEA TO TABLE."
            charByChar
            delay={0.1}
            highlightWords={['TABLE.']}
            highlightClass="text-bucks-orange not-italic font-bold"
            className="font-serif italic font-normal text-3xl sm:text-5xl lg:text-6xl text-bucks-cream tracking-tight uppercase"
          />
          <p className="text-bucks-cream/70 text-xs sm:text-sm mt-4 font-mono leading-relaxed">
            Follow the 24-hour journey of your seafood from the coastal waters of the Indian Ocean right to your kitchen skillet.
          </p>
        </div>

        {/* 6-Step Visual Journey Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {JOURNEY_STEPS.map((step) => (
            <div
              key={step.step}
              className="group relative flex flex-col bg-bucks-card rounded-2xl border border-bucks-cream/15 hover:border-bucks-cream/40 overflow-hidden transition-all duration-500 shadow-lg"
            >
              {/* Photo */}
              <div className="relative aspect-[4/3] overflow-hidden bg-bucks-dark">
                <div
                  className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${step.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bucks-card via-transparent to-transparent" />

                {/* Time Badge */}
                <div className="absolute top-2 left-2 z-10">
                  <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-bucks-dark/90 text-bucks-cream border border-bucks-cream/20">
                    {step.time}
                  </span>
                </div>

                {/* Step number */}
                <div className="absolute top-2 right-2 z-10 w-6 h-6 rounded-full bg-bucks-orange text-bucks-dark font-mono font-bold text-[10px] flex items-center justify-center">
                  {step.step}
                </div>
              </div>

              {/* Text */}
              <div className="p-4 flex flex-col justify-between flex-1">
                <div>
                  <h3 className="font-serif font-bold text-sm text-bucks-cream uppercase tracking-tight group-hover:text-bucks-orange transition-colors">
                    {step.name}
                  </h3>
                  <p className="text-[10px] font-mono font-bold text-bucks-orange uppercase tracking-wider mt-0.5">
                    {step.tagline}
                  </p>
                  <p className="text-[11px] text-bucks-cream/60 font-sans mt-2 leading-relaxed line-clamp-3">
                    {step.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
