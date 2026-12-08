'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Search, ShoppingBag, Volume2, VolumeX, Menu } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useUI } from '../../context/UIContext';

import { RollingText } from '../motion/RollingText';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isAudioActive, setIsAudioActive] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  const { totalItemsCount, setIsCartOpen } = useCart();
  const { setIsSearchOpen, setIsMobileMenuOpen, scrollToSection } = useUI();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 25);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Web Audio API ambient ocean wave synthesis
  const toggleSound = () => {
    try {
      if (!isAudioActive) {
        const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!audioContextRef.current) {
          const ctx = new AudioContextClass();
          audioContextRef.current = ctx;

          // Synthesize pink noise for gentle ocean wash
          const bufferSize = ctx.sampleRate * 2;
          const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
          const output = noiseBuffer.getChannelData(0);
          let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
          for (let i = 0; i < bufferSize; i++) {
            const white = Math.random() * 2 - 1;
            b0 = 0.99886 * b0 + white * 0.0555179;
            b1 = 0.99332 * b1 + white * 0.0750759;
            b2 = 0.96900 * b2 + white * 0.1538520;
            b3 = 0.86650 * b3 + white * 0.3104856;
            b4 = 0.55000 * b4 + white * 0.5329522;
            b5 = -0.7616 * b5 - white * 0.0168980;
            output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.02;
            b6 = white * 0.115926;
          }

          const whiteNoise = ctx.createBufferSource();
          whiteNoise.buffer = noiseBuffer;
          whiteNoise.loop = true;

          // Lowpass filter to emulate deep ocean swell
          const filter = ctx.createBiquadFilter();
          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(320, ctx.currentTime);

          const gain = ctx.createGain();
          gain.gain.setValueAtTime(0.01, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + 1.5);

          whiteNoise.connect(filter);
          filter.connect(gain);
          gain.connect(ctx.destination);

          whiteNoise.start(0);
          gainNodeRef.current = gain;
        } else if (audioContextRef.current.state === 'suspended') {
          audioContextRef.current.resume();
          if (gainNodeRef.current) {
            gainNodeRef.current.gain.setValueAtTime(0.12, audioContextRef.current.currentTime);
          }
        }
        setIsAudioActive(true);
      } else {
        if (audioContextRef.current && gainNodeRef.current) {
          gainNodeRef.current.gain.setValueAtTime(0.0001, audioContextRef.current.currentTime);
          audioContextRef.current.suspend();
        }
        setIsAudioActive(false);
      }
    } catch {
      setIsAudioActive(!isAudioActive);
    }
  };

  return (
    <>
      {/* Bucks Sauce Desktop Left Vertical Rail */}
      <aside className="fixed left-0 top-0 bottom-0 w-12 hidden xl:flex flex-col items-center justify-between py-8 border-r border-bucks-cream/10 z-40 bg-bucks-dark select-none pointer-events-none">
        <div className="w-2 h-2 rounded-full bg-bucks-orange" />
        <div className="transform -rotate-90 tracking-[0.32em] font-mono text-[9px] text-bucks-cream/40 uppercase whitespace-nowrap">
          CEEYME MARINE FOODS • SMALL BATCH COLD HARVEST • EST. 2024
        </div>
        <div className="font-mono text-[9px] text-bucks-cream/30">09°N</div>
      </aside>

      {/* Floating Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-bucks-dark/95 backdrop-blur-md border-b border-bucks-cream/10 py-3.5 shadow-2xl'
            : 'bg-gradient-to-b from-bucks-dark via-bucks-dark/80 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:pl-16 flex items-center justify-between">
          {/* Left: Brandmark */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group flex items-center gap-2.5 text-left focus:outline-none transition-transform active:scale-98"
          >
            <span className="font-serif font-black tracking-tight text-2xl sm:text-3xl text-bucks-cream uppercase group-hover:text-bucks-orange transition-colors">
              CEE<span className="text-bucks-orange">Y</span>EM
            </span>
            <span className="hidden sm:inline-block px-2 py-0.5 rounded-full text-[9px] font-mono font-bold tracking-widest bg-bucks-orange text-bucks-dark uppercase">
              OCEAN-COLD
            </span>
          </button>

          {/* Center: Desktop Navigation & Sound Toggle */}
          <nav className="hidden lg:flex items-center space-x-7 text-xs font-mono tracking-widest uppercase">
            <button
              onClick={() => scrollToSection('shop-section')}
              className="group text-bucks-cream/80 hover:text-bucks-orange transition-colors"
            >
              <RollingText text="CATCH" />
            </button>
            <button
              onClick={() => scrollToSection('seafood-box-builder')}
              className="group text-bucks-cream/80 hover:text-bucks-orange transition-colors flex items-center gap-1.5"
            >
              <RollingText text="BOX BUILDER" />
              <span className="w-1.5 h-1.5 rounded-full bg-bucks-orange group-hover:scale-125 transition-transform" />
            </button>
            <button
              onClick={() => scrollToSection('quality-section')}
              className="group text-bucks-cream/80 hover:text-bucks-orange transition-colors"
            >
              <RollingText text="STANDARDS" />
            </button>
            <button
              onClick={() => scrollToSection('recipes-section')}
              className="group text-bucks-cream/80 hover:text-bucks-orange transition-colors"
            >
              <RollingText text="RECIPES" />
            </button>
            <button
              onClick={() => scrollToSection('brand-story')}
              className="group text-bucks-cream/80 hover:text-bucks-orange transition-colors"
            >
              <RollingText text="ABOUT" />
            </button>
            <Link
              href="/erp"
              className="group px-2.5 py-1 rounded-full border border-bucks-cream/25 hover:border-bucks-orange text-bucks-cream/90 hover:text-bucks-orange transition-colors"
            >
              <RollingText text="ERP PORTAL" />
            </Link>

            {/* Bucks Sauce Signature Ambient Sound Wave Toggle */}
            <button
              onClick={toggleSound}
              aria-label="Toggle ambient sound"
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all ${
                isAudioActive
                  ? 'border-bucks-orange text-bucks-orange bg-bucks-orange/10 shadow-[0_0_15px_rgba(212,168,83,0.25)]'
                  : 'border-bucks-cream/20 text-bucks-cream/60 hover:border-bucks-cream/50 hover:text-bucks-cream'
              }`}
            >
              {isAudioActive ? (
                <Volume2 className="w-3.5 h-3.5" />
              ) : (
                <VolumeX className="w-3.5 h-3.5" />
              )}
              <span className="text-[10px]">
                {isAudioActive ? 'SOUND ON' : 'SOUND OFF'}
              </span>

              {/* Animated Equalizer Wave Bars */}
              <div className="flex items-end gap-[2px] h-3 w-3.5">
                <span
                  className={`w-[2px] rounded-full bg-current transition-all ${
                    isAudioActive ? 'h-3 animate-pulse' : 'h-1'
                  }`}
                />
                <span
                  className={`w-[2px] rounded-full bg-current transition-all ${
                    isAudioActive ? 'h-2 animate-bounce' : 'h-1'
                  }`}
                />
                <span
                  className={`w-[2px] rounded-full bg-current transition-all ${
                    isAudioActive ? 'h-3.5 animate-pulse delay-75' : 'h-1'
                  }`}
                />
                <span
                  className={`w-[2px] rounded-full bg-current transition-all ${
                    isAudioActive ? 'h-1.5 animate-bounce delay-150' : 'h-1'
                  }`}
                />
              </div>
            </button>
          </nav>

          {/* Right: Search, Tote & Full-Screen Menu Trigger */}
          <div className="flex items-center gap-2.5 sm:gap-4">
            {/* Search Trigger */}
            <button
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search catalog"
              className="p-2 text-bucks-cream/75 hover:text-bucks-orange transition-colors"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Bucks Sauce Tote Pill Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              aria-label="Open Tote"
              className="group flex items-center gap-2 px-3.5 py-2 rounded-full bg-bucks-orange hover:bg-bucks-cream text-bucks-dark font-mono font-bold text-xs uppercase tracking-wider transition-all duration-200 active:scale-95"
            >
              <ShoppingBag className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
              <RollingText text="TOTE" />
              <span className="font-mono text-xs">[{totalItemsCount}]</span>
            </button>

            {/* Menu Trigger */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Toggle Fullscreen Menu"
              className="group flex items-center gap-2 px-3.5 py-2 rounded-full border border-bucks-cream/30 hover:border-bucks-cream text-bucks-cream font-mono font-bold text-xs uppercase tracking-wider transition-all active:scale-95"
            >
              <Menu className="w-3.5 h-3.5 group-hover:rotate-90 transition-transform duration-300" />
              <span className="hidden sm:inline">
                <RollingText text="MENU" />
              </span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
};
