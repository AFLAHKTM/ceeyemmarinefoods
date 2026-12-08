'use client';

import React, { useState } from 'react';
import { Sparkles, Check, ShoppingBag, Scale } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { Product } from '../../types/product';
import { useCart } from '../../context/CartContext';
import { MaskedText } from '../motion/MaskedText';
import { RollingText } from '../motion/RollingText';

// Filter products for each slot
const FISH_OPTIONS = PRODUCTS.filter((p) => p.category === 'fresh-fish');
const PRAWN_OPTIONS = PRODUCTS.filter((p) => p.category === 'prawns-shrimp');
const SHELLFISH_OPTIONS = PRODUCTS.filter((p) => p.category === 'crab-lobster' || p.category === 'squid-octopus');
const RTC_OPTIONS = PRODUCTS.filter((p) => p.category === 'ready-to-cook');

export const BundleBuilder: React.FC = () => {
  const { addBundle } = useCart();

  const [selectedFish, setSelectedFish] = useState<Product | null>(FISH_OPTIONS[0] || null);
  const [selectedPrawn, setSelectedPrawn] = useState<Product | null>(PRAWN_OPTIONS[0] || null);
  const [selectedShellfish, setSelectedShellfish] = useState<Product | null>(SHELLFISH_OPTIONS[0] || null);
  const [selectedRTC, setSelectedRTC] = useState<Product | null>(RTC_OPTIONS[0] || null);
  const [activeSlot, setActiveSlot] = useState<'fish' | 'prawn' | 'shellfish' | 'rtc'>('fish');
  const [isBoxAdded, setIsBoxAdded] = useState(false);

  // Math calculations
  const originalTotal =
    (selectedFish?.price || 0) +
    (selectedPrawn?.price || 0) +
    (selectedShellfish?.price || 0) +
    (selectedRTC?.price || 0);

  const discountRate = 0.15; // 15% bundle savings
  const bundleDiscount = Math.round(originalTotal * discountRate);
  const bundlePrice = originalTotal - bundleDiscount;

  const totalWeightGrams =
    (selectedFish?.weightGrams || 500) +
    (selectedPrawn?.weightGrams || 500) +
    (selectedShellfish?.weightGrams || 450) +
    (selectedRTC?.weightGrams || 400);

  const isComplete = Boolean(selectedFish && selectedPrawn && selectedShellfish && selectedRTC);

  const handleAddBundleToCart = () => {
    if (!isComplete || !selectedFish || !selectedPrawn || !selectedShellfish || !selectedRTC) return;

    addBundle({
      name: 'Custom Chef Curated Seafood Box',
      items: {
        fish: selectedFish,
        prawn: selectedPrawn,
        shellfish: selectedShellfish,
        readyToCook: selectedRTC,
      },
      totalWeightGrams,
      originalPrice: originalTotal,
      bundlePrice,
    });

    setIsBoxAdded(true);
    setTimeout(() => setIsBoxAdded(false), 2000);
  };

  return (
    <section id="seafood-box-builder" className="py-24 bg-bucks-dark text-bucks-cream relative overflow-hidden border-t border-bucks-cream/10 select-none">
      <div className="absolute inset-0 bucks-dot-grid opacity-25 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:pl-16 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-bucks-cream/20 text-bucks-cream text-[11px] font-mono font-bold uppercase tracking-widest mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-bucks-orange" />
            <span>THE CURATED TOTE • SAVE 15%</span>
          </div>
          <MaskedText
            tag="h2"
            text="BUILD YOUR SEAFOOD BOX."
            charByChar
            delay={0.1}
            className="font-serif font-black text-4xl sm:text-6xl text-bucks-cream tracking-tight uppercase leading-[0.95]"
          />
          <p className="text-bucks-cream/70 text-xs sm:text-sm mt-4 font-mono uppercase tracking-wide leading-relaxed">
            CHOOSE 1 PRIME FISH, 1 TIGER PRAWN CUT, 1 CRUSTACEAN/CALAMARI, AND 1 CHEF MARINADE. FLASH-FROZEN TOGETHER AT -18°C.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: 4-Slot Configurator & Selection Pool (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Slot Tab Controls */}
            <div className="grid grid-cols-4 gap-2 bg-bucks-card p-2 rounded-2xl border border-bucks-cream/15 font-mono text-xs uppercase">
              <button
                onClick={() => setActiveSlot('fish')}
                className={`py-3 px-2 rounded-xl text-center font-bold tracking-wider transition-all flex flex-col items-center gap-1 ${
                  activeSlot === 'fish'
                    ? 'bg-bucks-orange text-bucks-dark font-black shadow-md'
                    : 'text-bucks-cream/60 hover:text-bucks-cream'
                }`}
              >
                <span>01. Fish</span>
                {selectedFish && <span className={`w-1.5 h-1.5 rounded-full ${activeSlot === 'fish' ? 'bg-bucks-dark' : 'bg-bucks-orange'}`} />}
              </button>

              <button
                onClick={() => setActiveSlot('prawn')}
                className={`py-3 px-2 rounded-xl text-center font-bold tracking-wider transition-all flex flex-col items-center gap-1 ${
                  activeSlot === 'prawn'
                    ? 'bg-bucks-orange text-bucks-dark font-black shadow-md'
                    : 'text-bucks-cream/60 hover:text-bucks-cream'
                }`}
              >
                <span>02. Prawn</span>
                {selectedPrawn && <span className={`w-1.5 h-1.5 rounded-full ${activeSlot === 'prawn' ? 'bg-bucks-dark' : 'bg-bucks-orange'}`} />}
              </button>

              <button
                onClick={() => setActiveSlot('shellfish')}
                className={`py-3 px-2 rounded-xl text-center font-bold tracking-wider transition-all flex flex-col items-center gap-1 ${
                  activeSlot === 'shellfish'
                    ? 'bg-bucks-orange text-bucks-dark font-black shadow-md'
                    : 'text-bucks-cream/60 hover:text-bucks-cream'
                }`}
              >
                <span>03. Shell</span>
                {selectedShellfish && <span className={`w-1.5 h-1.5 rounded-full ${activeSlot === 'shellfish' ? 'bg-bucks-dark' : 'bg-bucks-orange'}`} />}
              </button>

              <button
                onClick={() => setActiveSlot('rtc')}
                className={`py-3 px-2 rounded-xl text-center font-bold tracking-wider transition-all flex flex-col items-center gap-1 ${
                  activeSlot === 'rtc'
                    ? 'bg-bucks-orange text-bucks-dark font-black shadow-md'
                    : 'text-bucks-cream/60 hover:text-bucks-cream'
                }`}
              >
                <span>04. Kit</span>
                {selectedRTC && <span className={`w-1.5 h-1.5 rounded-full ${activeSlot === 'rtc' ? 'bg-bucks-dark' : 'bg-bucks-orange'}`} />}
              </button>
            </div>

            {/* Slot Product Options Grid */}
            <div className="bg-bucks-card p-6 rounded-3xl border border-bucks-cream/15">
              <div className="flex items-center justify-between mb-4 font-mono text-[11px] uppercase">
                <span className="font-bold text-bucks-orange">
                  [ ACTIVE SELECTION: {activeSlot.toUpperCase()} ]
                </span>
                <span className="text-bucks-cream/50">CLICK TO SELECT</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(activeSlot === 'fish'
                  ? FISH_OPTIONS
                  : activeSlot === 'prawn'
                  ? PRAWN_OPTIONS
                  : activeSlot === 'shellfish'
                  ? SHELLFISH_OPTIONS
                  : RTC_OPTIONS
                ).map((product) => {
                  const isSelected =
                    (activeSlot === 'fish' && selectedFish?.id === product.id) ||
                    (activeSlot === 'prawn' && selectedPrawn?.id === product.id) ||
                    (activeSlot === 'shellfish' && selectedShellfish?.id === product.id) ||
                    (activeSlot === 'rtc' && selectedRTC?.id === product.id);

                  return (
                    <div
                      key={product.id}
                      data-cursor="SELECT"
                      onClick={() => {
                        if (activeSlot === 'fish') setSelectedFish(product);
                        if (activeSlot === 'prawn') setSelectedPrawn(product);
                        if (activeSlot === 'shellfish') setSelectedShellfish(product);
                        if (activeSlot === 'rtc') setSelectedRTC(product);
                      }}
                      className={`relative flex items-center gap-3.5 p-3 rounded-2xl border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-bucks-orange/15 text-bucks-cream border-bucks-orange shadow-xl'
                          : 'bg-bucks-dark/60 text-bucks-cream border-bucks-cream/15 hover:border-bucks-orange/40'
                      }`}
                    >
                      <div
                        className="w-14 h-14 rounded-xl bg-cover bg-center shrink-0 border border-black/10"
                        style={{ backgroundImage: `url(${product.image})` }}
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-serif font-black text-sm truncate uppercase">
                          {product.name}
                        </h4>
                        <p className="text-[10px] font-mono truncate mt-0.5 text-bucks-cream/60">
                          {product.weight}
                        </p>
                        <p className={`text-xs font-mono font-bold mt-1 ${isSelected ? 'text-bucks-orange' : 'text-bucks-cream'}`}>
                          ₹{product.price}
                        </p>
                      </div>

                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 border ${
                          isSelected
                            ? 'bg-bucks-orange text-bucks-dark border-bucks-orange'
                            : 'border-bucks-cream/30 text-transparent'
                        }`}
                      >
                        <Check className="w-3 h-3" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT: Box Summary Ticket in Obsidian Black & Gold (5 cols) */}
          <div className="lg:col-span-5 bg-bucks-card text-bucks-cream p-6 sm:p-8 rounded-3xl shadow-2xl relative border-2 border-bucks-orange/35">
            <div className="flex items-center justify-between pb-5 border-b border-bucks-cream/15">
              <div className="flex items-center gap-2">
                <span className="font-serif font-black text-xl text-bucks-cream uppercase">
                  THE OCEAN TICKET
                </span>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-bucks-orange text-bucks-dark uppercase">
                15% DISCOUNT
              </span>
            </div>

            {/* Slot Preview List */}
            <div className="space-y-3 py-6 border-b border-bucks-cream/15 font-mono text-xs">
              {/* Fish Slot */}
              <div className="flex items-center justify-between py-1 border-b border-dashed border-bucks-cream/15">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-bucks-orange">[ 01 ]</span>
                  <span className="font-bold text-bucks-cream">
                    {selectedFish ? selectedFish.name : 'Select Fish'}
                  </span>
                </div>
                <span className="font-mono text-bucks-cream font-bold">
                  {selectedFish ? `₹${selectedFish.price}` : '—'}
                </span>
              </div>

              {/* Prawn Slot */}
              <div className="flex items-center justify-between py-1 border-b border-dashed border-bucks-cream/15">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-bucks-orange">[ 02 ]</span>
                  <span className="font-bold text-bucks-cream">
                    {selectedPrawn ? selectedPrawn.name : 'Select Prawn'}
                  </span>
                </div>
                <span className="font-mono text-bucks-cream font-bold">
                  {selectedPrawn ? `₹${selectedPrawn.price}` : '—'}
                </span>
              </div>

              {/* Shellfish Slot */}
              <div className="flex items-center justify-between py-1 border-b border-dashed border-bucks-cream/15">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-bucks-orange">[ 03 ]</span>
                  <span className="font-bold text-bucks-cream">
                    {selectedShellfish ? selectedShellfish.name : 'Select Shellfish'}
                  </span>
                </div>
                <span className="font-mono text-bucks-cream font-bold">
                  {selectedShellfish ? `₹${selectedShellfish.price}` : '—'}
                </span>
              </div>

              {/* RTC Slot */}
              <div className="flex items-center justify-between py-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-bucks-orange">[ 04 ]</span>
                  <span className="font-bold text-bucks-cream">
                    {selectedRTC ? selectedRTC.name : 'Select Kit'}
                  </span>
                </div>
                <span className="font-mono text-bucks-cream font-bold">
                  {selectedRTC ? `₹${selectedRTC.price}` : '—'}
                </span>
              </div>
            </div>

            {/* Calculations Breakdown */}
            <div className="py-5 space-y-2 text-xs font-mono">
              <div className="flex items-center justify-between text-bucks-cream/70">
                <span className="flex items-center gap-1.5">
                  <Scale className="w-3.5 h-3.5 text-bucks-orange" />
                  TOTAL NET WEIGHT
                </span>
                <span className="font-bold text-bucks-cream">
                  {(totalWeightGrams / 1000).toFixed(2)} KG
                </span>
              </div>

              <div className="flex items-center justify-between text-bucks-cream/70">
                <span>ITEMIZED TOTAL</span>
                <span className="line-through">₹{originalTotal}</span>
              </div>

              <div className="flex items-center justify-between text-bucks-orange font-bold">
                <span>SEAFOOD BOX SAVINGS</span>
                <span>-₹{bundleDiscount}</span>
              </div>

              <div className="pt-4 border-t border-bucks-cream/15 flex items-baseline justify-between">
                <div>
                  <span className="font-serif font-black text-base text-bucks-cream uppercase block">
                    TOTAL TOTE PRICE
                  </span>
                  <span className="text-[10px] font-mono text-bucks-cream/55">Includes insulated cold-box</span>
                </div>
                <span className="font-mono font-black text-3xl text-bucks-orange">
                  ₹{bundlePrice}
                </span>
              </div>
            </div>

            {/* Add Box to Cart CTA */}
            <button
              onClick={handleAddBundleToCart}
              disabled={!isComplete}
              className={`group w-full mt-2 py-4 rounded-full font-mono font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all active:scale-98 shadow-xl ${
                isBoxAdded
                  ? 'bg-emerald-700 text-white'
                  : 'bg-bucks-orange hover:bg-bucks-cream text-bucks-dark shadow-black/40'
              }`}
            >
              {isBoxAdded ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>SEAFOOD BOX IN TOTE</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  <RollingText text={`ADD BOX TO TOTE (₹${bundlePrice})`} />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
