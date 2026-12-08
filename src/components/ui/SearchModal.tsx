'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ArrowRight, Utensils, Sparkles, Fish } from 'lucide-react';
import { useUI } from '../../context/UIContext';
import { PRODUCTS } from '../../data/products';
import { RECIPES } from '../../data/recipes';

export const SearchModal: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen, openProductModal, openRecipeModal } = useUI();
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (isSearchOpen) {
      document.body.style.overflow = 'hidden';
      setQuery('');
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isSearchOpen]);

  if (!isSearchOpen) return null;

  const filteredProducts = query.trim()
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.subtitle.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const filteredRecipes = query.trim()
    ? RECIPES.filter(
        (r) =>
          r.title.toLowerCase().includes(query.toLowerCase()) ||
          r.mainSeafood.toLowerCase().includes(query.toLowerCase()) ||
          r.cuisine.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[160] flex items-start justify-center pt-16 sm:pt-24 px-4 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsSearchOpen(false)}
          className="fixed inset-0 bg-bucks-dark/85 backdrop-blur-md"
        />

        {/* Search Dialog */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: -20 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-2xl bg-bucks-dark border border-bucks-cream/20 rounded-3xl shadow-2xl overflow-hidden z-10 p-6 text-bucks-cream"
        >
          {/* Top Search Input */}
          <div className="relative flex items-center font-mono">
            <Search className="w-5 h-5 text-bucks-orange absolute left-5 pointer-events-none" />
            <input
              autoFocus
              type="text"
              placeholder="Search prawns, seer fish, calamari, curry recipes..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-14 pr-12 py-4 rounded-full bg-bucks-card border border-bucks-cream/20 text-sm text-bucks-cream placeholder-bucks-cream/40 focus:outline-none focus:border-bucks-orange"
            />
            {query ? (
              <button
                onClick={() => setQuery('')}
                className="absolute right-5 text-bucks-cream/40 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={() => setIsSearchOpen(false)}
                className="absolute right-5 text-bucks-cream/40 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Quick suggestions if query is empty */}
          {!query.trim() && (
            <div className="mt-6 space-y-4 font-mono">
              <p className="text-[11px] font-bold uppercase tracking-wider text-bucks-cream/60">
                [ POPULAR SEARCHES ]
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  'Tiger Prawns',
                  'King Seer Steaks',
                  'Cleaned Calamari',
                  'Mud Crab',
                  'Fish Tikka',
                  'Atlantic Salmon',
                  'Kerala Fish Curry',
                ].map((term) => (
                  <button
                    key={term}
                    onClick={() => setQuery(term)}
                    className="px-3.5 py-1.5 rounded-full bg-bucks-card border border-bucks-cream/15 text-xs text-bucks-cream/70 hover:text-white hover:border-bucks-orange transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Results Area */}
          {query.trim() && (
            <div className="mt-6 max-h-[60vh] overflow-y-auto space-y-6 pr-1 font-mono">
              {/* Seafood Product Matches */}
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-bucks-orange block mb-3 flex items-center gap-1.5">
                  <Fish className="w-3.5 h-3.5" />
                  SEAFOOD HARVESTS ({filteredProducts.length})
                </span>

                {filteredProducts.length > 0 ? (
                  <div className="space-y-2">
                    {filteredProducts.map((p) => (
                      <div
                        key={p.id}
                        onClick={() => {
                          setIsSearchOpen(false);
                          openProductModal(p);
                        }}
                        className="flex items-center justify-between p-3 rounded-2xl bg-bucks-card hover:bg-bucks-card/80 border border-bucks-cream/15 hover:border-bucks-orange cursor-pointer transition-all"
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className="w-11 h-11 rounded-xl bg-cover bg-center shrink-0 border border-bucks-cream/15"
                            style={{ backgroundImage: `url(${p.image})` }}
                          />
                          <div>
                            <p className="font-serif font-bold text-xs text-bucks-cream">
                              {p.name}
                            </p>
                            <p className="text-[10px] text-bucks-cream/50">{p.weight}</p>
                          </div>
                        </div>

                        <div className="text-right">
                          <p className="font-serif font-black text-xs text-bucks-orange">₹{p.price}</p>
                          <span className="text-[10px] text-bucks-cream/60 font-semibold uppercase">View</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-bucks-cream/40 italic">No products match "{query}"</p>
                )}
              </div>

              {/* Recipe Matches */}
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 block mb-3 flex items-center gap-1.5">
                  <Utensils className="w-3.5 h-3.5" />
                  CHEF RECIPES ({filteredRecipes.length})
                </span>

                {filteredRecipes.length > 0 ? (
                  <div className="space-y-2">
                    {filteredRecipes.map((r) => (
                      <div
                        key={r.id}
                        onClick={() => {
                          setIsSearchOpen(false);
                          openRecipeModal(r);
                        }}
                        className="flex items-center justify-between p-3 rounded-2xl bg-bucks-card hover:bg-bucks-card/80 border border-bucks-cream/15 hover:border-bucks-orange cursor-pointer transition-all"
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className="w-11 h-11 rounded-xl bg-cover bg-center shrink-0 border border-bucks-cream/15"
                            style={{ backgroundImage: `url(${r.image})` }}
                          />
                          <div>
                            <p className="font-serif font-bold text-xs text-bucks-cream">
                              {r.title}
                            </p>
                            <p className="text-[10px] text-bucks-cream/50">
                              {r.cookingTime} • {r.difficulty}
                            </p>
                          </div>
                        </div>

                        <span className="text-[10px] text-bucks-orange font-semibold uppercase">Recipe</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-bucks-cream/40 italic">No recipes match "{query}"</p>
                )}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
