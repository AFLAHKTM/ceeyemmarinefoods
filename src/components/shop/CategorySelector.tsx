'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useUI } from '../../context/UIContext';
import { ProductCategory } from '../../types/product';
import { MaskedText } from '../motion/MaskedText';
import { RollingText } from '../motion/RollingText';

const CATEGORIES: {
  id: ProductCategory;
  index: string;
  title: string;
  subtitle: string;
  count: string;
  image: string;
}[] = [
  {
    id: 'fresh-fish',
    index: '01',
    title: 'PRIME FISH',
    subtitle: 'King Seer, Pomfret, Red Snapper & Atlantic Salmon',
    count: '14 CUTS',
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'prawns-shrimp',
    index: '02',
    title: 'TIGER PRAWNS',
    subtitle: 'Colossal Black Tiger Prawns, King Prawns & Cocktail Shrimp',
    count: '08 SIZES',
    image: 'https://images.unsplash.com/photo-1559742811-822873691df8?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'crab-lobster',
    index: '03',
    title: 'CRAB & LOBSTER',
    subtitle: 'Live-harvested Mangrove Mud Crabs & Deep-sea Rock Lobster',
    count: '06 SPECIES',
    image: 'https://images.unsplash.com/photo-1548811579-017cf2a4268b?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'squid-octopus',
    index: '04',
    title: 'CALAMARI & SQUID',
    subtitle: 'Gutted and ring-cut tender calamari & whole octopus',
    count: '05 GRADES',
    image: 'https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'ready-to-cook',
    index: '05',
    title: 'CHEF MARINADES',
    subtitle: 'Gourmet garlic butter skewers, Kerala tawa fry & crumbed cuts',
    count: '07 RECIPES',
    image: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=1200&q=80',
  },
];

export const CategorySelector: React.FC = () => {
  const { setActiveCategory, scrollToSection } = useUI();

  const handleSelect = (category: ProductCategory) => {
    setActiveCategory(category);
    scrollToSection('shop-section');
  };

  return (
    <section id="category-experience" className="py-24 bg-bucks-dark text-bucks-cream relative overflow-hidden border-t border-bucks-cream/10 select-none">
      <div className="absolute inset-0 bucks-dot-grid opacity-25 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:pl-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-bucks-cream/20 text-bucks-cream text-[11px] font-mono uppercase tracking-widest mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-bucks-orange" />
              <span>COLLECTIONS</span>
            </div>
            <MaskedText
              tag="h2"
              text="BROWSE BY SPECIES."
              charByChar
              delay={0.1}
              className="font-serif font-black text-3xl sm:text-5xl lg:text-6xl text-bucks-cream tracking-tight uppercase leading-[0.95]"
            />
          </div>
          <p className="text-bucks-cream/70 font-mono text-xs max-w-md mt-4 md:mt-0 uppercase tracking-wide">
            DAY-BOAT ARABIAN HARVESTS FLASH-FROZEN AT -18°C TO PRESERVE NATURAL MUSCLE TEXTURE AND SWEET OCEAN FLAVOR.
          </p>
        </div>

        {/* 5-Column Responsive Expanding Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              data-cursor="EXPLORE"
              onClick={() => handleSelect(cat.id)}
              className="group relative h-[400px] sm:h-[460px] rounded-3xl overflow-hidden cursor-pointer border border-bucks-cream/20 hover:border-bucks-orange transition-all duration-500 shadow-2xl bg-bucks-card flex flex-col justify-between p-5"
            >
              {/* Background Image with Zoom */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-110"
                style={{ backgroundImage: `url(${cat.image})` }}
              />

              {/* Gradient Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-bucks-dark via-bucks-dark/50 to-bucks-dark/20 group-hover:opacity-85 transition-opacity" />

              {/* Top Item Count Badge */}
              <div className="relative z-10 flex items-center justify-between font-mono text-[10px] uppercase">
                <span className="px-2.5 py-1 rounded-full bg-bucks-dark/80 backdrop-blur-md border border-bucks-cream/20 text-bucks-orange font-bold">
                  [ {cat.index} ]
                </span>
                <span className="px-2.5 py-1 rounded-full bg-bucks-dark/80 backdrop-blur-md border border-bucks-cream/20 text-bucks-cream font-semibold">
                  {cat.count}
                </span>
              </div>

              {/* Bottom Content Area */}
              <div className="relative z-10">
                <h3 className="font-serif font-black text-2xl text-bucks-cream uppercase tracking-tight group-hover:text-bucks-orange transition-colors leading-tight">
                  {cat.title}
                </h3>
                <p className="text-xs font-mono text-bucks-cream/75 mt-1.5 line-clamp-2 leading-relaxed">
                  {cat.subtitle}
                </p>

                {/* Animated Pill Link */}
                <div className="mt-4 pt-3 border-t border-bucks-cream/15 flex items-center justify-between font-mono text-[11px] font-bold text-bucks-cream group-hover:text-bucks-orange uppercase tracking-wider">
                  <RollingText text="DISCOVER" />
                  <div className="w-6 h-6 rounded-full border border-current flex items-center justify-center group-hover:translate-x-1 transition-transform">
                    <ArrowRight className="w-3 h-3" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
