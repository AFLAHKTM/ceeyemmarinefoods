'use client';

import React, { useState } from 'react';
import { ShoppingBag, Eye, Star, Check } from 'lucide-react';
import { Product, WeightOption } from '../../types/product';
import { useCart } from '../../context/CartContext';
import { useUI } from '../../context/UIContext';
import { TiltCard } from '../motion/TiltCard';
import { RollingText } from '../motion/RollingText';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [selectedWeight, setSelectedWeight] = useState<WeightOption>(product.weightOptions[0]);
  const [isAddedAnimation, setIsAddedAnimation] = useState(false);
  const { addItem } = useCart();
  const { openProductModal } = useUI();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem(product, selectedWeight, 1);
    setIsAddedAnimation(true);
    setTimeout(() => setIsAddedAnimation(false), 1800);
  };

  return (
    <TiltCard maxTilt={5} scaleOnHover={1.02} glare={false} className="h-full">
      <div
        data-cursor="VIEW"
        onClick={() => openProductModal(product)}
        className="group relative flex flex-col h-full bg-bucks-card rounded-3xl border border-bucks-cream/15 hover:border-bucks-orange transition-all duration-300 overflow-hidden shadow-2xl cursor-pointer"
      >
        {/* Top Image Container with Hover Zoom */}
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-bucks-dark/50 flex items-center justify-center">
          {product.image.endsWith('.png') ? (
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-contain p-3 transition-transform duration-700 ease-out group-hover:scale-108"
            />
          ) : (
            <div
              className="w-full h-full bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-108"
              style={{ backgroundImage: `url(${product.image})` }}
            />
          )}

          {/* Badge */}
          {product.badge && (
            <div className="absolute top-3.5 left-3.5 z-10">
              <span className="px-2.5 py-1 rounded-full text-[9px] font-mono font-bold tracking-widest uppercase bg-bucks-orange text-bucks-dark shadow-lg">
                {product.badge}
              </span>
            </div>
          )}

          {/* Rating Pill */}
          <div className="absolute top-3.5 right-3.5 z-10 flex items-center gap-1 px-2.5 py-1 rounded-full bg-bucks-dark/80 backdrop-blur-md border border-bucks-cream/20 text-[10px] font-mono font-semibold text-bucks-cream">
            <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
            <span>{product.rating.toFixed(1)}</span>
          </div>

          {/* Quick View Floating Action */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              openProductModal(product);
            }}
            aria-label="Quick View Product"
            className="absolute bottom-3.5 right-3.5 z-10 w-8 h-8 rounded-full bg-bucks-dark/90 hover:bg-bucks-orange text-bucks-cream flex items-center justify-center backdrop-blur-md border border-bucks-cream/20 opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0"
          >
            <Eye className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Product Content Details */}
        <div className="p-5 flex flex-col flex-grow justify-between text-left">
          <div>
            {/* Origin & Species */}
            <p className="text-[10px] uppercase font-mono tracking-widest text-bucks-orange font-bold mb-1">
              {product.origin.split('(')[0].trim()}
            </p>

            <h3 className="font-serif font-black text-xl text-bucks-cream group-hover:text-bucks-orange transition-colors line-clamp-1 leading-tight uppercase">
              {product.name}
            </h3>

            <p className="text-xs font-mono text-bucks-cream/70 mt-1 line-clamp-2 leading-relaxed">
              {product.subtitle}
            </p>

            {/* Weight selector pills */}
            <div className="mt-3.5 flex flex-wrap gap-1.5" onClick={(e) => e.stopPropagation()}>
              {product.weightOptions.map((opt) => (
                <button
                  key={opt.label}
                  onClick={() => setSelectedWeight(opt)}
                  className={`px-2 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider transition-all ${
                    selectedWeight.label === opt.label
                      ? 'bg-bucks-cream text-bucks-dark font-bold'
                      : 'border border-bucks-cream/20 text-bucks-cream/60 hover:text-bucks-cream hover:border-bucks-cream/50'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Pricing & Cart Action */}
          <div className="mt-5 pt-4 border-t border-bucks-cream/15 flex items-center justify-between">
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="font-mono font-black text-lg text-bucks-cream">
                  ₹{selectedWeight.price}
                </span>
                {selectedWeight.originalPrice && (
                  <span className="font-mono text-xs text-bucks-cream/40 line-through">
                    ₹{selectedWeight.originalPrice}
                  </span>
                )}
              </div>
              <p className="text-[10px] font-mono text-bucks-cream/50">
                {selectedWeight.label}
              </p>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              aria-label={`Add ${product.name} to tote`}
              className={`group/btn flex items-center justify-center gap-1.5 px-4 py-2 rounded-full font-mono font-bold text-xs uppercase tracking-wider transition-all active:scale-95 ${
                isAddedAnimation
                  ? 'bg-emerald-600 text-white'
                  : 'bg-bucks-cream hover:bg-bucks-orange text-bucks-dark hover:text-bucks-dark shadow-md'
              }`}
            >
              {isAddedAnimation ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>IN TOTE</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-3.5 h-3.5 group-hover/btn:scale-110 transition-transform" />
                  <RollingText text="ADD" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </TiltCard>
  );
};
