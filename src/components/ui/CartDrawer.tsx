'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, ShoppingBag, ArrowRight, ShieldCheck, ThermometerSnowflake, Plus, Minus, Sparkles, Box } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useUI } from '../../context/UIContext';
import { PRODUCTS } from '../../data/products';
import { RollingText } from '../motion/RollingText';

export const CartDrawer: React.FC = () => {
  const {
    items,
    bundles,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeItem,
    updateBundleQuantity,
    removeBundle,
    subtotal,
    freeShippingThreshold,
    freeShippingProgress,
    amountNeededForFreeShipping,
    setIsCheckoutModalOpen,
    addItem,
  } = useCart();

  const { scrollToSection } = useUI();

  // Recommendations: products not already in the cart
  const currentProductIds = items.map((i) => i.product.id);
  const recommendations = PRODUCTS.filter((p) => !currentProductIds.includes(p.id)).slice(0, 3);

  const handleCheckoutClick = () => {
    setIsCheckoutModalOpen(true);
  };

  const handleShopNow = () => {
    setIsCartOpen(false);
    scrollToSection('shop-section');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-[140] overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-bucks-dark/85 backdrop-blur-md"
          />

          {/* Slide-out drawer */}
          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="w-screen max-w-md bg-bucks-dark text-bucks-cream border-l border-bucks-cream/20 shadow-2xl flex flex-col justify-between"
            >
              {/* Header */}
              <div className="p-6 border-b border-bucks-cream/15">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <ShoppingBag className="w-5 h-5 text-bucks-orange" />
                    <h2 className="font-serif font-black text-2xl text-bucks-cream uppercase tracking-tight">
                      YOUR TOTE [{items.length + bundles.length}]
                    </h2>
                  </div>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    aria-label="Close cart"
                    className="p-2 rounded-full border border-bucks-cream/20 hover:border-bucks-cream hover:text-white text-bucks-cream/60 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Free Shipping Progress Bar */}
                <div className="mt-4 pt-3 border-t border-bucks-cream/10">
                  <div className="flex items-center justify-between text-xs font-mono mb-1.5">
                    <span className="text-bucks-cream/80">
                      {amountNeededForFreeShipping === 0 ? (
                        <span className="text-emerald-400 font-semibold flex items-center gap-1">
                          <Sparkles className="w-3.5 h-3.5" />
                          UNLOCKED FREE COLD DELIVERY!
                        </span>
                      ) : (
                        <span>
                          ADD <strong className="text-bucks-cream font-bold">₹{amountNeededForFreeShipping}</strong> FOR FREE COLD TRANSIT
                        </span>
                      )}
                    </span>
                    <span className="font-mono text-xs text-bucks-orange">{freeShippingProgress}%</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-bucks-cream/10 overflow-hidden">
                    <div
                      className="h-full bg-bucks-orange transition-all duration-300"
                      style={{ width: `${freeShippingProgress}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Scrollable Cart Items */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {items.length === 0 && bundles.length === 0 ? (
                  <div className="text-center py-16 space-y-4">
                    <div className="w-16 h-16 rounded-2xl bg-bucks-card border border-bucks-cream/15 flex items-center justify-center mx-auto text-bucks-cream/40">
                      <ShoppingBag className="w-8 h-8" />
                    </div>
                    <p className="font-serif font-bold text-bucks-cream text-lg">Your tote is empty</p>
                    <p className="text-xs text-bucks-cream/60 max-w-xs mx-auto font-mono">
                      Explore our cold-harvest catch and customized seafood boxes prepared for modern life.
                    </p>
                    <button
                      onClick={handleShopNow}
                      className="mt-4 px-6 py-3 rounded-full bg-bucks-orange hover:bg-bucks-cream hover:text-bucks-dark text-bucks-dark font-mono font-bold text-xs uppercase tracking-widest transition-all shadow-lg"
                    >
                      EXPLORE SEAFOOD
                    </button>
                  </div>
                ) : (
                  <>
                    {/* Bundles Section */}
                    {bundles.map((bundle) => (
                      <div
                        key={bundle.id}
                        className="p-4 rounded-2xl bg-bucks-card border border-bucks-cream/15 space-y-3"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5">
                            <Box className="w-4 h-4 text-bucks-orange" />
                            <span className="font-mono font-bold text-xs text-bucks-cream uppercase">
                              {bundle.name}
                            </span>
                          </div>
                          <button
                            onClick={() => removeBundle(bundle.id)}
                            className="text-bucks-cream/40 hover:text-bucks-orange transition-colors p-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="text-[11px] text-bucks-cream/80 space-y-1 bg-bucks-dark/80 p-2.5 rounded-xl font-mono border border-bucks-cream/10">
                          <p>🐟 {bundle.items.fish.name}</p>
                          <p>🦐 {bundle.items.prawn.name}</p>
                          <p>🦀 {bundle.items.shellfish.name}</p>
                          <p>🥘 {bundle.items.readyToCook.name}</p>
                        </div>

                        <div className="flex items-center justify-between pt-1 font-mono">
                          <div className="flex items-center gap-2">
                            <div className="flex items-center rounded-lg bg-bucks-dark border border-bucks-cream/20">
                              <button
                                onClick={() => updateBundleQuantity(bundle.id, -1)}
                                className="w-6 h-6 flex items-center justify-center text-white text-xs hover:bg-white/10"
                              >
                                -
                              </button>
                              <span className="w-6 text-center text-xs font-bold text-white">
                                {bundle.quantity}
                              </span>
                              <button
                                onClick={() => updateBundleQuantity(bundle.id, 1)}
                                className="w-6 h-6 flex items-center justify-center text-white text-xs hover:bg-white/10"
                              >
                                +
                              </button>
                            </div>
                            <span className="text-[10px] text-slate-400">
                              ({(bundle.totalWeightGrams / 1000).toFixed(1)}kg)
                            </span>
                          </div>

                          <div className="text-right">
                            <span className="font-mono font-bold text-sm text-bucks-orange">
                              ₹{bundle.bundlePrice * bundle.quantity}
                            </span>
                            <span className="text-[10px] text-bucks-cream/40 line-through block font-mono">
                              ₹{bundle.originalPrice * bundle.quantity}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}

                    {/* Standard Items Section */}
                    {items.map((item) => (
                      <div
                        key={item.id}
                        className="flex gap-3 p-3 rounded-2xl bg-bucks-card border border-bucks-cream/15 items-center"
                      >
                        <div
                          className="w-16 h-16 rounded-xl bg-cover bg-center shrink-0 border border-bucks-cream/10"
                          style={{ backgroundImage: `url(${item.product.image})` }}
                        />

                        <div className="flex-1 min-w-0">
                          <h4 className="font-serif font-bold text-xs text-bucks-cream truncate">
                            {item.product.name}
                          </h4>
                          <p className="text-[10px] font-mono text-bucks-orange">
                            {item.selectedWeight.label}
                          </p>

                          <div className="flex items-center justify-between mt-2 font-mono">
                            <div className="flex items-center rounded-lg bg-bucks-dark border border-bucks-cream/20">
                              <button
                                onClick={() => updateQuantity(item.id, -1)}
                                className="w-6 h-6 flex items-center justify-center text-bucks-cream text-xs hover:bg-bucks-cream/10"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-6 text-center text-xs font-bold text-bucks-cream">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.id, 1)}
                                className="w-6 h-6 flex items-center justify-center text-bucks-cream text-xs hover:bg-bucks-cream/10"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            <span className="font-mono font-bold text-xs text-bucks-cream">
                              ₹{item.selectedWeight.price * item.quantity}
                            </span>
                          </div>
                        </div>

                        <button
                          onClick={() => removeItem(item.id)}
                          className="p-1.5 text-bucks-cream/40 hover:text-bucks-orange transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}

                    {/* Cross-Sell Carousel "YOU MAY ALSO LIKE" */}
                    {recommendations.length > 0 && (
                      <div className="mt-6 pt-5 border-t border-bucks-cream/15">
                        <div className="flex items-center justify-between mb-3 font-mono">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-bucks-orange">
                            YOU MAY ALSO LIKE
                          </span>
                          <span className="text-[10px] text-bucks-cream/60">Cold-pack pairing</span>
                        </div>

                        <div className="space-y-2">
                          {recommendations.map((rec) => (
                            <div
                              key={rec.id}
                              className="flex items-center justify-between p-2.5 rounded-xl bg-bucks-card border border-bucks-cream/15"
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <div
                                  className="w-10 h-10 rounded-lg bg-cover bg-center shrink-0 border border-bucks-cream/10"
                                  style={{ backgroundImage: `url(${rec.image})` }}
                                />
                                <div className="truncate">
                                  <p className="text-[11px] font-serif font-bold text-bucks-cream truncate">{rec.name}</p>
                                  <p className="text-[10px] text-bucks-orange font-mono font-semibold">₹{rec.price}</p>
                                </div>
                              </div>

                              <button
                                onClick={() => addItem(rec, rec.weightOptions[0], 1)}
                                className="px-2.5 py-1.5 rounded-full bg-bucks-cream/10 border border-bucks-cream/20 text-bucks-cream hover:bg-bucks-orange hover:text-bucks-dark text-[10px] font-mono font-bold uppercase tracking-wider transition-colors shrink-0"
                              >
                                + Add
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>

              {/* Bottom Footer & Checkout CTA */}
              {subtotal > 0 && (
                <div className="p-6 bg-bucks-dark border-t border-bucks-cream/15 space-y-4 font-mono text-xs">
                  <div className="space-y-2 text-bucks-cream/70">
                    <div className="flex justify-between">
                      <span>ITEM SUBTOTAL</span>
                      <span className="text-bucks-cream font-bold">₹{subtotal}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>DRY ICE & THERMAL LINER</span>
                      <span className="text-emerald-400 font-bold">INCLUDED</span>
                    </div>
                    <div className="flex justify-between">
                      <span>-18°C COLD TRANSIT</span>
                      <span className="text-bucks-cream">
                        {subtotal >= freeShippingThreshold ? 'FREE' : '₹99'}
                      </span>
                    </div>
                    <div className="pt-3 border-t border-bucks-cream/15 flex justify-between text-base font-bold text-bucks-cream">
                      <span>TOTAL DUE</span>
                      <span className="font-mono font-black text-bucks-orange text-xl">
                        ₹{subtotal >= freeShippingThreshold ? subtotal : subtotal + 99}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={handleCheckoutClick}
                    className="group w-full py-4 rounded-full bg-bucks-cream hover:bg-bucks-orange text-bucks-dark hover:text-bucks-dark font-mono font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-2xl transition-all duration-200 active:scale-98"
                  >
                    <RollingText text="PROCEED TO CHECKOUT" />
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <div className="flex items-center justify-center gap-2 text-[10px] text-bucks-cream/50 uppercase">
                    <ThermometerSnowflake className="w-3.5 h-3.5 text-bucks-orange" />
                    <span>UNBROKEN COLD CHAIN GUARANTEE (-18°C)</span>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
