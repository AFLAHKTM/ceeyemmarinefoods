'use client';

import React, { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ShoppingBag, Star, Check } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { useCart } from '../../context/CartContext';
import { useUI } from '../../context/UIContext';
import { MaskedText } from '../motion/MaskedText';
import { RollingText } from '../motion/RollingText';

export const FeaturedShowcaseSlider: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [addedId, setAddedId] = useState<string | null>(null);

  const { addItem } = useCart();
  const { openProductModal } = useUI();

  const showcaseProducts = PRODUCTS.slice(0, 7);

  const handleScroll = () => {
    if (!containerRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = containerRef.current;
    const maxScroll = scrollWidth - clientWidth;
    if (maxScroll > 0) {
      setScrollProgress((scrollLeft / maxScroll) * 100);
    }
  };

  const scrollByAmount = (direction: 'left' | 'right') => {
    if (!containerRef.current) return;
    const scrollAmount = direction === 'left' ? -380 : 380;
    containerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  };

  const handleQuickAdd = (product: typeof PRODUCTS[0], e: React.MouseEvent) => {
    e.stopPropagation();
    addItem(product, product.weightOptions[0], 1);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1800);
  };

  return (
    <section className="py-24 bg-bucks-dark text-bucks-cream relative overflow-hidden border-t border-bucks-cream/10 select-none">
      {/* Background Dots */}
      <div className="absolute inset-0 bucks-dot-grid opacity-30 pointer-events-none" />

      {/* Header & Controls */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:pl-16 mb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-bucks-cream/20 text-bucks-cream text-[11px] font-mono font-bold uppercase tracking-widest mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-bucks-orange" />
              <span>THE HARVEST SLIDER • SMALL BATCH</span>
            </div>
            <MaskedText
              tag="h2"
              text="SIGNATURE FLEET CUTS."
              charByChar
              delay={0.1}
              className="font-serif font-black text-4xl sm:text-6xl text-bucks-cream tracking-tight uppercase leading-[0.95]"
            />
          </div>

          {/* Navigation Controls & Progress Track */}
          <div className="flex items-center gap-4 self-start md:self-auto">
            {/* Progress line */}
            <div className="w-24 sm:w-36 h-[2px] bg-bucks-cream/15 rounded-full overflow-hidden">
              <div
                className="h-full bg-bucks-orange transition-all duration-150"
                style={{ width: `${Math.max(12, scrollProgress)}%` }}
              />
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => scrollByAmount('left')}
                aria-label="Scroll left"
                className="w-11 h-11 rounded-full border border-bucks-cream/30 hover:border-bucks-cream hover:bg-bucks-cream hover:text-bucks-dark text-bucks-cream flex items-center justify-center transition-all active:scale-95"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => scrollByAmount('right')}
                aria-label="Scroll right"
                className="w-11 h-11 rounded-full border border-bucks-cream/30 hover:border-bucks-cream hover:bg-bucks-cream hover:text-bucks-dark text-bucks-cream flex items-center justify-center transition-all active:scale-95"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal Draggable Slider (Bucks Sauce Signature Feature) */}
      <div
        ref={containerRef}
        onScroll={handleScroll}
        data-cursor="DRAG"
        className="flex gap-6 overflow-x-auto px-4 sm:px-6 lg:px-8 xl:pl-16 max-w-7xl mx-auto no-scrollbar pb-8 cursor-grab active:cursor-grabbing"
      >
        {showcaseProducts.map((product, idx) => (
          <div
            key={product.id}
            onClick={() => openProductModal(product)}
            className="group relative flex-none w-[300px] sm:w-[350px] rounded-3xl bg-bucks-card text-bucks-cream p-6 flex flex-col justify-between shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer border border-bucks-orange/25 hover:border-bucks-orange/60"
          >
            {/* Card Top: Numbering & Rating */}
            <div className="flex items-center justify-between pb-3 border-b border-bucks-cream/10 text-[11px] font-mono">
              <span className="font-bold text-bucks-orange">
                [ 0{idx + 1} / 07 ]
              </span>
              <div className="flex items-center gap-1 text-bucks-cream font-semibold">
                <Star className="w-3 h-3 text-bucks-orange fill-bucks-orange" />
                <span>{product.rating}</span>
                <span className="text-bucks-cream/50">({product.reviewsCount})</span>
              </div>
            </div>

            {/* Product Cutout Image Container */}
            <div className="relative aspect-[4/3] my-4 overflow-hidden rounded-2xl bg-bucks-dark/70 border border-bucks-cream/10 flex items-center justify-center">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-contain p-2 transition-transform duration-700 ease-out group-hover:scale-108"
              />
              {/* Product Badge Pill */}
              <div className="absolute top-3 left-3">
                <span className="px-2.5 py-1 rounded-full text-[9px] font-mono font-bold uppercase tracking-wider bg-bucks-orange text-bucks-dark">
                  {product.badge || 'WILD CATCH'}
                </span>
              </div>
            </div>

            {/* Product Details */}
            <div className="space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-widest text-bucks-cream/55 block">
                {product.category.toUpperCase()} • {product.origin.split('(')[0].trim()}
              </span>

              <h3 className="font-serif font-black text-xl sm:text-2xl text-bucks-cream tracking-tight uppercase group-hover:text-bucks-orange transition-colors line-clamp-1 leading-tight">
                {product.name}
              </h3>

              {/* Texture & Flavor Index */}
              <div className="py-2 px-3 rounded-xl bg-bucks-dark/80 border border-bucks-orange/20 font-mono text-[10px] text-bucks-cream/75 flex items-center justify-between">
                <span>PROFILE</span>
                <span className="font-bold uppercase text-bucks-orange">
                  {idx % 2 === 0 ? 'FIRM & SWEET SNAP' : 'FLAKY & RICH BRINE'}
                </span>
              </div>
            </div>

            {/* Price & Add to Tote Pill */}
            <div className="mt-5 pt-4 border-t border-bucks-cream/10 flex items-center justify-between">
              <div>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-mono font-black text-xl text-bucks-cream">
                    ₹{product.price}
                  </span>
                  {product.originalPrice && (
                    <span className="font-mono text-xs text-bucks-cream/45 line-through">
                      ₹{product.originalPrice}
                    </span>
                  )}
                </div>
                <span className="font-mono text-[10px] text-bucks-cream/55 block">
                  {product.weight}
                </span>
              </div>

              <button
                onClick={(e) => handleQuickAdd(product, e)}
                aria-label={`Add ${product.name} to tote`}
                className={`group px-5 py-2.5 rounded-full font-mono font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-all duration-200 active:scale-95 ${
                  addedId === product.id
                    ? 'bg-emerald-600 text-white'
                    : 'bg-bucks-orange hover:bg-bucks-cream text-bucks-dark shadow-lg shadow-black/40'
                }`}
              >
                {addedId === product.id ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>IN TOTE</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
                    <RollingText text="ADD TO TOTE" />
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
