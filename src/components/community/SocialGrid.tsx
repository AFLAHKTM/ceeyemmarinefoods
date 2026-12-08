'use client';

import React from 'react';
import { Instagram, ArrowUpRight, Heart, MessageCircle } from 'lucide-react';
import { MaskedText } from '../motion/MaskedText';
import { RollingText } from '../motion/RollingText';

const SOCIAL_POSTS = [
  {
    image: 'https://images.unsplash.com/photo-1559742811-822873691df8?auto=format&fit=crop&w=600&q=80',
    title: 'Pan-seared Tiger Prawns with garlic butter sauce',
    likes: '1.2k',
    comments: '84',
    tag: '#CeeymeHarvest',
  },
  {
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80',
    title: 'Centre-cut King Seer Fish fresh off the cast iron',
    likes: '940',
    comments: '42',
    tag: '#SeafoodLovers',
  },
  {
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=600&q=80',
    title: 'Dawn harvest aboard day-boat vessels',
    likes: '2.4k',
    comments: '118',
    tag: '#OceanCatch',
  },
  {
    image: 'https://images.unsplash.com/photo-1548811579-017cf2a4268b?auto=format&fit=crop&w=600&q=80',
    title: 'Sunday feast: Mangrove Mud Crab with spiced coconut roast',
    likes: '1.8k',
    comments: '96',
    tag: '#CrabFeast',
  },
  {
    image: 'https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&w=600&q=80',
    title: 'Crispy Calamari pepper fry with shallots & curry leaves',
    likes: '850',
    comments: '39',
    tag: '#CalamariRings',
  },
  {
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80',
    title: 'Mediterranean Seafood Paella celebration',
    likes: '3.1k',
    comments: '210',
    tag: '#GourmetSeafood',
  },
];

export const SocialGrid: React.FC = () => {
  return (
    <section className="py-24 bg-bucks-dark relative overflow-hidden border-t border-bucks-cream/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-bucks-card border border-bucks-cream/15 text-bucks-orange font-mono text-xs font-bold uppercase tracking-widest mb-3">
              <Instagram className="w-3.5 h-3.5 text-bucks-orange" />
              [ COMMUNITY CULINARY SHOWCASE ]
            </div>
            <MaskedText
              tag="h2"
              text="CEEYME ON YOUR TABLE."
              charByChar
              delay={0.1}
              highlightWords={['YOUR', 'TABLE.']}
              highlightClass="not-italic font-bold text-bucks-orange"
              className="font-serif italic font-normal text-3xl sm:text-5xl lg:text-6xl text-bucks-cream tracking-tight uppercase"
            />
          </div>

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 mt-4 md:mt-0 px-6 py-3 rounded-full bg-bucks-cream hover:bg-bucks-orange text-bucks-dark hover:text-bucks-dark font-mono font-bold text-xs uppercase tracking-widest shadow-xl transition-all self-start md:self-auto"
          >
            <RollingText text="FOLLOW @CEEYMEMARINE" />
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>

        {/* 6-Item Aesthetic Image Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {SOCIAL_POSTS.map((post, idx) => (
            <a
              key={idx}
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="group relative aspect-square rounded-2xl overflow-hidden bg-bucks-card border border-bucks-cream/15 hover:border-bucks-cream/40 transition-all duration-300 shadow-md block"
            >
              <div
                className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${post.image})` }}
              />

              {/* Hover overlay with likes & comments */}
              <div className="absolute inset-0 bg-bucks-dark/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-3.5">
                <span className="text-[10px] font-mono text-bucks-orange font-bold">{post.tag}</span>

                <div className="space-y-1 font-mono">
                  <p className="text-[11px] text-bucks-cream line-clamp-2 leading-tight font-sans">
                    {post.title}
                  </p>
                  <div className="flex items-center gap-3 pt-1 text-[10px] text-bucks-cream/70">
                    <span className="flex items-center gap-1">
                      <Heart className="w-3 h-3 text-bucks-orange fill-bucks-orange" />
                      {post.likes}
                    </span>
                    <span className="flex items-center gap-1">
                      <MessageCircle className="w-3 h-3 text-bucks-cream/60" />
                      {post.comments}
                    </span>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
