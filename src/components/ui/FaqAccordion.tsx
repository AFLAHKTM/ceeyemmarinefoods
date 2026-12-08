'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle, Sparkles } from 'lucide-react';
import { FAQ_ITEMS } from '../../data/faq';
import { MaskedText } from '../motion/MaskedText';

export const FaqAccordion: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleFaq = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq-section" className="py-24 bg-bucks-dark relative overflow-hidden border-t border-bucks-cream/15">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-bucks-card border border-bucks-cream/15 text-bucks-orange font-mono text-xs font-bold uppercase tracking-widest mb-4">
            <HelpCircle className="w-3.5 h-3.5 text-bucks-orange" />
            [ FREQUENTLY ASKED QUESTIONS ]
          </div>
          <MaskedText
            tag="h2"
            text="EVERYTHING YOU NEED TO KNOW."
            charByChar
            delay={0.1}
            highlightWords={['NEED', 'TO', 'KNOW.']}
            highlightClass="not-italic font-bold text-bucks-orange"
            className="font-serif italic font-normal text-3xl sm:text-5xl text-bucks-cream tracking-tight uppercase"
          />
          <p className="text-bucks-cream/70 text-xs sm:text-sm mt-3 font-mono leading-relaxed">
            Direct clarity on our fishing origins, cold chain integrity, thawing techniques, and delivery guarantees.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="rounded-2xl bg-bucks-card border border-bucks-cream/15 hover:border-bucks-cream/30 overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => toggleFaq(item.id)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between p-5 text-left focus:outline-none"
                >
                  <span className="font-serif font-bold text-sm sm:text-base text-bucks-cream hover:text-bucks-orange transition-colors">
                    {item.question}
                  </span>
                  <div
                    className={`w-7 h-7 rounded-full bg-bucks-dark border border-bucks-cream/20 flex items-center justify-center text-bucks-cream transition-transform duration-300 shrink-0 ml-4 ${
                      isOpen ? 'rotate-180 bg-bucks-orange text-bucks-dark border-bucks-orange' : ''
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-bucks-cream/70 leading-relaxed font-sans border-t border-bucks-cream/10">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
