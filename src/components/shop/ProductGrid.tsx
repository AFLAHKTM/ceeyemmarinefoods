'use client';

import React, { useState, useMemo } from 'react';
import { Search, RefreshCw } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { ProductCard } from './ProductCard';
import { ProductCategory } from '../../types/product';
import { useUI } from '../../context/UIContext';
import { MaskedText } from '../motion/MaskedText';
import { RollingText } from '../motion/RollingText';

const CATEGORY_TABS: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'All Catch' },
  { id: 'fresh-fish', label: 'Prime Fish' },
  { id: 'prawns-shrimp', label: 'Tiger Prawns' },
  { id: 'squid-octopus', label: 'Calamari' },
  { id: 'crab-lobster', label: 'Crab & Shellfish' },
  { id: 'ready-to-cook', label: 'Chef Kits' },
];

export const ProductGrid: React.FC = () => {
  const { activeCategory, setActiveCategory } = useUI();
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
      const matchesSearch =
        searchQuery.trim() === '' ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.suitableFor.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0; // featured default
    });
  }, [activeCategory, searchQuery, sortBy]);

  return (
    <section id="shop-section" className="py-24 bg-bucks-dark text-bucks-cream relative border-t border-bucks-cream/10 select-none">
      <div className="absolute inset-0 bucks-dot-grid opacity-25 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:pl-16">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-bucks-cream/20 text-bucks-cream text-[11px] font-mono font-bold uppercase tracking-widest mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-bucks-orange" />
            <span>DIRECT DAY-BOAT LINEUP</span>
          </div>
          <MaskedText
            tag="h2"
            text="EXPLORE THE CATCH."
            charByChar
            delay={0.1}
            className="font-serif font-black text-4xl sm:text-6xl text-bucks-cream tracking-tight uppercase leading-[0.95]"
          />
          <p className="text-bucks-cream/70 text-xs sm:text-sm mt-4 leading-relaxed font-mono uppercase tracking-wide">
            CRYOGENICALLY FROZEN AT -18°C WITHIN HOURS OF DECK HARVEST. 100% TRACEABLE.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 mb-10 pb-6 border-b border-bucks-cream/15">
          {/* Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 w-full lg:w-auto no-scrollbar font-mono text-xs uppercase">
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={`group px-4 py-2 rounded-full tracking-wider whitespace-nowrap transition-all ${
                  activeCategory === tab.id
                    ? 'bg-bucks-orange text-bucks-dark font-bold shadow-lg'
                    : 'border border-bucks-cream/20 text-bucks-cream/70 hover:text-bucks-orange hover:border-bucks-orange/50'
                }`}
              >
                <RollingText text={tab.label} />
              </button>
            ))}
          </div>

          {/* Search & Sort Actions */}
          <div className="flex items-center gap-3 w-full lg:w-auto justify-between lg:justify-end">
            <div className="relative flex-1 lg:w-56 font-mono text-xs">
              <Search className="w-4 h-4 text-bucks-cream/40 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search cuts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 rounded-full bg-bucks-card border border-bucks-cream/20 text-bucks-cream placeholder-bucks-cream/40 focus:outline-none focus:border-bucks-orange"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="text-[10px] text-bucks-cream/50 hover:text-bucks-cream absolute right-3 top-1/2 -translate-y-1/2"
                >
                  ✕
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 font-mono text-xs">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                aria-label="Sort products by"
                className="px-3.5 py-2 rounded-full bg-bucks-card border border-bucks-cream/20 text-bucks-cream focus:outline-none focus:border-bucks-orange cursor-pointer"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-bucks-card rounded-3xl border border-bucks-cream/15 max-w-lg mx-auto p-8">
            <p className="text-bucks-cream font-serif text-xl font-bold">No seafood found</p>
            <p className="text-xs font-mono text-bucks-cream/60 mt-2 uppercase">
              No marine cuts matching "{searchQuery}". Try another category or clear filters.
            </p>
            <button
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-bucks-orange hover:bg-bucks-cream text-bucks-dark font-mono font-bold text-xs uppercase transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
