export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'sourcing' | 'hygiene' | 'storage' | 'delivery' | 'wholesale';
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-origin',
    question: 'Where does your seafood come from?',
    answer: 'We harvest directly from certified, sustainable fishing waters across the Arabian Sea, Bay of Bengal, and Indian Ocean, partnering with artisanal day-boat fishers and deep-sea vessels equipped with ice facilities. Specialty items like Atlantic Salmon and Blue Mussels are ethically imported through certified cold-chain channels from Norwegian fjords and Patagonia.',
    category: 'sourcing'
  },
  {
    id: 'faq-processing',
    question: 'How is the seafood processed?',
    answer: 'Within 90 minutes of docking, catch enters our temperature-controlled (4°C) HACCP-certified facilities. Fish and shellfish are descaled, gutted, and cleaned using ozonated chilled water. We never use formalin, ammonia, chlorine, or chemical bleaches. Every cut is inspected by certified food safety microbiologists before packaging.',
    category: 'hygiene'
  },
  {
    id: 'faq-freshness',
    question: 'How do you maintain freshness without chemical preservatives?',
    answer: 'We use rapid blast-freezing technology at -40°C. This ultra-fast freezing freezes water molecules into micro-crystals, preserving delicate cell walls and locked-in oceanic sweetness without breaking down fish muscle fibers. When thawed, it tastes and feels indistinguishable from fish caught just hours earlier.',
    category: 'hygiene'
  },
  {
    id: 'faq-packaging',
    question: 'How is the seafood packaged?',
    answer: 'Our seafood is vacuum-sealed in multi-layer, food-grade, leak-proof barrier pouches that block oxygen and freezer burn. For dispatch, orders are packed in thermally insulated, biodegradable honeycomb coolers with sub-zero dry gel packs that guarantee a steady -18°C temperature for up to 36 hours in transit.',
    category: 'hygiene'
  },
  {
    id: 'faq-home-delivery',
    question: 'Do you offer home delivery and how fast is it?',
    answer: 'Yes! We provide same-day cold-chain home delivery across Mumbai, Bengaluru, Kochi, Delhi NCR, and Chennai. Orders placed before 4:00 PM are delivered in our evening temperature-controlled fleet slots (6:00 PM - 9:00 PM). Next-morning early slots are also available. Orders over ₹999 receive complimentary delivery.',
    category: 'delivery'
  },
  {
    id: 'faq-wholesale',
    question: 'Do you offer wholesale supplies for restaurants and hotels?',
    answer: 'Absolutely. Ceeyme Foodservice operates a dedicated B2B division supplying leading five-star hotels, coastal restaurants, cloud kitchen chains, and premium retailers. We provide volume tier pricing, custom cut specifications, batch lab certificates, and scheduled cold reefer deliveries. You can submit an inquiry through our Wholesale section.',
    category: 'wholesale'
  },
  {
    id: 'faq-storage',
    question: 'How should frozen seafood be stored at home?',
    answer: 'Keep the vacuum packs directly in your deep freezer compartment at -18°C or colder until ready to prepare. Sealed packs can be stored for up to 6 months without flavor loss. To thaw, transfer the sealed pack to your refrigerator for 4-5 hours, or place the sealed pack in a bowl of cold tap water for 15-20 minutes. Never thaw in warm water or microwave, and never refreeze thawed seafood.',
    category: 'storage'
  },
  {
    id: 'faq-cooking',
    question: 'How should I cook each product?',
    answer: 'Every product page and packaging sleeve features recommended cooking styles, pan temperatures, and timing. For delicate cuts like King Seer or Salmon, searing on high heat for a few minutes ensures crisp skin while keeping the flesh juicy. Prawns cook in under 4 minutes, and squid should be either flash-seared in 90 seconds or slow-braised. Check our Recipe Section for chef-crafted recipes!',
    category: 'sourcing'
  },
  {
    id: 'faq-where-purchase',
    question: 'Where can I purchase Ceeyme products?',
    answer: 'You can purchase directly right here on our official website for doorstep cold-chain delivery. Our products are also featured in partner gourmet food stores, luxury supermarkets (Foodhall, Nature’s Basket), and selected coastal pickup hubs across major metropolitan areas.',
    category: 'delivery'
  }
];
