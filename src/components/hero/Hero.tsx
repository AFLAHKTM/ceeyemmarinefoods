'use client';

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, ShoppingBag, Sparkles, Compass, ShieldCheck, ThermometerSnowflake, Star } from 'lucide-react';
import { useUI } from '../../context/UIContext';
import { useCart } from '../../context/CartContext';
import { PRODUCTS } from '../../data/products';
import { RollingText } from '../motion/RollingText';

interface HeroSlide {
  number: string;
  productId: string;
  name: string;
  pouchImage: string;
  mascotImage: string;
  sliceImage: string;
  circleColor: string;
  tagline: string;
  price: string;
  isBucksReference?: boolean;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    number: 'PRODUCT NO.01',
    productId: 'malabar-sundried-anchovy',
    name: 'Malabar Sun-Dried Anchovy',
    pouchImage: '/images/hero-pouch.png',
    mascotImage: '/images/hero-mascot.png',
    sliceImage: '/images/hero-lemon.png',
    circleColor: '#D4A853',
    tagline: 'Authentic Malabar coastal catch, traditionally sun-dried and cryo-locked at peak ocean freshness.',
    price: '₹349 / 200g',
  },
  {
    number: 'PRODUCT NO.02',
    productId: 'bucks-smoked-peach',
    name: 'Bucks Sauce Smoked Peach Chipotle (Reference)',
    pouchImage: '/images/bucks-sauce-hero.png',
    mascotImage: '/images/hero-mascot.png',
    sliceImage: '/images/hero-lemon.png',
    circleColor: '#C99A42',
    tagline: 'The small-batch BBQ sauce that makes other sauces insecure. Smoky, tangy, sweet heat.',
    price: 'ORIGINAL REFERENCE',
    isBucksReference: true,
  },
  {
    number: 'PRODUCT NO.03',
    productId: 'tiger-prawns-premium',
    name: 'Jumbo Black Tiger Prawns',
    pouchImage: '/images/hero-pouch.png',
    mascotImage: '/images/hero-mascot.png',
    sliceImage: '/images/hero-lemon.png',
    circleColor: '#B8862D',
    tagline: 'Day-boat jumbo black tiger prawns with snap-to-the-bite natural oceanic sweetness.',
    price: '₹849 / 500g',
  },
];

export const Hero: React.FC = () => {
  const { scrollToSection, isSiteLoaded, openProductModal } = useUI();
  const { totalItemsCount, setIsCartOpen } = useCart();
  const heroRef = useRef<HTMLDivElement>(null);

  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState<1 | -1>(1);
  const [isMascotWinking, setIsMascotWinking] = useState(false);

  // Mouse tilt tracking state for 3D centerpiece and floating ingredients
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const currentSlide = HERO_SLIDES[currentSlideIndex];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  const handlePrevSlide = () => {
    setSlideDirection(-1);
    setCurrentSlideIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNextSlide = () => {
    setSlideDirection(1);
    setCurrentSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handleShopNow = () => {
    const product = PRODUCTS.find((p) => p.id === currentSlide.productId) || PRODUCTS[0];
    openProductModal(product);
  };

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-bucks-dark text-bucks-cream pt-20 lg:pt-24 pb-12 select-none"
    >
      {/* Background Vintage Dot Matrix Texture */}
      <div className="absolute inset-0 bucks-dot-grid pointer-events-none opacity-40 z-0" />

      {/* Subtle Warm Gold Ambient Backglow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#D4A853]/10 blur-[180px] pointer-events-none rounded-full" />

      {/* ─────────────────────────────────────────────────────────────
          TOP BAR (Anchored above top dashed guide line)
         ───────────────────────────────────────────────────────────── */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:pl-16 pt-2 pb-4">
        <div className="flex items-center justify-between">
          {/* Top Left: Anchor Emblem + Dynamic PRODUCT NO.01 */}
          <div className="flex items-center gap-3 font-mono">
            <div className="w-8 h-8 rounded-full border border-bucks-cream/30 flex items-center justify-center text-bucks-cream font-bold text-xs bg-bucks-card/60 backdrop-blur-sm">
              ⚓
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-bucks-cream">
                {currentSlide.number}
              </span>
              <span className="hidden sm:inline-block text-[10px] text-bucks-orange font-bold uppercase tracking-widest">
                [ {currentSlide.name} ]
              </span>
            </div>
          </div>

          {/* Top Right: GET CATCH Pill + Cart Drawer Trigger */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => scrollToSection('shop-section')}
              className="group px-6 py-2.5 rounded-xl sm:rounded-2xl bg-bucks-orange hover:bg-bucks-cream text-bucks-dark font-mono font-bold text-xs uppercase tracking-wider transition-all duration-200 shadow-md active:scale-95"
            >
              <RollingText text="GET CATCH" />
            </button>

            <button
              onClick={() => setIsCartOpen(true)}
              aria-label="Open Tote Cart"
              className="relative p-2.5 rounded-xl sm:rounded-2xl bg-bucks-card border border-bucks-cream/20 hover:border-bucks-cream text-bucks-cream hover:text-white transition-all shadow-md active:scale-95"
            >
              <ShoppingBag className="w-4 h-4" />
              {totalItemsCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-bucks-orange text-bucks-dark text-[9px] font-mono font-bold flex items-center justify-center">
                  {totalItemsCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* TOP HORIZONTAL DASHED LINE */}
      <div className="w-full border-t border-dashed border-bucks-cream/20 relative z-10" />

      {/* ─────────────────────────────────────────────────────────────
          MONUMENTAL HEADLINE (Bucks Sauce Outline Typography)
         ───────────────────────────────────────────────────────────── */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 w-full text-center pt-6 pb-2">
        {/* Line 1: Outlined text + Solid word */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={isSiteLoaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 35 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif font-black text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight uppercase leading-[0.92] flex flex-wrap justify-center items-baseline gap-x-3 sm:gap-x-5"
        >
          <span className="text-stroke-cream text-transparent font-black tracking-tight flex flex-wrap justify-center gap-x-3 sm:gap-x-5">
            {'THE COLD HARVEST'.split(' ').map((word, wIdx) => (
              <span key={wIdx} className="inline-block whitespace-nowrap">
                {word.split('').map((char, cIdx) => (
                  <span key={cIdx} className="interactive-letter">
                    {char}
                  </span>
                ))}
              </span>
            ))}
          </span>
          <span className="text-bucks-cream font-black inline-block whitespace-nowrap">
            {'THAT'.split('').map((char, i) => (
              <span key={i} className="interactive-letter">
                {char}
              </span>
            ))}
          </span>
        </motion.div>

        {/* Line 2: MAKES OTHER SEAFOOD */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={isSiteLoaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 35 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif font-black text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight uppercase leading-[0.92] text-bucks-cream mt-1 flex flex-wrap justify-center gap-x-3 sm:gap-x-5"
        >
          {'MAKES OTHER SEAFOOD'.split(' ').map((word, wIdx) => (
            <span key={wIdx} className="inline-block whitespace-nowrap">
              {word.split('').map((char, cIdx) => (
                <span key={cIdx} className="interactive-letter">
                  {char}
                </span>
              ))}
            </span>
          ))}
        </motion.div>

        {/* Line 3: INSECURE */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={isSiteLoaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 35 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif font-black text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight uppercase leading-[0.92] text-bucks-cream mt-1"
        >
          {'INSECURE.'.split('').map((char, i) => (
            <span key={i} className="interactive-letter">
              {char}
            </span>
          ))}
        </motion.div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          MAIN STAGE: 3D FLOATING PRODUCT + ORANGE DISC + ARROWS
         ───────────────────────────────────────────────────────────── */}
      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 flex items-center justify-center min-h-[480px] sm:min-h-[540px]">
        {/* MIDDLE HORIZONTAL DASHED LINE (Cuts right through center of arrows!) */}
        <div className="absolute top-1/2 left-0 right-0 border-t border-dashed border-bucks-cream/20 pointer-events-none z-0" />

        {/* LEFT CIRCULAR CAROUSEL ARROW BUTTON */}
        <button
          onClick={handlePrevSlide}
          aria-label="Previous Showcase Product"
          className="group absolute left-3 sm:left-8 md:left-14 top-1/2 -translate-y-1/2 w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-bucks-cream hover:bg-bucks-orange text-bucks-dark hover:text-bucks-dark shadow-2xl flex items-center justify-center transition-all duration-200 active:scale-90 z-30 border border-bucks-dark/10"
        >
          <ArrowLeft className="w-5 h-5 sm:w-6 sm:h-6 group-hover:-translate-x-1 transition-transform" />
        </button>

        {/* RIGHT CIRCULAR CAROUSEL ARROW BUTTON */}
        <button
          onClick={handleNextSlide}
          aria-label="Next Showcase Product"
          className="group absolute right-3 sm:right-8 md:right-14 top-1/2 -translate-y-1/2 w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-bucks-cream hover:bg-bucks-orange text-bucks-dark hover:text-bucks-dark shadow-2xl flex items-center justify-center transition-all duration-200 active:scale-90 z-30 border border-bucks-dark/10"
        >
          <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-1 transition-transform" />
        </button>

        {/* 3D PERSPECTIVE PRODUCT STAGE (Fixed Bounding Box to Guarantee Exact Centering) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide.productId}
            initial={{ opacity: 0, x: slideDirection * 60, scale: 0.94 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: slideDirection * -60, scale: 0.94 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex items-center justify-center"
          >
            {/* If Bucks Reference Slide: Render the exact image composition */}
            {currentSlide.isBucksReference ? (
              <motion.div
                animate={{
                  rotateX: mousePos.y * -16,
                  rotateY: mousePos.x * 16,
                  y: [-5, 5, -5],
                }}
                transition={{
                  rotateX: { type: 'spring', damping: 20, stiffness: 120 },
                  rotateY: { type: 'spring', damping: 20, stiffness: 120 },
                  y: { repeat: Infinity, duration: 4.8, ease: 'easeInOut' },
                }}
                className="relative w-[340px] sm:w-[420px] md:w-[480px] cursor-pointer flex items-center justify-center filter drop-shadow-[0_25px_45px_rgba(0,0,0,0.85)]"
                onClick={() => scrollToSection('shop-section')}
              >
                <img
                  src={currentSlide.pouchImage}
                  alt={currentSlide.name}
                  className="w-full h-auto object-contain select-none"
                />
              </motion.div>
            ) : (
              /* Ceeyme Clustered Composition (Mathematically Locked Behind Pack) */
              <div className="relative w-[340px] sm:w-[420px] md:w-[460px] h-[440px] sm:h-[500px] md:h-[540px] flex items-center justify-center">
                {/* 1. THE ORANGE DISC (Centered using inset-0 m-auto - CANNOT fly off-center!) */}
                <motion.div
                  animate={{
                    x: mousePos.x * -12,
                    y: mousePos.y * -12,
                    scale: [1, 1.03, 1],
                  }}
                  transition={{
                    x: { type: 'spring', damping: 25, stiffness: 100 },
                    y: { type: 'spring', damping: 25, stiffness: 100 },
                    scale: { repeat: Infinity, duration: 5, ease: 'easeInOut' },
                  }}
                  style={{ backgroundColor: currentSlide.circleColor }}
                  className="absolute inset-0 m-auto w-[270px] sm:w-[330px] md:w-[370px] h-[270px] sm:h-[330px] md:h-[370px] rounded-full shadow-[0_0_90px_rgba(212,168,83,0.45)] pointer-events-none z-0 transition-colors duration-500"
                />

                {/* 2. CENTRAL PRODUCT POUCH (Centered in flexbox, rises above and below circle) */}
                <motion.div
                  animate={{
                    rotateX: mousePos.y * -16,
                    rotateY: mousePos.x * 16,
                    y: [-5, 5, -5],
                  }}
                  transition={{
                    rotateX: { type: 'spring', damping: 20, stiffness: 120 },
                    rotateY: { type: 'spring', damping: 20, stiffness: 120 },
                    y: { repeat: Infinity, duration: 4.8, ease: 'easeInOut' },
                  }}
                  className="relative z-10 w-[155px] sm:w-[190px] md:w-[220px] cursor-pointer filter drop-shadow-[0_25px_45px_rgba(0,0,0,0.85)] flex items-center justify-center"
                  onClick={handleShopNow}
                >
                  <img
                    src={currentSlide.pouchImage}
                    alt={currentSlide.name}
                    className="w-full h-auto object-contain select-none transform -rotate-3"
                  />

                  {/* Floating Price Badge on Pouch */}
                  <div className="absolute -top-9 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-bucks-dark/95 border border-bucks-orange/40 text-[10px] font-mono text-bucks-cream whitespace-nowrap shadow-xl flex items-center gap-1.5">
                    <Compass className="w-3 h-3 text-bucks-orange" />
                    <span>{currentSlide.price}</span>
                  </div>
                </motion.div>

                {/* 3. RETRO CARTOON MASCOT (Overlapping lower-left corner of pouch, matching screenshot!) */}
                <motion.div
                  animate={{
                    x: mousePos.x * -18,
                    y: mousePos.y * -10,
                  }}
                  transition={{ type: 'spring', damping: 20, stiffness: 85 }}
                  className="absolute bottom-8 sm:bottom-10 left-2 sm:left-4 md:left-6 z-20 w-28 sm:w-36 md:w-40 cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsMascotWinking(true);
                    setTimeout(() => setIsMascotWinking(false), 1200);
                  }}
                >
                  <motion.div
                    animate={{
                      y: [-5, 5, -5],
                      rotate: isMascotWinking ? [0, 360] : [-3, 3, -3],
                      scale: isMascotWinking ? [1, 1.15, 1] : 1,
                    }}
                    transition={{
                      y: { repeat: Infinity, duration: 3.6, ease: 'easeInOut' },
                      rotate: isMascotWinking ? { duration: 0.8, ease: 'easeInOut' } : { repeat: Infinity, duration: 3.6, ease: 'easeInOut' },
                      scale: { duration: 0.5 },
                    }}
                    className="relative filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.75)] group"
                    title="Click Anchy for a spin!"
                  >
                    <img
                      src={currentSlide.mascotImage}
                      alt="Playful Mascot Anchy"
                      className="w-full h-auto object-contain select-none"
                    />
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute -top-6 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded bg-bucks-card border border-bucks-cream/30 font-mono text-[9px] text-bucks-orange whitespace-nowrap">
                      CLICK ME! 👋
                    </div>
                  </motion.div>
                </motion.div>

                {/* 4. FRESH FRUIT SLICE (Floating at upper-right shoulder, matching screenshot!) */}
                <motion.div
                  animate={{
                    x: mousePos.x * 20,
                    y: mousePos.y * 14,
                  }}
                  transition={{ type: 'spring', damping: 22, stiffness: 90 }}
                  className="absolute top-6 sm:top-8 right-2 sm:right-4 md:right-6 z-20 pointer-events-none w-24 sm:w-28 md:w-32"
                >
                  <motion.div
                    animate={{
                      y: [-6, 6, -6],
                      rotate: [-3, 5, -3],
                    }}
                    transition={{ repeat: Infinity, duration: 4.2, ease: 'easeInOut' }}
                    className="relative filter drop-shadow-[0_15px_25px_rgba(0,0,0,0.7)]"
                  >
                    <img
                      src={currentSlide.sliceImage}
                      alt="Floating Fresh Fruit Slice"
                      className="w-full h-auto object-contain select-none pointer-events-none transform rotate-12"
                    />
                  </motion.div>
                </motion.div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          BOTTOM HORIZONTAL DASHED LINE + "SHOP NOW" BUTTON
         ───────────────────────────────────────────────────────────── */}
      <div className="relative w-full border-t border-dashed border-bucks-cream/20 my-2 flex items-center justify-center">
        {/* CENTERED "SHOP NOW" BUTTON (Matching exact Bucks Sauce CTA from screenshot!) */}
        <div className="absolute top-1/2 -translate-y-1/2 z-20">
          <button
            onClick={handleShopNow}
            className="group px-10 sm:px-14 py-3.5 sm:py-4 rounded-xl sm:rounded-2xl bg-[#D4A853] hover:bg-[#E2B866] text-[#09090B] font-serif font-black text-sm sm:text-base uppercase tracking-widest transition-all duration-300 shadow-2xl shadow-[#D4A853]/20 active:scale-95 border border-[#E2B866]/40 flex items-center gap-2"
          >
            <RollingText text="SHOP NOW" />
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          SUPPORTING ATTRIBUTES & CREDENTIALS
         ───────────────────────────────────────────────────────────── */}
      <div className="relative z-10 max-w-3xl mx-auto px-4 text-center pt-8 pb-4">
        <p className="text-xs sm:text-sm font-mono text-bucks-cream/70 max-w-xl mx-auto leading-relaxed uppercase tracking-wide">
          {currentSlide.tagline}
        </p>

        {/* Micro Credential Badges */}
        <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-[11px] font-mono text-bucks-cream/70 uppercase">
          <div className="flex items-center gap-1.5 group">
            <ThermometerSnowflake className="w-3.5 h-3.5 text-bucks-orange group-hover:rotate-45 transition-transform" />
            <span>UNBROKEN -18°C COLD CHAIN</span>
          </div>
          <div className="flex items-center gap-1.5 group">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 group-hover:scale-110 transition-transform" />
            <span>ZERO CHEMICALS OR PRESERVATIVES</span>
          </div>
          <div className="flex items-center gap-1.5 group">
            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400 group-hover:rotate-12 transition-transform" />
            <span>4.9/5 VERIFIED COASTAL TASTE</span>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          BOTTOM TELEMETRY TICKER
         ───────────────────────────────────────────────────────────── */}
      <div className="relative z-10 w-full border-y border-bucks-cream/15 bg-bucks-dark/90 py-2.5 text-[11px] font-mono tracking-widest text-bucks-cream/60 uppercase">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:pl-16 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-bucks-orange font-bold flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-bucks-orange animate-ping" />
              LIVE TELEMETRY:
            </span>
            <span>HARVEST: 04:15 AM</span>
            <span>•</span>
            <span>VESSEL: MALABAR QUEEN</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>TEMP: -18.4°C COLD-LOCKED</span>
            <span>•</span>
            <span>HACCP #KRL-MALABAR-2024</span>
          </div>
        </div>
      </div>
    </section>
  );
};
