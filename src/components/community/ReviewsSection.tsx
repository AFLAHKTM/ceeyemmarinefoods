'use client';

import React, { useState } from 'react';
import { Star, ShieldCheck, Quote, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { REVIEWS } from '../../data/reviews';
import { MaskedText } from '../motion/MaskedText';

export const ReviewsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextReview = () => {
    setCurrentIndex((prev) => (prev + 1) % REVIEWS.length);
  };

  const prevReview = () => {
    setCurrentIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  };

  const activeReview = REVIEWS[currentIndex];

  return (
    <section className="py-24 bg-bucks-dark relative overflow-hidden border-t border-bucks-cream/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-bucks-card border border-bucks-cream/15 text-bucks-orange font-mono text-xs font-bold uppercase tracking-widest mb-4">
            <Star className="w-3.5 h-3.5 text-bucks-orange fill-bucks-orange" />
            [ VERIFIED HARVEST TESTIMONIALS ]
          </div>
          <MaskedText
            tag="h2"
            text="LOVED BY SEAFOOD LOVERS."
            charByChar
            delay={0.1}
            highlightWords={['SEAFOOD', 'LOVERS.']}
            highlightClass="not-italic font-bold text-bucks-orange"
            className="font-serif italic font-normal text-3xl sm:text-5xl lg:text-6xl text-bucks-cream tracking-tight uppercase"
          />
          <p className="text-bucks-cream/70 text-xs sm:text-sm mt-4 font-mono leading-relaxed">
            Direct dispatches from Michelin-trained culinary directors and passionate coastal home cooks across the country.
          </p>
        </div>

        {/* Featured Large Editorial Review Card */}
        <div className="relative max-w-4xl mx-auto bg-bucks-card rounded-3xl border border-bucks-cream/15 p-8 sm:p-12 shadow-2xl">
          <Quote className="absolute top-6 right-8 w-16 h-16 text-bucks-orange/10 pointer-events-none" />

          {/* Rating stars */}
          <div className="flex items-center gap-1.5 mb-6">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className="w-5 h-5 text-bucks-orange fill-bucks-orange"
              />
            ))}
            <span className="font-mono text-xs font-bold text-bucks-cream/80 ml-2">5.0 STAR RATING</span>
          </div>

          {/* Review Text */}
          <p className="font-serif text-lg sm:text-2xl lg:text-3xl text-bucks-cream font-normal leading-relaxed italic mb-8">
            "{activeReview.review}"
          </p>

          {/* Author Details & Verified Stamp */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-bucks-cream/15">
            <div className="flex items-center gap-4">
              <div
                className="w-14 h-14 rounded-full bg-cover bg-center shrink-0 border-2 border-bucks-orange shadow-lg"
                style={{ backgroundImage: `url(${activeReview.avatar})` }}
              />
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-serif font-bold text-base text-bucks-cream">
                    {activeReview.name}
                  </h4>
                  {activeReview.verified && (
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-500/30">
                      <ShieldCheck className="w-3 h-3" />
                      VERIFIED CATCH
                    </span>
                  )}
                </div>
                <p className="font-mono text-xs text-bucks-orange font-medium">{activeReview.role}</p>
                <p className="font-mono text-[11px] text-bucks-cream/60 mt-0.5">
                  LOCATION: {activeReview.location} • ORDERED: {activeReview.purchasedProduct}
                </p>
              </div>
            </div>

            {/* Slider Controls */}
            <div className="flex items-center gap-2 self-end sm:self-center">
              <button
                onClick={prevReview}
                aria-label="Previous Review"
                className="p-3 rounded-full bg-bucks-dark border border-bucks-cream/20 text-bucks-cream hover:bg-bucks-orange hover:text-bucks-dark transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <span className="text-xs font-mono text-bucks-cream/60 px-2">
                {currentIndex + 1} / {REVIEWS.length}
              </span>
              <button
                onClick={nextReview}
                aria-label="Next Review"
                className="p-3 rounded-full bg-bucks-dark border border-bucks-cream/20 text-bucks-cream hover:bg-bucks-orange hover:text-bucks-dark transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Small Reviewer Thumbnails Bar */}
        <div className="flex items-center justify-center gap-3 mt-8">
          {REVIEWS.map((rev, idx) => (
            <button
              key={rev.id}
              onClick={() => setCurrentIndex(idx)}
              className={`relative rounded-full transition-all ${
                currentIndex === idx
                  ? 'ring-2 ring-bucks-orange ring-offset-2 ring-offset-bucks-dark scale-110'
                  : 'opacity-40 hover:opacity-80'
              }`}
            >
              <div
                className="w-10 h-10 rounded-full bg-cover bg-center border border-bucks-cream/20"
                style={{ backgroundImage: `url(${rev.avatar})` }}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
