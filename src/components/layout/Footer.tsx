'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Instagram, Facebook, Twitter, Linkedin } from 'lucide-react';
import { useUI } from '../../context/UIContext';
import { MaskedText } from '../motion/MaskedText';
import { RollingText } from '../motion/RollingText';

export const Footer: React.FC = () => {
  const { scrollToSection, setIsWholesaleOpen, setActiveCategory } = useUI();
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setIsSubscribed(true);
      setTimeout(() => setIsSubscribed(false), 3000);
      setEmail('');
    }
  };

  return (
    <footer className="relative bg-bucks-dark text-bucks-cream border-t border-bucks-cream/15 pt-20 pb-12 overflow-hidden select-none">
      {/* Background Dots Texture */}
      <div className="absolute inset-0 bucks-dot-grid opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:pl-16 relative z-10">
        {/* Top Newsletter & Dispatch Form */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 pb-16 border-b border-bucks-cream/15">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-bucks-cream/20 text-bucks-orange font-mono text-[10px] uppercase tracking-widest mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-bucks-orange animate-ping" />
              <span>THE HARVEST DISPATCH</span>
            </div>
            <MaskedText
              tag="h3"
              text="JOIN THE SEAFOOD DISPATCH."
              charByChar
              delay={0.1}
              className="font-serif font-black text-3xl sm:text-4xl text-bucks-cream uppercase tracking-tight"
            />
            <p className="text-xs font-mono text-bucks-cream/70 mt-2 uppercase tracking-wide">
              Get notified of seasonal wild catches, fresh boat arrivals, and master chef recipes directly to your inbox.
            </p>
          </div>

          {/* Retro Newsletter Form */}
          <form onSubmit={handleSubscribe} className="w-full lg:w-auto flex flex-col sm:flex-row items-center gap-3">
            <input
              type="email"
              required
              placeholder="YOUR EMAIL ADDRESS"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full sm:w-80 px-5 py-3.5 rounded-full bg-bucks-card border border-bucks-cream/20 text-xs font-mono text-bucks-cream placeholder-bucks-cream/40 focus:outline-none focus:border-bucks-orange uppercase"
            />
            <button
              type="submit"
              className="group w-full sm:w-auto px-7 py-3.5 rounded-full bg-bucks-cream hover:bg-bucks-orange text-bucks-dark hover:text-bucks-dark font-mono font-bold text-xs uppercase tracking-wider transition-all duration-200 active:scale-95 flex items-center justify-center gap-2 shadow-lg"
            >
              {isSubscribed ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>SUBSCRIBED</span>
                </>
              ) : (
                <>
                  <RollingText text="DISPATCH ME" />
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>
        </div>

        {/* 4-Column Editorial Links & Specs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-16 border-b border-bucks-cream/15 font-mono text-xs uppercase">
          {/* Col 1 */}
          <div>
            <h5 className="font-bold text-bucks-orange mb-4 tracking-widest">
              [ 01 CATCH CATALOG ]
            </h5>
            <ul className="space-y-2.5 text-bucks-cream/70">
              <li>
                <button
                  onClick={() => {
                    setActiveCategory('fresh-fish');
                    scrollToSection('shop-section');
                  }}
                  className="hover:text-bucks-cream transition-colors text-left"
                >
                  Prime King Seer Fish
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActiveCategory('prawns-shrimp');
                    scrollToSection('shop-section');
                  }}
                  className="hover:text-bucks-cream transition-colors text-left"
                >
                  Jumbo Tiger Prawns
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActiveCategory('squid-octopus');
                    scrollToSection('shop-section');
                  }}
                  className="hover:text-bucks-cream transition-colors text-left"
                >
                  Cleaned Calamari Rings
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActiveCategory('crab-lobster');
                    scrollToSection('shop-section');
                  }}
                  className="hover:text-bucks-cream transition-colors text-left"
                >
                  Mangrove Mud Crabs
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('seafood-box-builder')}
                  className="text-bucks-orange hover:underline font-bold"
                >
                  ★ Build Curated Box
                </button>
              </li>
            </ul>
          </div>

          {/* Col 2 */}
          <div>
            <h5 className="font-bold text-bucks-orange mb-4 tracking-widest">
              [ 02 PROCESS & QUALITY ]
            </h5>
            <ul className="space-y-2.5 text-bucks-cream/70">
              <li>
                <button onClick={() => scrollToSection('quality-section')} className="hover:text-bucks-cream transition-colors">
                  Ozone Purification
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('quality-section')} className="hover:text-bucks-cream transition-colors">
                  -40°C Cryo-Freezing
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('quality-section')} className="hover:text-bucks-cream transition-colors">
                  Zero Ammonia Standards
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('store-locator')} className="hover:text-bucks-cream transition-colors">
                  Express Delivery Coverage
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('faq-section')} className="hover:text-bucks-cream transition-colors">
                  Thawing & Chef Guide
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h5 className="font-bold text-bucks-orange mb-4 tracking-widest">
              [ 03 WHOLESALE & B2B ]
            </h5>
            <ul className="space-y-2.5 text-bucks-cream/70">
              <li>
                <button onClick={() => setIsWholesaleOpen(true)} className="hover:text-bucks-cream transition-colors text-bucks-cream font-bold">
                  B2B Institutional Supply
                </button>
              </li>
              <li>Hotels & Resorts</li>
              <li>Cloud Kitchen Batches</li>
              <li>Tel: +91 484 266 9911</li>
              <li>wholesale@ceeyem.com</li>
            </ul>
          </div>

          {/* Col 4 */}
          <div>
            <h5 className="font-bold text-bucks-orange mb-4 tracking-widest">
              [ 04 HARVEST PORTS ]
            </h5>
            <div className="space-y-2 text-bucks-cream/70">
              <p>KOCHI HARBOUR DECK • 09°58'N</p>
              <p>MUNAMBAM PIER • 10°11'N</p>
              <p>NEENDAKARA BASIN • 08°56'N</p>
              <div className="pt-2 flex items-center gap-2 text-bucks-cream font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>ACTIVE COLD CHAIN</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Socials & Telemetry */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-bucks-cream/50 uppercase">
          <p>© {new Date().getFullYear()} CEEYEM MARINE FOODS. ALL RIGHTS RESERVED.</p>
          <div className="flex items-center gap-6">
            <span>SMALL BATCH SEAFOOD</span>
            <span>•</span>
            <span>UNBROKEN -18°C GUARANTEE</span>
          </div>
          <div className="flex items-center gap-3">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="p-2 rounded-full border border-bucks-cream/20 hover:border-bucks-cream hover:text-white transition-colors">
              <Instagram className="w-3.5 h-3.5" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="p-2 rounded-full border border-bucks-cream/20 hover:border-bucks-cream hover:text-white transition-colors">
              <Facebook className="w-3.5 h-3.5" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter" className="p-2 rounded-full border border-bucks-cream/20 hover:border-bucks-cream hover:text-white transition-colors">
              <Twitter className="w-3.5 h-3.5" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="p-2 rounded-full border border-bucks-cream/20 hover:border-bucks-cream hover:text-white transition-colors">
              <Linkedin className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Massive Edge-to-Edge Bucks Sauce Footer Brand Typography (100vw Signature) */}
      <div className="w-full overflow-hidden select-none border-t border-bucks-cream/10 pt-10 mt-12">
        <motion.h1
          initial={{ y: '35%', opacity: 0 }}
          whileInView={{ y: '0%', opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif font-black text-[13vw] leading-[0.78] tracking-tighter text-bucks-cream/90 hover:text-bucks-orange transition-colors duration-700 text-center uppercase whitespace-nowrap cursor-default"
        >
          CEEYEM MARINE FOODS
        </motion.h1>
      </div>
    </footer>
  );
};
