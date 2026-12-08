'use client';

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Clock, ChefHat, Users, ShoppingBag, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import { Recipe } from '../../types/recipe';
import { useUI } from '../../context/UIContext';
import { useCart } from '../../context/CartContext';
import { PRODUCTS } from '../../data/products';

export const RecipeDetailModal: React.FC = () => {
  const { selectedRecipe, closeRecipeModal, openProductModal } = useUI();
  const { addItem, setIsCartOpen } = useCart();

  useEffect(() => {
    if (selectedRecipe) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedRecipe]);

  if (!selectedRecipe) return null;

  const matchingProduct = PRODUCTS.find((p) => p.id === selectedRecipe.productId);

  const handleShopIngredient = () => {
    if (matchingProduct) {
      closeRecipeModal();
      openProductModal(matchingProduct);
    }
  };

  const handleQuickAddIngredient = () => {
    if (matchingProduct) {
      addItem(matchingProduct, matchingProduct.weightOptions[0], 1);
      closeRecipeModal();
      setIsCartOpen(true);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[130] flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeRecipeModal}
          className="fixed inset-0 bg-bucks-dark/85 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-4xl max-h-[92vh] flex flex-col bg-bucks-dark border border-bucks-cream/20 rounded-3xl shadow-2xl overflow-hidden z-10 text-bucks-cream"
        >
          {/* Close button */}
          <button
            onClick={closeRecipeModal}
            aria-label="Close recipe modal"
            className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-bucks-card border border-bucks-cream/20 text-bucks-cream/70 hover:text-white hover:bg-bucks-orange transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="overflow-y-auto p-6 sm:p-10 flex-1 space-y-8">
            {/* Header Banner */}
            <div className="relative aspect-[16/8] sm:aspect-[21/9] rounded-2xl overflow-hidden border border-bucks-cream/15">
              <div
                className="w-full h-full bg-cover bg-center"
                style={{ backgroundImage: `url(${selectedRecipe.image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bucks-dark via-bucks-dark/50 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 z-10">
                <span className="text-[10px] font-mono font-bold tracking-widest text-bucks-orange bg-bucks-dark/90 px-3 py-1 rounded-full border border-bucks-cream/20 uppercase">
                  {selectedRecipe.cuisine}
                </span>
                <h1 className="font-serif font-black text-2xl sm:text-4xl text-bucks-cream uppercase tracking-tight mt-2">
                  {selectedRecipe.title}
                </h1>
              </div>
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-3 gap-3 p-4 rounded-xl bg-bucks-card border border-bucks-cream/15 text-center font-mono">
              <div className="flex flex-col items-center justify-center">
                <Clock className="w-4 h-4 text-bucks-orange mb-1" />
                <span className="text-[10px] text-bucks-cream/50 uppercase">Cook Time</span>
                <span className="text-xs font-bold text-bucks-cream mt-0.5">{selectedRecipe.cookingTime}</span>
              </div>
              <div className="flex flex-col items-center justify-center border-x border-bucks-cream/15">
                <ChefHat className="w-4 h-4 text-amber-400 mb-1" />
                <span className="text-[10px] text-bucks-cream/50 uppercase">Difficulty</span>
                <span className="text-xs font-bold text-bucks-cream mt-0.5">{selectedRecipe.difficulty}</span>
              </div>
              <div className="flex flex-col items-center justify-center">
                <Users className="w-4 h-4 text-emerald-400 mb-1" />
                <span className="text-[10px] text-bucks-cream/50 uppercase">Serves</span>
                <span className="text-xs font-bold text-bucks-cream mt-0.5">{selectedRecipe.servings} People</span>
              </div>
            </div>

            {/* Recipe Story */}
            <p className="text-sm text-bucks-cream/70 leading-relaxed font-sans">
              {selectedRecipe.description}
            </p>

            {/* Ingredients & Instructions Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-2">
              {/* Ingredients List (5 cols) */}
              <div className="md:col-span-5 space-y-4 font-mono">
                <h3 className="font-bold text-xs uppercase tracking-widest text-bucks-orange border-b border-bucks-cream/15 pb-2">
                  [ INGREDIENTS NEEDED ]
                </h3>
                <ul className="space-y-2 text-xs text-bucks-cream/80">
                  {selectedRecipe.ingredients.map((ing, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-bucks-orange shrink-0 mt-1.5" />
                      <span>{ing}</span>
                    </li>
                  ))}
                </ul>

                {/* Shop Ingredient Box */}
                {matchingProduct && (
                  <div className="mt-6 p-4 rounded-2xl bg-bucks-card border border-bucks-cream/20 space-y-3 font-mono">
                    <p className="text-[10px] font-bold text-bucks-orange uppercase tracking-wide">
                      FEATURED MARINE HARVEST:
                    </p>
                    <div className="flex items-center gap-3">
                      <div
                        className="w-12 h-12 rounded-xl bg-cover bg-center shrink-0 border border-bucks-cream/15"
                        style={{ backgroundImage: `url(${matchingProduct.image})` }}
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-serif font-bold text-bucks-cream truncate">{matchingProduct.name}</p>
                        <p className="text-[11px] text-bucks-orange font-bold">₹{matchingProduct.price}</p>
                      </div>
                    </div>
                    <div className="flex gap-2 pt-1 font-mono">
                      <button
                        onClick={handleQuickAddIngredient}
                        className="flex-1 py-2.5 rounded-full bg-bucks-orange hover:bg-bucks-cream hover:text-bucks-dark text-bucks-dark font-bold text-[10px] uppercase tracking-widest flex items-center justify-center gap-1 transition-colors"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>+ Tote</span>
                      </button>
                      <button
                        onClick={handleShopIngredient}
                        className="px-4 py-2.5 rounded-full bg-bucks-dark border border-bucks-cream/20 text-bucks-cream hover:text-white font-bold text-[10px] uppercase transition-colors"
                      >
                        Details
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Step-by-Step Method (7 cols) */}
              <div className="md:col-span-7 space-y-4">
                <h3 className="font-mono font-bold text-xs uppercase tracking-widest text-bucks-orange border-b border-bucks-cream/15 pb-2">
                  [ CULINARY METHOD ]
                </h3>
                <div className="space-y-4 text-xs text-bucks-cream/80 font-sans">
                  {selectedRecipe.instructions.map((step, idx) => (
                    <div key={idx} className="flex gap-3">
                      <span className="w-6 h-6 rounded-full bg-bucks-card border border-bucks-cream/20 text-bucks-orange font-mono font-bold text-[10px] flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <p className="leading-relaxed pt-0.5">{step}</p>
                    </div>
                  ))}
                </div>

                {/* Chef Secret Tip */}
                <div className="mt-6 p-4 rounded-xl bg-bucks-card border border-amber-500/30 flex items-start gap-3 text-xs text-amber-200 font-mono">
                  <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold uppercase tracking-wider text-[10px] block">CHEF'S SECRET</span>
                    <p className="text-bucks-cream/80 font-sans mt-0.5">{selectedRecipe.chefTip}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
