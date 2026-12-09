'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { ShoppingBag, ArrowRight, Sparkles } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useUI } from '../../context/UIContext';
import { RollingText } from '../motion/RollingText';

export const StickyMobileBar: React.FC = () => {
  const pathname = usePathname();
  const { totalItemsCount, setIsCartOpen, subtotal } = useCart();
  const { scrollToSection } = useUI();

  if (
    pathname?.startsWith('/erp') ||
    pathname?.startsWith('/partnership') ||
    pathname?.startsWith('/founder') ||
    pathname?.startsWith('/partner') ||
    pathname === '/receipt'
  )
    return null;

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-bucks-dark/95 backdrop-blur-xl border-t border-bucks-cream/15 p-3 px-4 shadow-[0_-4px_25px_rgba(0,0,0,0.8)] font-mono">
      <div className="flex items-center gap-3">
        {/* Cart Trigger */}
        <button
          onClick={() => setIsCartOpen(true)}
          className="relative p-3 rounded-full bg-bucks-card border border-bucks-cream/20 text-bucks-cream flex items-center justify-center shrink-0 active:scale-95 transition-transform"
        >
          <ShoppingBag className="w-5 h-5 text-bucks-orange" />
          {totalItemsCount > 0 && (
            <span className="absolute -top-1 -right-1 flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-bucks-orange text-bucks-dark font-bold text-[10px]">
              {totalItemsCount}
            </span>
          )}
        </button>

        {/* Primary Shop Action */}
        <button
          onClick={() => scrollToSection('shop-section')}
          className="group flex-1 py-3.5 px-5 rounded-full bg-bucks-orange active:bg-bucks-cream active:text-bucks-dark text-bucks-dark font-bold text-xs uppercase tracking-widest flex items-center justify-between shadow-2xl active:scale-98 transition-all"
        >
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-bucks-dark" />
            <RollingText text="COLD HARVEST TOTE" />
          </div>
          {subtotal > 0 ? (
            <span className="text-[11px] font-mono font-bold bg-black/20 px-2.5 py-0.5 rounded-full">
              ₹{subtotal}
            </span>
          ) : (
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          )}
        </button>
      </div>
    </div>
  );
};
