'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, Sparkles } from 'lucide-react';
import { useUI } from '../../context/UIContext';
import { ProductCategory } from '../../types/product';
import { RollingText } from '../motion/RollingText';

const MENU_ITEMS = [
  {
    num: '01',
    title: 'SHOP ALL CATCH',
    subtitle: 'Tiger Prawns, King Seer, Calamari & Crab',
    sectionId: 'shop-section',
    image: 'https://images.unsplash.com/photo-1559742811-822873691df8?auto=format&fit=crop&w=800&q=80',
  },
  {
    num: '02',
    title: 'BUILD SEAFOOD BOX',
    subtitle: 'Curate your monthly ocean box & save 15%',
    sectionId: 'seafood-box-builder',
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80',
    highlight: true,
  },
  {
    num: '03',
    title: 'COLD CHAIN PROCESS',
    subtitle: 'Zero ammonia, ozone-purified, unbroken -18°C',
    sectionId: 'quality-section',
    image: 'https://images.unsplash.com/photo-1534483509719-3feaee7c30da?auto=format&fit=crop&w=800&q=80',
  },
  {
    num: '04',
    title: 'CHEF RECIPES',
    subtitle: 'Culinary pairings & 1-click cart kits',
    sectionId: 'recipes-section',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
  },
  {
    num: '05',
    title: 'HARVEST STORY',
    subtitle: 'Small-batch artisanal fishermen of Kerala',
    sectionId: 'brand-story',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80',
  },
  {
    num: '06',
    title: 'WHOLESALE & B2B',
    subtitle: 'Hotels, cloud kitchens & institutional supply',
    isWholesale: true,
    image: 'https://images.unsplash.com/photo-1526318897995-17583a351be5?auto=format&fit=crop&w=800&q=80',
  },
  {
    num: '07',
    title: 'COLD HUBS & COVERAGE',
    subtitle: 'Live pincode checker & express cold-chain delivery',
    sectionId: 'store-locator',
    image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=800&q=80',
  },
];

export const MobileMenu: React.FC = () => {
  const { isMobileMenuOpen, setIsMobileMenuOpen, scrollToSection, setActiveCategory, setIsWholesaleOpen } = useUI();
  const [activeHoverIdx, setActiveHoverIdx] = useState<number>(0);

  const handleNavClick = (item: typeof MENU_ITEMS[0]) => {
    setIsMobileMenuOpen(false);
    if (item.isWholesale) {
      setIsWholesaleOpen(true);
    } else if (item.sectionId) {
      scrollToSection(item.sectionId);
    }
  };

  const handleCategoryClick = (category: ProductCategory) => {
    setActiveCategory(category);
    scrollToSection('shop-section');
    setIsMobileMenuOpen(false);
  };

  return (
    <AnimatePresence>
      {isMobileMenuOpen && (
        <motion.div
          initial={{ y: '-100%' }}
          animate={{ y: '0%' }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] bg-bucks-dark text-bucks-cream flex flex-col justify-between overflow-y-auto overflow-x-hidden"
        >
          {/* Top Bar inside Menu */}
          <div className="max-w-7xl w-full mx-auto px-5 sm:px-12 py-5 sm:py-6 flex items-center justify-between gap-2 border-b border-bucks-orange/20">
            <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
              <span className="font-serif font-black tracking-tight text-xl sm:text-2xl text-bucks-cream uppercase">
                CEE<span className="text-bucks-orange">Y</span>EM
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[9px] sm:text-[10px] font-mono font-bold tracking-widest bg-bucks-orange text-bucks-dark uppercase shrink-0">
                NAVIGATION
              </span>
            </div>

            {/* Circular Stamp Close Button */}
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              aria-label="Close menu"
              className="group flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full border border-bucks-orange/40 hover:border-bucks-orange hover:bg-bucks-orange hover:text-bucks-dark text-bucks-cream font-mono font-bold text-xs uppercase tracking-wider transition-all duration-200 shrink-0"
            >
              <RollingText text="CLOSE" />
              <X className="w-4 h-4 group-hover:rotate-90 transition-transform duration-200" />
            </button>
          </div>

          {/* Main Menu Grid: Left Numbered Links / Right Live Image Preview */}
          <div className="max-w-7xl w-full mx-auto px-5 sm:px-12 py-6 sm:py-8 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center my-auto">
            {/* Left 7 Columns: Giant Numbered Links */}
            <div className="lg:col-span-7 space-y-2.5 sm:space-y-3 min-w-0">
              {MENU_ITEMS.map((item, idx) => (
                <div
                  key={item.num}
                  onMouseEnter={() => setActiveHoverIdx(idx)}
                  onClick={() => handleNavClick(item)}
                  className="group flex items-center justify-between gap-3 py-2.5 border-b border-bucks-cream/10 hover:border-bucks-orange/40 cursor-pointer transition-colors"
                >
                  <div className="flex items-baseline gap-3 sm:gap-6 min-w-0 flex-1">
                    <span className="font-mono text-xs sm:text-sm font-semibold text-bucks-orange/70 group-hover:text-bucks-orange transition-colors shrink-0">
                      {item.num}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                        <span className="font-serif font-black text-xl sm:text-3xl lg:text-4xl text-bucks-cream group-hover:text-bucks-orange tracking-tight uppercase transition-colors break-words">
                          <RollingText text={item.title} />
                        </span>
                        {item.highlight && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase bg-bucks-orange text-bucks-dark shrink-0">
                            <Sparkles className="w-2.5 h-2.5" />
                            15% OFF
                          </span>
                        )}
                      </div>
                      <p className="font-mono text-[11px] text-bucks-cream/55 tracking-wide mt-0.5 hidden sm:block">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>

                  <ArrowRight className="w-5 h-5 text-bucks-cream/35 group-hover:text-bucks-orange group-hover:translate-x-2 transition-all duration-200 shrink-0" />
                </div>
              ))}

              {/* Category Pill Quick Access */}
              <div className="pt-4 flex flex-wrap gap-2">
                <Link
                  href="/erp"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-3.5 py-1.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-bucks-orange text-bucks-dark hover:bg-bucks-cream transition-colors"
                >
                  ★ RETAIL ERP PORTAL
                </Link>
                <Link
                  href="/partnership"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-3.5 py-1.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider border border-bucks-orange text-bucks-orange hover:bg-bucks-orange hover:text-bucks-dark transition-colors"
                >
                  60-DAY PARTNER EVAL
                </Link>
                {[
                  { label: 'Fresh Fish', val: 'fresh-fish' },
                  { label: 'Tiger Prawns', val: 'prawns-shrimp' },
                  { label: 'Squid & Calamari', val: 'squid-octopus' },
                  { label: 'Crabs & Lobster', val: 'crab-lobster' },
                  { label: 'Ready-to-Cook', val: 'ready-to-cook' },
                ].map((cat) => (
                  <button
                    key={cat.val}
                    onClick={() => handleCategoryClick(cat.val as ProductCategory)}
                    className="px-3 py-1.5 rounded-full text-[10px] font-mono uppercase tracking-wider border border-bucks-orange/30 text-bucks-cream/85 hover:border-bucks-orange hover:bg-bucks-orange hover:text-bucks-dark transition-colors"
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Right 5 Columns: Dynamic Image Preview */}
            <div className="hidden lg:block lg:col-span-5">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border-2 border-bucks-orange/40 shadow-2xl bg-bucks-card">
                <motion.div
                  key={activeHoverIdx}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="w-full h-full bg-cover bg-center"
                  style={{ backgroundImage: `url(${MENU_ITEMS[activeHoverIdx].image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bucks-dark/80 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 text-bucks-cream font-mono text-[10px] uppercase tracking-widest flex items-center justify-between">
                  <span>ITEM {MENU_ITEMS[activeHoverIdx].num} / 07</span>
                  <span className="text-bucks-orange font-bold">LIVE PREVIEW</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar inside Menu */}
          <div className="max-w-7xl w-full mx-auto px-5 sm:px-12 py-5 border-t border-bucks-orange/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-mono text-bucks-cream/65 uppercase">
            <div className="flex items-center gap-4">
              <span>TEL: 1800-CEEYEM</span>
              <span>•</span>
              <span>CARE@CEEYEM.COM</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-bucks-orange animate-ping" />
              <span>COLD CHAIN MONITORED (-18°C) • UNBROKEN INTEGRITY</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
