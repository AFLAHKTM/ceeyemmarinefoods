'use client';

import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useUI } from '../../context/UIContext';

export const BrandLoader: React.FC = () => {
  const pathname = usePathname();
  const skipLoader =
    pathname?.startsWith('/erp') ||
    pathname?.startsWith('/partnership') ||
    pathname?.startsWith('/founder') ||
    pathname?.startsWith('/partner') ||
    pathname === '/receipt';
  const [isLoading, setIsLoading] = useState(!skipLoader);
  const [count, setCount] = useState(0);
  const { setIsSiteLoaded } = useUI();

  useEffect(() => {
    if (skipLoader) {
      setIsLoading(false);
      setIsSiteLoaded(true);
      return;
    }

    // Fast numeric counter from 0 to 100
    const duration = 1200; // 1.2 seconds total
    const intervalTime = 20;
    const totalSteps = duration / intervalTime;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const nextCount = Math.min(100, Math.round((step / totalSteps) * 100));
      setCount(nextCount);

      if (step >= totalSteps) {
        clearInterval(timer);
        setTimeout(() => {
          setIsLoading(false);
          // Trigger hero kinetic typography as the curtain pulls up
          setTimeout(() => {
            setIsSiteLoaded(true);
          }, 150);
        }, 200);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [skipLoader, setIsSiteLoaded]);

  if (skipLoader) return null;

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[10000] bg-bucks-dark flex flex-col items-center justify-between p-8 sm:p-12 pointer-events-none select-none overflow-hidden"
        >
          {/* Top Bar inside Preloader */}
          <div className="w-full max-w-7xl flex items-center justify-between text-[11px] font-mono tracking-widest text-bucks-cream/60 uppercase">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-bucks-orange animate-ping" />
              CEEYEM MARINE FOODS
            </span>
            <span>DAY-BOAT COLD HARVEST</span>
          </div>

          {/* Center Stage: Rotating Circular Stamp & Giant 0-100% Counter */}
          <div className="relative flex flex-col items-center justify-center my-auto">
            {/* Rotating SVG circular text stamp */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 12, ease: 'linear' }}
              className="w-48 h-48 sm:w-56 sm:h-56 relative flex items-center justify-center"
            >
              <svg viewBox="0 0 200 200" className="w-full h-full overflow-visible">
                <path
                  id="circlePath"
                  d="M 100, 100 m -75, 0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0"
                  fill="none"
                />
                <text className="text-[10px] font-mono uppercase tracking-[0.28em] fill-bucks-cream/75 font-semibold">
                  <textPath href="#circlePath" startOffset="0%">
                    ★ SMALL BATCH SEAFOOD ★ UNBROKEN -18°C ★
                  </textPath>
                </text>
              </svg>
            </motion.div>

            {/* Giant Mono Percentage Counter */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <div className="font-mono font-black text-4xl sm:text-5xl text-bucks-cream tracking-tighter">
                {count < 10 ? `0${count}` : count}
                <span className="text-bucks-orange text-2xl ml-1 font-serif">%</span>
              </div>
            </div>
          </div>

          {/* Bottom Bar inside Preloader */}
          <div className="w-full max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono tracking-wider text-bucks-cream/50 uppercase border-t border-bucks-cream/10 pt-4">
            <div className="flex items-center gap-3">
              <span className="text-bucks-orange">BATCH #2024-C9</span>
              <span>•</span>
              <span>ARABIAN SEA 09°58'N</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-32 h-[2px] bg-bucks-cream/10 overflow-hidden rounded-full">
                <div
                  className="h-full bg-bucks-orange transition-all duration-75"
                  style={{ width: `${count}%` }}
                />
              </div>
              <span className="text-bucks-cream/80">{count === 100 ? 'READY' : 'PREPARING'}</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
