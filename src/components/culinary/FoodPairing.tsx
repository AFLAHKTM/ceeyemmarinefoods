'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Sparkles, UtensilsCrossed, ArrowRight, ShoppingBag, Eye, Check } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { useUI } from '../../context/UIContext';
import { useCart } from '../../context/CartContext';
import { MaskedText } from '../motion/MaskedText';
import { RollingText } from '../motion/RollingText';

type CookingMode = 'QUICK DINNER' | 'FAMILY MEAL' | 'BBQ' | 'CURRY' | 'FRY' | 'GRILL' | 'PARTY' | 'HEALTHY';

const COOKING_MODES: {
  id: CookingMode;
  label: string;
  tagline: string;
  recommendedCookTime: string;
}[] = [
  {
    id: 'QUICK DINNER',
    label: 'Quick Dinner',
    tagline: 'Ready in under 15 minutes with zero prep hassle.',
    recommendedCookTime: '8 - 14 Mins',
  },
  {
    id: 'FAMILY MEAL',
    label: 'Family Meal',
    tagline: 'Hearty, comforting centerpieces for generous tables.',
    recommendedCookTime: '25 - 35 Mins',
  },
  {
    id: 'BBQ',
    label: 'BBQ & Smoker',
    tagline: 'High-heat charcoal char with bold smoky marinades.',
    recommendedCookTime: '10 - 18 Mins',
  },
  {
    id: 'CURRY',
    label: 'Coastal Curry',
    tagline: 'Firm flakes that soak in rich coconut and tamarind broths.',
    recommendedCookTime: '20 - 30 Mins',
  },
  {
    id: 'FRY',
    label: 'Crispy Fry',
    tagline: 'Golden crusts, crunchy semolina coatings, and juicy centers.',
    recommendedCookTime: '6 - 10 Mins',
  },
  {
    id: 'GRILL',
    label: 'Stove Grill',
    tagline: 'Cast-iron seared steaks with herb compound butter.',
    recommendedCookTime: '8 - 12 Mins',
  },
  {
    id: 'PARTY',
    label: 'Party Platter',
    tagline: 'Colossal prawns, mud crabs & lobster to wow a crowd.',
    recommendedCookTime: '15 - 25 Mins',
  },
  {
    id: 'HEALTHY',
    label: 'High Protein / Lean',
    tagline: 'Omega-3 packed, low-calorie, nutrient-dense ocean fuel.',
    recommendedCookTime: '10 - 15 Mins',
  },
];

export const FoodPairing: React.FC = () => {
  const [activeMode, setActiveMode] = useState<CookingMode>('QUICK DINNER');
  const { openProductModal } = useUI();
  const { addItem } = useCart();
  const [addedItemId, setAddedItemId] = useState<string | null>(null);

  const matchedProducts = PRODUCTS.filter((p) =>
    p.suitableFor.includes(activeMode)
  ).slice(0, 4);

  const currentModeInfo = COOKING_MODES.find((m) => m.id === activeMode);

  const handleQuickAdd = (product: typeof PRODUCTS[0]) => {
    addItem(product, product.weightOptions[0], 1);
    setAddedItemId(product.id);
    setTimeout(() => setAddedItemId(null), 1800);
  };

  return (
    <section id="food-pairing-section" className="py-24 bg-bucks-dark relative overflow-hidden border-t border-bucks-cream/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-bucks-card border border-bucks-cream/15 text-bucks-orange font-mono text-xs font-bold uppercase tracking-widest mb-4">
            <UtensilsCrossed className="w-3.5 h-3.5 text-bucks-orange" />
            [ CHEF'S PAIRING ALGORITHM ]
          </div>
          <MaskedText
            tag="h2"
            text="WHAT ARE YOU COOKING?"
            charByChar
            delay={0.1}
            highlightWords={['COOKING?']}
            highlightClass="not-italic font-bold text-bucks-orange"
            className="font-serif italic font-normal text-3xl sm:text-5xl lg:text-6xl text-bucks-cream tracking-tight uppercase"
          />
          <p className="text-bucks-cream/70 text-xs sm:text-sm mt-4 font-mono leading-relaxed">
            Select your dining occasion or cooking style. Our culinary matrix instantly recommends the optimal cold-harvest marine cuts.
          </p>
        </div>

        {/* Cooking Modes Tabs */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-10 font-mono">
          {COOKING_MODES.map((mode) => (
            <button
              key={mode.id}
              onClick={() => setActiveMode(mode.id)}
              className={`group px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                activeMode === mode.id
                  ? 'bg-bucks-cream text-bucks-dark shadow-md scale-105'
                  : 'bg-bucks-card text-bucks-cream/70 hover:text-bucks-cream border border-bucks-cream/15 hover:border-bucks-cream/40'
              }`}
            >
              <RollingText text={mode.label} />
            </button>
          ))}
        </div>

        {/* Dynamic Recommendation Banner */}
        {currentModeInfo && (
          <div className="p-4 rounded-2xl bg-bucks-card border border-bucks-cream/15 max-w-2xl mx-auto mb-10 flex flex-col sm:flex-row items-center justify-between text-center sm:text-left gap-3 font-mono">
            <div>
              <span className="text-[11px] font-bold text-bucks-orange uppercase">
                Occasion Profile: {currentModeInfo.label}
              </span>
              <p className="text-xs text-bucks-cream/70 mt-0.5">{currentModeInfo.tagline}</p>
            </div>
            <div className="shrink-0 px-3 py-1 rounded-full bg-bucks-dark border border-bucks-cream/20 text-[11px] text-bucks-cream">
              Avg Time: {currentModeInfo.recommendedCookTime}
            </div>
          </div>
        )}

        {/* Recommended Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="wait">
            {matchedProducts.map((product) => (
              <motion.div
                key={`${activeMode}-${product.id}`}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="group relative flex flex-col bg-bucks-card rounded-2xl border border-bucks-cream/15 hover:border-bucks-cream/40 overflow-hidden shadow-xl"
              >
                {/* Photo */}
                <div
                  onClick={() => openProductModal(product)}
                  className="relative aspect-[4/3] overflow-hidden bg-bucks-dark cursor-pointer"
                >
                  <div
                    className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-108"
                    style={{ backgroundImage: `url(${product.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bucks-card via-transparent to-black/20" />
                  <div className="absolute top-3 left-3 z-10">
                    <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded-full bg-bucks-orange text-bucks-dark uppercase tracking-wider">
                      IDEAL MATCH
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div className="p-5 flex flex-col justify-between flex-1">
                  <div>
                    <h3
                      onClick={() => openProductModal(product)}
                      className="font-serif font-bold text-sm text-bucks-cream group-hover:text-bucks-orange transition-colors line-clamp-1 cursor-pointer"
                    >
                      {product.name}
                    </h3>
                    <p className="text-xs text-bucks-cream/60 font-sans mt-1 line-clamp-2">
                      {product.subtitle}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-bucks-cream/10 flex items-center justify-between font-mono">
                    <div>
                      <span className="font-serif font-black text-lg text-bucks-orange">
                        ₹{product.price}
                      </span>
                      <span className="text-[10px] text-bucks-cream/50 block">{product.weight}</span>
                    </div>

                    <button
                      onClick={() => handleQuickAdd(product)}
                      className={`px-3.5 py-2 rounded-full text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all active:scale-95 ${
                        addedItemId === product.id
                          ? 'bg-emerald-600 text-white'
                          : 'bg-bucks-cream hover:bg-bucks-orange text-bucks-dark hover:text-bucks-dark shadow-md'
                      }`}
                    >
                      {addedItemId === product.id ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>+ Tote</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
