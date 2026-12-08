import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Hero } from '@/components/hero/Hero';
import { MarineMarquee } from '@/components/hero/MarineMarquee';
import { FeaturedShowcaseSlider } from '@/components/shop/FeaturedShowcaseSlider';
import { CategorySelector } from '@/components/shop/CategorySelector';
import { ProductGrid } from '@/components/shop/ProductGrid';
import { BundleBuilder } from '@/components/shop/BundleBuilder';
import { QualitySection } from '@/components/storytelling/QualitySection';
import { FreshnessJourney } from '@/components/storytelling/FreshnessJourney';
import { TrustPromise } from '@/components/storytelling/TrustPromise';
import { BrandStory } from '@/components/storytelling/BrandStory';
import { FoodPairing } from '@/components/culinary/FoodPairing';
import { RecipeSection } from '@/components/culinary/RecipeSection';
import { ReviewsSection } from '@/components/community/ReviewsSection';
import { SocialGrid } from '@/components/community/SocialGrid';
import { StoreLocator } from '@/components/b2b-locations/StoreLocator';
import { WholesaleSection } from '@/components/b2b-locations/WholesaleSection';
import { Newsletter } from '@/components/ui/Newsletter';
import { FaqAccordion } from '@/components/ui/FaqAccordion';
import { Footer } from '@/components/layout/Footer';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-bucks-dark text-bucks-cream flex flex-col selection:bg-bucks-orange selection:text-bucks-dark">
      {/* Sticky Navigation */}
      <Navbar />

      {/* Cinematic Awwwards Hero */}
      <Hero />

      {/* Oversized Marine Marquee */}
      <MarineMarquee />

      {/* Interactive Drag Showcase Slider (Bucks Sauce signature feature) */}
      <FeaturedShowcaseSlider />

      {/* Seafood Category Selector Experience */}
      <CategorySelector />

      {/* Full Filterable Product Grid */}
      <ProductGrid />

      {/* Conversion Flagship: Build Your Seafood Box */}
      <BundleBuilder />

      {/* Quality Process: 4-Stage Hygiene */}
      <QualitySection />

      {/* Freshness Timeline: From Sea to Table */}
      <FreshnessJourney />

      {/* Trust & Standards: We Take Seafood Seriously */}
      <TrustPromise />

      {/* Editorial Storytelling: Our Story */}
      <BrandStory />

      {/* Culinary Pairing Assistant: What Are You Cooking? */}
      <FoodPairing />

      {/* Master Chef Recipe Hub */}
      <RecipeSection />

      {/* Social Proof: Customer & Chef Reviews */}
      <ReviewsSection />

      {/* Instagram Community Showcase */}
      <SocialGrid />

      {/* Pincode Coverage & Cold Hub Locator */}
      <StoreLocator />

      {/* Dedicated B2B Wholesale Portal */}
      <WholesaleSection />

      {/* Newsletter Signup */}
      <Newsletter />

      {/* Accordion FAQs */}
      <FaqAccordion />

      {/* Multi-Column Luxury Footer */}
      <Footer />
    </main>
  );
}
