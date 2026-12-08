'use client';

import React from 'react';

const MARQUEE_ITEMS = [
  'DAY-BOAT ARABIAN SEA HARVEST',
  'FLASH FROZEN AT -18°C COLD CHAIN',
  'ZERO CHEMICAL PRESERVATIVES',
  '100% ARTISANAL DAY-BOAT CATCH',
  'EXPORT & RESTAURANT GRADE',
  'PURE SEAFOOD • ZERO GLAZE TRICKS',
  'SUSTAINABLE PELAGIC FISHERIES',
  'UNBROKEN COLD-CHAIN INTEGRITY',
];

export const MarineMarquee: React.FC = () => {
  return (
    <div className="relative overflow-hidden bg-bucks-orange text-bucks-dark py-4 border-y-2 border-bucks-dark select-none shadow-xl">
      <div className="flex w-max animate-marquee space-x-8 items-center">
        {/* Set 1 */}
        {MARQUEE_ITEMS.map((item, idx) => (
          <div key={`m1-${idx}`} className="flex items-center space-x-8">
            <span className="font-serif font-black text-lg sm:text-2xl tracking-wider uppercase text-bucks-dark whitespace-nowrap">
              {item}
            </span>
            <span className="font-serif text-xl text-bucks-dark font-black">★</span>
          </div>
        ))}
        {/* Duplicate Set 2 for smooth infinite loop */}
        {MARQUEE_ITEMS.map((item, idx) => (
          <div key={`m2-${idx}`} className="flex items-center space-x-8">
            <span className="font-serif font-black text-lg sm:text-2xl tracking-wider uppercase text-bucks-dark whitespace-nowrap">
              {item}
            </span>
            <span className="font-serif text-xl text-bucks-dark font-black">★</span>
          </div>
        ))}
      </div>
    </div>
  );
};
