'use client';

import React from 'react';
import { Compass, Waves, Anchor, Sparkles } from 'lucide-react';
import { MaskedText } from '../motion/MaskedText';

const STORY_CHAPTERS = [
  {
    num: '01',
    title: 'THE SEA',
    tagline: 'Our journey begins with the ocean.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80',
    content:
      'The sea is not just our source; it is our heritage. Before first light, along rugged coastal harbors and open pelagic belts, our day-boat fishers read the tide and wind. We harvest with deep reverence for ocean rhythms, selecting only sustainable catches to protect marine ecosystems for generations to come.',
  },
  {
    num: '02',
    title: 'THE SELECTION',
    tagline: 'We choose seafood based on quality, freshness and consistency.',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1000&q=80',
    content:
      'Not all seafood qualifies for Ceeyem. Less than 8% of harbour landings meet our exacting culinary criteria. Our marine biologists and certified master graders inspect eye clarity, gill coloration, natural muscle tension, and scent. If it is not impeccably fresh, it does not earn the Ceeyem seal.',
  },
  {
    num: '03',
    title: 'THE CRAFT',
    tagline: 'Careful handling and hygienic processing preserve what matters.',
    image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=1000&q=80',
    content:
      'Traditional fish markets subject delicate marine proteins to warm air, chlorine, and crushed contaminated ice. At Ceeyem, catch enters an ozonated, cold sterile environment at 4°C within 90 minutes. We de-scale, precision-portion, and freeze with cryogenic speed to lock in pure ocean essence without a single chemical additive.',
  },
  {
    num: '04',
    title: 'THE TABLE',
    tagline: 'Bringing exceptional marine foods to modern kitchens.',
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=1000&q=80',
    content:
      'From sizzling garlic butter prawns to rich, fiery earthen-pot curries, seafood is meant to be an occasion of pure culinary joy. We bridge the gap between deep ocean waters and modern kitchens — offering busy home cooks and fine-dining chefs the purest, most convenient seafood experience on earth.',
  },
];

export const BrandStory: React.FC = () => {
  return (
    <section id="brand-story" className="py-24 bg-bucks-dark relative overflow-hidden border-t border-bucks-cream/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-bucks-card border border-bucks-cream/15 text-bucks-orange font-mono text-xs font-bold uppercase tracking-widest mb-4">
            <Compass className="w-3.5 h-3.5 text-bucks-orange" />
            [ HERITAGE & COLD VISION ]
          </div>
          <MaskedText
            tag="h2"
            text="OUR STORY."
            charByChar
            delay={0.1}
            highlightWords={['STORY.']}
            highlightClass="text-bucks-orange not-italic font-bold"
            className="font-serif italic font-normal text-4xl sm:text-6xl text-bucks-cream tracking-tight uppercase"
          />
          <p className="text-bucks-cream/70 text-xs sm:text-sm mt-4 font-mono leading-relaxed">
            "A premium modern seafood company — fresh from the sea, prepared for modern life."
          </p>
        </div>

        {/* 4 Story Chapters (Alternating Editorial Split Layout) */}
        <div className="space-y-24">
          {STORY_CHAPTERS.map((chapter, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <div
                key={chapter.num}
                className={`flex flex-col lg:flex-row items-center gap-10 lg:gap-16 ${
                  isEven ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Image Panel */}
                <div className="w-full lg:w-1/2">
                  <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-bucks-cream/15 shadow-2xl bg-bucks-card group">
                    <div
                      className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                      style={{ backgroundImage: `url(${chapter.image})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-bucks-dark/80 via-transparent to-black/20" />

                    {/* Chapter Number Badge */}
                    <div className="absolute top-6 left-6 z-10">
                      <span className="font-mono font-bold text-xs px-3.5 py-1.5 rounded-full bg-bucks-dark/90 text-bucks-cream border border-bucks-cream/20 backdrop-blur-md">
                        CHAPTER {chapter.num}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Text Content */}
                <div className="w-full lg:w-1/2 space-y-4">
                  <div className="flex items-center gap-3 text-bucks-orange font-mono text-xs uppercase tracking-widest font-bold">
                    <span>STAGE {chapter.num}</span>
                    <span className="w-8 h-[1px] bg-bucks-orange/40" />
                  </div>

                  <MaskedText
                    tag="h3"
                    text={chapter.title}
                    charByChar
                    delay={0.1}
                    className="font-serif font-black text-3xl sm:text-4xl text-bucks-cream uppercase tracking-tight"
                  />

                  <p className="font-serif italic text-base sm:text-lg text-bucks-orange font-normal leading-snug">
                    "{chapter.tagline}"
                  </p>

                  <p className="text-xs sm:text-sm text-bucks-cream/70 font-sans leading-relaxed pt-2">
                    {chapter.content}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
