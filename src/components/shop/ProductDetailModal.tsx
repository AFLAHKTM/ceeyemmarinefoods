'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, ShoppingBag, ShieldCheck, ThermometerSnowflake, Sparkles, Check, ChevronRight, Utensils, Award, Info } from 'lucide-react';
import { Product, WeightOption } from '../../types/product';
import { useCart } from '../../context/CartContext';
import { useUI } from '../../context/UIContext';
import { RollingText } from '../motion/RollingText';

export const ProductDetailModal: React.FC = () => {
  const { selectedProduct, closeProductModal } = useUI();
  const { addItem, setIsCartOpen } = useCart();

  const [activeImage, setActiveImage] = useState<string>('');
  const [selectedWeight, setSelectedWeight] = useState<WeightOption | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'details' | 'origin' | 'cooking' | 'nutrition'>('details');
  const [isAdded, setIsAdded] = useState(false);

  useEffect(() => {
    if (selectedProduct) {
      setActiveImage(selectedProduct.gallery[0] || selectedProduct.image);
      setSelectedWeight(selectedProduct.weightOptions[0]);
      setQuantity(1);
      setActiveTab('details');
      setIsAdded(false);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedProduct]);

  if (!selectedProduct || !selectedWeight) return null;

  const handleAddToCart = (openCartDrawer = true) => {
    addItem(selectedProduct, selectedWeight, quantity);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
    if (!openCartDrawer) {
      setIsCartOpen(false);
    }
  };

  const handleBuyNow = () => {
    addItem(selectedProduct, selectedWeight, quantity);
    closeProductModal();
    setIsCartOpen(true);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeProductModal}
          className="fixed inset-0 bg-bucks-dark/85 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-5xl max-h-[92vh] flex flex-col bg-bucks-dark border border-bucks-cream/20 rounded-3xl shadow-2xl overflow-hidden z-10 text-bucks-cream"
        >
          {/* Close button */}
          <button
            onClick={closeProductModal}
            aria-label="Close modal"
            className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-bucks-card border border-bucks-cream/20 text-bucks-cream/70 hover:text-white hover:bg-bucks-orange transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Modal Scrollable Body */}
          <div className="overflow-y-auto p-5 sm:p-8 flex-1">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* LEFT: Image Gallery (5 cols) */}
              <div className="lg:col-span-6 space-y-4">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-bucks-dark/50 border border-bucks-cream/15 flex items-center justify-center">
                  {activeImage.endsWith('.png') ? (
                    <img
                      src={activeImage}
                      alt={selectedProduct.name}
                      className="w-full h-full object-contain p-4 transition-all duration-500"
                    />
                  ) : (
                    <div
                      className="w-full h-full bg-cover bg-center transition-all duration-500"
                      style={{ backgroundImage: `url(${activeImage})` }}
                    />
                  )}
                  {selectedProduct.badge && (
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-mono font-bold uppercase bg-bucks-orange text-bucks-dark shadow-lg">
                      {selectedProduct.badge}
                    </span>
                  )}
                </div>

                {/* Thumbnail strip */}
                <div className="flex items-center gap-3 overflow-x-auto pb-1">
                  {selectedProduct.gallery.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImage(img)}
                      className={`relative w-20 h-20 rounded-xl overflow-hidden shrink-0 border-2 transition-all ${
                        activeImage === img ? 'border-bucks-orange scale-95 shadow-md' : 'border-bucks-cream/15 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <div
                        className="w-full h-full bg-cover bg-center"
                        style={{ backgroundImage: `url(${img})` }}
                      />
                    </button>
                  ))}
                </div>

                {/* Cold Chain Guarantee Pill */}
                <div className="p-4 rounded-xl bg-bucks-card border border-bucks-cream/15 flex items-center gap-3 text-xs text-bucks-cream/80 font-mono">
                  <ThermometerSnowflake className="w-5 h-5 text-bucks-orange shrink-0" />
                  <div>
                    <span className="font-bold text-bucks-cream block">GUARANTEED SUB-ZERO DELIVERY</span>
                    <p className="text-[11px] text-bucks-cream/60">Bio-insulated thermal liner maintains -18°C up to 36 hours.</p>
                  </div>
                </div>
              </div>

              {/* RIGHT: Product Information & Purchase Controls (7 cols) */}
              <div className="lg:col-span-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2 font-mono">
                    <span className="text-xs uppercase tracking-widest text-bucks-orange font-bold">
                      [ {selectedProduct.category.replace('-', ' ')} ]
                    </span>
                    <div className="flex items-center gap-1.5 text-xs text-bucks-cream/70">
                      <Star className="w-4 h-4 text-bucks-orange fill-bucks-orange" />
                      <span className="font-bold text-bucks-cream">{selectedProduct.rating}</span>
                      <span className="text-bucks-cream/50">({selectedProduct.reviewsCount} reviews)</span>
                    </div>
                  </div>

                  <h1 className="font-serif font-black text-2xl sm:text-4xl text-bucks-cream tracking-tight uppercase leading-snug">
                    {selectedProduct.name}
                  </h1>

                  <p className="text-sm text-bucks-cream/70 font-sans mt-2 leading-relaxed">
                    {selectedProduct.subtitle}
                  </p>

                  {/* Pricing */}
                  <div className="mt-5 p-4 rounded-xl bg-bucks-card border border-bucks-cream/15 flex items-baseline justify-between font-mono">
                    <div>
                      <div className="flex items-baseline gap-2">
                        <span className="font-serif font-black text-3xl text-bucks-orange">
                          ₹{selectedWeight.price}
                        </span>
                        {selectedWeight.originalPrice && (
                          <span className="text-sm text-bucks-cream/40 line-through">
                            ₹{selectedWeight.originalPrice}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-bucks-cream/60 mt-0.5">
                        Inclusive of sub-zero cold transit & taxes
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-mono">
                      IN STOCK
                    </span>
                  </div>

                  {/* Weight Selector */}
                  <div className="mt-6">
                    <label className="block text-xs font-mono font-bold uppercase tracking-wider text-bucks-cream/80 mb-2">
                      SELECT PACK SIZE / WEIGHT
                    </label>
                    <div className="grid grid-cols-2 gap-2 sm:gap-3">
                      {selectedProduct.weightOptions.map((opt) => (
                        <button
                          key={opt.label}
                          onClick={() => setSelectedWeight(opt)}
                          className={`p-3 rounded-xl text-left border font-mono transition-all ${
                            selectedWeight.label === opt.label
                              ? 'bg-bucks-cream text-bucks-dark border-bucks-cream shadow-md'
                              : 'bg-bucks-card border-bucks-cream/15 text-bucks-cream/70 hover:text-bucks-cream hover:border-bucks-cream/40'
                          }`}
                        >
                          <p className="text-xs font-bold">{opt.label}</p>
                          <p className={`text-[11px] mt-0.5 ${selectedWeight.label === opt.label ? 'text-bucks-orange' : 'text-bucks-cream/50'}`}>₹{opt.price}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Quantity Counter */}
                  <div className="mt-6 flex items-center gap-4 font-mono">
                    <span className="text-xs font-bold uppercase tracking-wider text-bucks-cream/80">
                      QUANTITY:
                    </span>
                    <div className="flex items-center rounded-xl bg-bucks-card border border-bucks-cream/20 p-1">
                      <button
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        className="w-8 h-8 rounded-lg hover:bg-bucks-cream/10 text-bucks-cream font-bold flex items-center justify-center transition-colors"
                      >
                        -
                      </button>
                      <span className="w-10 text-center font-bold text-sm text-bucks-cream">
                        {quantity}
                      </span>
                      <button
                        onClick={() => setQuantity((q) => q + 1)}
                        className="w-8 h-8 rounded-lg hover:bg-bucks-cream/10 text-bucks-cream font-bold flex items-center justify-center transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Add to Cart & Buy Now Buttons */}
                  <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono">
                    <button
                      onClick={() => handleAddToCart(true)}
                      className={`group py-4 px-6 rounded-full font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all active:scale-98 ${
                        isAdded
                          ? 'bg-emerald-600 text-white'
                          : 'bg-bucks-orange hover:bg-bucks-cream hover:text-bucks-dark text-bucks-dark shadow-xl'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>ADDED TO TOTE</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-4 h-4 group-hover:scale-110 transition-transform" />
                          <RollingText text="ADD TO TOTE" />
                        </>
                      )}
                    </button>

                    <button
                      onClick={handleBuyNow}
                      className="group py-4 px-6 rounded-full font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 bg-bucks-cream hover:bg-bucks-orange text-bucks-dark hover:text-bucks-dark shadow-xl transition-all active:scale-98"
                    >
                      <RollingText text="BUY NOW" />
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>

                {/* Information Tabs */}
                <div className="mt-8 pt-6 border-t border-bucks-cream/15 font-mono">
                  <div className="flex items-center gap-2 border-b border-bucks-cream/15 pb-2 text-xs uppercase tracking-wider overflow-x-auto">
                    <button
                      onClick={() => setActiveTab('details')}
                      className={`py-1.5 px-3 rounded-full transition-colors ${
                        activeTab === 'details' ? 'bg-bucks-cream text-bucks-dark font-bold' : 'text-bucks-cream/50 hover:text-bucks-cream'
                      }`}
                    >
                      Overview
                    </button>
                    <button
                      onClick={() => setActiveTab('origin')}
                      className={`py-1.5 px-3 rounded-full transition-colors ${
                        activeTab === 'origin' ? 'bg-bucks-cream text-bucks-dark font-bold' : 'text-bucks-cream/50 hover:text-bucks-cream'
                      }`}
                    >
                      Origin & Processing
                    </button>
                    <button
                      onClick={() => setActiveTab('cooking')}
                      className={`py-1.5 px-3 rounded-full transition-colors ${
                        activeTab === 'cooking' ? 'bg-bucks-cream text-bucks-dark font-bold' : 'text-bucks-cream/50 hover:text-bucks-cream'
                      }`}
                    >
                      Culinary Tips
                    </button>
                    <button
                      onClick={() => setActiveTab('nutrition')}
                      className={`py-1.5 px-3 rounded-full transition-colors ${
                        activeTab === 'nutrition' ? 'bg-bucks-cream text-bucks-dark font-bold' : 'text-bucks-cream/50 hover:text-bucks-cream'
                      }`}
                    >
                      Nutrition
                    </button>
                  </div>

                  <div className="py-4 text-xs text-bucks-cream/80 leading-relaxed min-h-[100px]">
                    {activeTab === 'details' && (
                      <div className="space-y-2">
                        <p>{selectedProduct.description}</p>
                        <div className="pt-2 text-bucks-orange font-mono text-[11px]">
                          STORAGE: {selectedProduct.storageInstructions}
                        </div>
                      </div>
                    )}

                    {activeTab === 'origin' && (
                      <div className="space-y-3">
                        <div>
                          <span className="font-bold text-bucks-cream uppercase tracking-wider text-[11px] block">HARVEST LOCATION</span>
                          <p className="text-bucks-cream/70">{selectedProduct.origin}</p>
                        </div>
                        <div>
                          <span className="font-bold text-bucks-cream uppercase tracking-wider text-[11px] block">METHOD OF CATCH</span>
                          <p className="text-bucks-cream/70">{selectedProduct.catchMethod}</p>
                        </div>
                        <div>
                          <span className="font-bold text-bucks-cream uppercase tracking-wider text-[11px] block">HYGIENIC COLD PROCESSING</span>
                          <p className="text-bucks-cream/70">{selectedProduct.hygienicProcessing}</p>
                        </div>
                      </div>
                    )}

                    {activeTab === 'cooking' && (
                      <div className="space-y-2">
                        <p className="font-bold text-bucks-orange mb-1">CHEF-RECOMMENDED PREPARATIONS:</p>
                        <ul className="list-disc pl-4 space-y-1.5 text-bucks-cream/80">
                          {selectedProduct.cookingSuggestions.map((tip, idx) => (
                            <li key={idx}>{tip}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {activeTab === 'nutrition' && (
                      <div className="grid grid-cols-4 gap-2 text-center pt-1 font-mono">
                        <div className="p-2.5 rounded-xl bg-bucks-card border border-bucks-cream/15">
                          <span className="text-[10px] text-bucks-cream/50 uppercase block">Calories</span>
                          <span className="font-bold text-bucks-cream text-sm">{selectedProduct.nutrition.calories} kcal</span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-bucks-card border border-bucks-cream/15">
                          <span className="text-[10px] text-bucks-cream/50 uppercase block">Protein</span>
                          <span className="font-bold text-bucks-orange text-sm">{selectedProduct.nutrition.protein}</span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-bucks-card border border-bucks-cream/15">
                          <span className="text-[10px] text-bucks-cream/50 uppercase block">Total Fat</span>
                          <span className="font-bold text-bucks-cream text-sm">{selectedProduct.nutrition.fat}</span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-bucks-card border border-bucks-cream/15">
                          <span className="text-[10px] text-bucks-cream/50 uppercase block">Omega-3</span>
                          <span className="font-bold text-emerald-400 text-sm">{selectedProduct.nutrition.omega3}</span>
                        </div>
                      </div>
                    )}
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
