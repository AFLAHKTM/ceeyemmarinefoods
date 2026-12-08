'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Clock, ChefHat, Sparkles, ArrowRight, Utensils } from 'lucide-react';
import { RECIPES } from '../../data/recipes';
import { useUI } from '../../context/UIContext';
import { RecipeDetailModal } from './RecipeDetailModal';
import { MaskedText } from '../motion/MaskedText';
import { RollingText } from '../motion/RollingText';

export const RecipeSection: React.FC = () => {
  const { openRecipeModal } = useUI();

  return (
    <section id="recipes-section" className="py-24 bg-bucks-dark relative overflow-hidden border-t border-bucks-cream/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-bucks-card border border-bucks-cream/15 text-bucks-orange font-mono text-xs font-bold uppercase tracking-widest mb-4">
              <Utensils className="w-3.5 h-3.5 text-bucks-orange" />
              [ CHEF-TESTED DISPATCHES ]
            </div>
            <MaskedText
              tag="h2"
              text="COOK SOMETHING AMAZING."
              charByChar
              delay={0.1}
              highlightWords={['AMAZING.']}
              highlightClass="not-italic font-bold text-bucks-orange"
              className="font-serif italic font-normal text-3xl sm:text-5xl lg:text-6xl text-bucks-cream tracking-tight uppercase"
            />
          </div>
          <p className="text-bucks-cream/70 text-xs sm:text-sm max-w-md mt-4 md:mt-0 font-mono leading-relaxed">
            Elevate your home table with step-by-step master recipes crafted specifically for our cold-harvest marine cuts.
          </p>
        </div>

        {/* Recipe Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {RECIPES.map((recipe) => (
            <div
              key={recipe.id}
              data-cursor="RECIPE"
              onClick={() => openRecipeModal(recipe)}
              className="group relative flex flex-col bg-bucks-card rounded-2xl border border-bucks-cream/15 hover:border-bucks-cream/40 overflow-hidden cursor-pointer transition-all duration-500 hover:shadow-2xl"
            >
              {/* Recipe Image */}
              <div className="relative aspect-[16/10] overflow-hidden bg-bucks-dark">
                <div
                  className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-108"
                  style={{ backgroundImage: `url(${recipe.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bucks-card via-transparent to-black/20" />

                {/* Cuisine Pill */}
                <div className="absolute top-3 left-3 z-10">
                  <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-bucks-dark/90 text-bucks-cream border border-bucks-cream/20 backdrop-blur-md">
                    {recipe.cuisine}
                  </span>
                </div>

                {/* Cook Time & Difficulty */}
                <div className="absolute bottom-3 left-3 right-3 z-10 flex items-center justify-between text-xs text-bucks-cream font-mono">
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-bucks-dark/90 backdrop-blur-md border border-bucks-cream/20">
                    <Clock className="w-3.5 h-3.5 text-bucks-orange" />
                    <span>{recipe.cookingTime}</span>
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-bucks-dark/90 backdrop-blur-md border border-bucks-cream/20">
                    <ChefHat className="w-3.5 h-3.5 text-amber-400" />
                    <span>{recipe.difficulty}</span>
                  </div>
                </div>
              </div>

              {/* Recipe Body */}
              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  <p className="text-[10px] font-mono font-bold uppercase tracking-wider text-bucks-orange mb-1.5">
                    SEAFOOD: {recipe.mainSeafood}
                  </p>
                  <h3 className="font-serif font-bold text-lg text-bucks-cream group-hover:text-bucks-orange transition-colors line-clamp-2 leading-snug">
                    {recipe.title}
                  </h3>
                  <p className="text-xs text-bucks-cream/60 font-sans mt-2.5 line-clamp-2 leading-relaxed">
                    {recipe.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-bucks-cream/10 flex items-center justify-between text-xs font-mono font-bold text-bucks-cream group-hover:text-bucks-orange transition-colors">
                  <RollingText text="EXPLORE RECIPE" />
                  <div className="w-7 h-7 rounded-full bg-bucks-cream text-bucks-dark flex items-center justify-center group-hover:bg-bucks-orange group-hover:text-bucks-dark transition-all transform group-hover:translate-x-1">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <RecipeDetailModal />
    </section>
  );
};
