import { Product } from '../types/product';

export const PRODUCTS: Product[] = [
  {
    id: 'malabar-sundried-anchovy',
    name: 'Malabar Sun-Dried Anchovy (Kozhuva / Netholi)',
    subtitle: 'Traditional artisanal sun-dried, hygienically vacuum-sealed pouch',
    category: 'fresh-fish',
    badge: 'FLAGSHIP SPECIMEN',
    price: 349,
    originalPrice: 420,
    weight: '200g Pouch',
    weightGrams: 200,
    weightOptions: [
      { label: '200g Stand-up Pouch', weightGrams: 200, price: 349, originalPrice: 420, inStock: true },
      { label: '500g Value Pack', weightGrams: 500, price: 799, originalPrice: 950, inStock: true },
      { label: 'Bundle of 3 Pouches (600g)', weightGrams: 600, price: 920, originalPrice: 1100, inStock: true },
    ],
    description: 'Authentic Malabar coastal anchovies, hand-harvested from pristine Arabian sea-boats and sun-dried under controlled hygienic glasshouse conditions. Rich in natural marine protein, calcium, and unbroken umami depth. Zero artificial preservatives.',
    origin: 'Malabar Coast, Kerala (Beypore & Munambam)',
    catchMethod: 'Artisanal non-mechanized ring-seine harvesting',
    hygienicProcessing: 'Sun-dried under UV-filtered hygienic drying beds, desalted, and sealed in airtight moisture-barrier pouches.',
    storageInstructions: 'Store in a cool dry pantry or refrigerate after opening. Shelf stable for 6 months.',
    cookingSuggestions: [
      'Crispy dry-fry with shallots, curry leaves, and crushed red chili flakes.',
      'Simmer in tangy Malabar Kozhuva Vattichathu with raw mango and kokum.',
      'Roast over open flame with coconut oil for instant crunch.'
    ],
    nutrition: {
      calories: 210,
      protein: '46g',
      fat: '4.8g',
      omega3: '1200mg'
    },
    image: '/images/hero-pouch.png',
    gallery: [
      '/images/hero-pouch.png',
      'https://images.unsplash.com/photo-1534483509719-3feaee7c30da?auto=format&fit=crop&w=1200&q=80',
    ],
    inStock: true,
    rating: 5.0,
    reviewsCount: 189,
    suitableFor: ['FRY', 'CURRY', 'HEALTHY', 'PARTY']
  },
  {
    id: 'tiger-prawns-premium',
    name: 'Jumbo Black Tiger Prawns',
    subtitle: 'Wild-harvested, head-on shell-on coastal jumbo prawns',
    category: 'prawns-shrimp',
    badge: 'BESTSELLER',
    price: 849,
    originalPrice: 999,
    weight: '500g (12-15 pcs)',
    weightGrams: 500,
    weightOptions: [
      { label: '500g (12-15 pcs)', weightGrams: 500, price: 849, originalPrice: 999, inStock: true },
      { label: '1000g (25-30 pcs)', weightGrams: 1000, price: 1599, originalPrice: 1899, inStock: true },
      { label: 'De-shelled & Deveined 400g', weightGrams: 400, price: 920, originalPrice: 1050, inStock: true },
    ],
    description: 'Our flagship Black Tiger Prawns are celebrated for their firm, snap-to-the-bite texture and distinct natural oceanic sweetness. Harvested along the pristine Malabar coastline and immediately iced aboard our partner vessels.',
    origin: 'Arabian Sea (Coast of Kollam & Beypore, Kerala)',
    catchMethod: 'Responsible artisanal trawling with turtle excluder devices (TED)',
    hygienicProcessing: 'Graded in temperature-controlled 4°C facility, washed in triple-filtered ozonated sea-brine, and vacuum-sealed within 90 minutes of landing.',
    storageInstructions: 'Store in freezer at -18°C or below. For same-day cooking, thaw slowly in the refrigerator for 4 hours. Do not refreeze once thawed.',
    cookingSuggestions: [
      'Pan-sear in clarified butter with smashed garlic and crushed black pepper for 3-4 minutes.',
      'Grill over hot charcoal skewers with sea salt, smoked paprika, and lime juice.',
      'Simmer gently in a coconut-kokum coastal curry broth.'
    ],
    nutrition: {
      calories: 106,
      protein: '24g',
      fat: '1.2g',
      omega3: '380mg'
    },
    image: 'https://images.unsplash.com/photo-1559742811-822873691df8?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1559742811-822873691df8?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=1200&q=80'
    ],
    inStock: true,
    rating: 4.9,
    reviewsCount: 142,
    suitableFor: ['BBQ', 'GRILL', 'QUICK DINNER', 'PARTY', 'FRY']
  },
  {
    id: 'king-seer-fish-steaks',
    name: 'King Seer Fish Steaks (Surmai / Neymeen)',
    subtitle: 'Centre-cut prime bone-in round steaks, rich and flaky',
    category: 'fresh-fish',
    badge: 'PREMIUM',
    price: 780,
    originalPrice: 890,
    weight: '500g (4-6 steaks)',
    weightGrams: 500,
    weightOptions: [
      { label: '500g Steaks (4-6 pcs)', weightGrams: 500, price: 780, originalPrice: 890, inStock: true },
      { label: '1000g Steaks (8-12 pcs)', weightGrams: 1000, price: 1480, originalPrice: 1720, inStock: true },
      { label: 'Whole Cleaned & Sliced (1.4kg)', weightGrams: 1400, price: 2190, originalPrice: 2450, inStock: true },
    ],
    description: 'The undeniable monarch of coastal dining. King Seer Fish delivers a firm, meaty texture with dense white flakes and a rich, succulent flavor profile that absorbs coastal marinades and shallow-fry spices flawlessly.',
    origin: 'Deep Gulf of Mannar & Cochin coastal banks',
    catchMethod: 'Longline and drift gillnetting at dawn',
    hygienicProcessing: 'Descaled and portioned with medical-grade stainless steel blades; blast frozen at -40°C to lock in cell integrity and freshness.',
    storageInstructions: 'Keep frozen at -18°C. Thaw under running cold water in sealed pouch for 15 minutes before marination.',
    cookingSuggestions: [
      'Marinate in red chili paste, turmeric, crushed fennel, and lemon; shallow fry on a cast-iron tawa.',
      'Cook in an earthen pot with shallots, ginger, raw mango, and thick coconut milk.',
      'Brush with herb butter and oven-bake at 200°C for 14 minutes.'
    ],
    nutrition: {
      calories: 132,
      protein: '26g',
      fat: '3.1g',
      omega3: '740mg'
    },
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80'
    ],
    inStock: true,
    rating: 4.95,
    reviewsCount: 208,
    suitableFor: ['CURRY', 'FRY', 'FAMILY MEAL', 'GRILL']
  },
  {
    id: 'cleaned-baby-calamari',
    name: 'Cleaned Baby Calamari & Squid Rings',
    subtitle: 'Tenderized, gut-free, skinless rings and tender tentacles',
    category: 'squid-octopus',
    badge: 'READY TO COOK',
    price: 490,
    originalPrice: 560,
    weight: '450g net weight',
    weightGrams: 450,
    weightOptions: [
      { label: 'Rings & Tentacles 450g', weightGrams: 450, price: 490, originalPrice: 560, inStock: true },
      { label: 'Whole Cleaned Tubes 500g', weightGrams: 500, price: 540, originalPrice: 620, inStock: true },
      { label: 'Chef Bulk Pack 1000g', weightGrams: 1000, price: 920, originalPrice: 1050, inStock: true },
    ],
    description: 'Zero preparation required. Our ocean-fresh squid is thoroughly degutted, quill-removed, and tenderized. When seared hot and fast or slow-simmered, it yields a delightfully tender, springy texture without rubberiness.',
    origin: 'Bay of Bengal off the Coromandel coast',
    catchMethod: 'Light-attracted purse seine & jigging',
    hygienicProcessing: 'Enzymatic washing in food-grade chilled saline solution, precision-sliced, and IQF (Individually Quick Frozen) frozen.',
    storageInstructions: 'Maintain at -18°C. Defrost in refrigerator for 3 hours or in cold water for 10 minutes.',
    cookingSuggestions: [
      'Flash fry in a wok for 90 seconds with garlic, scallions, and crushed red chilies.',
      'Toss in seasoned semolina or tempura flour and crisp-fry for golden salt-and-pepper calamari.',
      'Slow braise with caramelized shallots, curry leaves, and crushed peppercorns for a Kerala squid roast.'
    ],
    nutrition: {
      calories: 92,
      protein: '18g',
      fat: '1.4g',
      omega3: '490mg'
    },
    image: 'https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1535400255456-984241443b29?auto=format&fit=crop&w=1200&q=80'
    ],
    inStock: true,
    rating: 4.8,
    reviewsCount: 96,
    suitableFor: ['QUICK DINNER', 'FRY', 'PARTY', 'BBQ']
  },
  {
    id: 'atlantic-salmon-fillet',
    name: 'Norwegian Atlantic Salmon Portions',
    subtitle: 'Skin-on, pin-bone removed center fillets packed with Omega-3',
    category: 'fresh-fish',
    badge: 'PREMIUM',
    price: 990,
    originalPrice: 1150,
    weight: '400g (2 portions)',
    weightGrams: 400,
    weightOptions: [
      { label: '400g (2 prime portions)', weightGrams: 400, price: 990, originalPrice: 1150, inStock: true },
      { label: '800g (4 prime portions)', weightGrams: 800, price: 1890, originalPrice: 2200, inStock: true },
    ],
    description: 'Sustainably sourced from arctic fjord waters, our Atlantic Salmon is celebrated worldwide for its vibrant orange marbling, silky mouthfeel, and heart-healthy Omega-3 fatty acid concentration.',
    origin: 'Cold Arctic Fjords, certified sustainable aquaculture',
    catchMethod: 'Harvested under cold-chain certified standards',
    hygienicProcessing: 'Filleted with laser precision, pin bones individually extracted, vacuum skin-packed.',
    storageInstructions: 'Keep frozen at -18°C. Thaw overnight in refrigerator for maximum moisture retention.',
    cookingSuggestions: [
      'Sear skin-side down on high heat for 5 minutes until extra crisp; flip for 2 minutes with rosemary butter.',
      'Air fry at 190°C for 9 minutes brushed with honey-dijon glaze.',
      'Poach gently in white wine, court bouillon, and fresh dill.'
    ],
    nutrition: {
      calories: 208,
      protein: '22g',
      fat: '13g',
      omega3: '2260mg'
    },
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=1200&q=80'
    ],
    inStock: true,
    rating: 4.95,
    reviewsCount: 168,
    suitableFor: ['HEALTHY', 'GRILL', 'QUICK DINNER', 'FAMILY MEAL']
  },
  {
    id: 'mangrove-mud-crab',
    name: 'Live-Pack Mangrove Mud Crab',
    subtitle: 'Wild live-harvested mud crab with sweet, dense claw meat',
    category: 'crab-lobster',
    badge: 'FRESH',
    price: 1150,
    originalPrice: 1350,
    weight: '800g (2-3 whole crabs)',
    weightGrams: 800,
    weightOptions: [
      { label: '800g (2-3 whole crabs)', weightGrams: 800, price: 1150, originalPrice: 1350, inStock: true },
      { label: '1500g Large Crabs (3-4 pcs)', weightGrams: 1500, price: 2100, originalPrice: 2450, inStock: true },
      { label: 'Claw Meat Only 350g', weightGrams: 350, price: 1350, originalPrice: 1500, inStock: true },
    ],
    description: 'Sourced from the brackish backwaters and estuaries, these mud crabs are famed for their heavyweight claws and luscious, sweet white meat. A true crown jewel for celebratory family feasts.',
    origin: 'Sundarbans & Vembanad brackish water estuaries',
    catchMethod: 'Traditional basket traps by certified coastal fishers',
    hygienicProcessing: 'Cleaned under running purified water, temperature chilled, and nitrogen frozen to lock sweet claw juices.',
    storageInstructions: 'Store frozen at -18°C. Cook immediately upon full thaw.',
    cookingSuggestions: [
      'Crack claws and simmer in a spicy Singaporean chili-garlic tomato reduction with beaten egg ribbons.',
      'Sauté with roasted coriander seeds, black peppercorns, and fresh coconut shreds for Crab Sukka.',
      'Steam with lemongrass and sea salt for 18 minutes; serve with melted garlic butter.'
    ],
    nutrition: {
      calories: 97,
      protein: '20g',
      fat: '1.1g',
      omega3: '410mg'
    },
    image: 'https://images.unsplash.com/photo-1548811579-017cf2a4268b?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1548811579-017cf2a4268b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=1200&q=80'
    ],
    inStock: true,
    rating: 4.88,
    reviewsCount: 84,
    suitableFor: ['CURRY', 'FAMILY MEAL', 'PARTY']
  },
  {
    id: 'yellowfin-tuna-loins',
    name: 'Sashimi-Grade Yellowfin Tuna Loins',
    subtitle: 'Deep ruby red, lean and velvety boneless loin blocks',
    category: 'fresh-fish',
    badge: 'PREMIUM',
    price: 740,
    originalPrice: 850,
    weight: '450g block',
    weightGrams: 450,
    weightOptions: [
      { label: '450g Loin Block', weightGrams: 450, price: 740, originalPrice: 850, inStock: true },
      { label: '900g Loin Block', weightGrams: 900, price: 1420, originalPrice: 1650, inStock: true },
      { label: 'Steak Cut 500g', weightGrams: 500, price: 760, originalPrice: 880, inStock: true },
    ],
    description: 'Caught in the deep blue currents of the Indian Ocean, our Yellowfin Tuna features a radiant ruby-red hue and butter-smooth texture. Perfect for high-heat searing while keeping the center rare and tender.',
    origin: 'Deep Pelagic Indian Ocean (Lakshadweep waters)',
    catchMethod: 'Dolphin-safe pole and line',
    hygienicProcessing: 'Super-frozen immediately at -60°C on sea vessels to preserve pristine sashimi quality, free of preservatives.',
    storageInstructions: 'Keep frozen at -18°C. Defrost gently in ice water pouch for best color preservation.',
    cookingSuggestions: [
      'Crust with black and white sesame seeds; flash sear in sesame oil for 45 seconds per side.',
      'Dice into fresh Poke bowls with edamame, avocado, ponzu, and scallions.',
      'Grill medium-rare over charcoal with chimichurri sauce.'
    ],
    nutrition: {
      calories: 109,
      protein: '25g',
      fat: '0.6g',
      omega3: '280mg'
    },
    image: 'https://images.unsplash.com/photo-1501595091296-3aa970afb3ff?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1501595091296-3aa970afb3ff?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=1200&q=80'
    ],
    inStock: true,
    rating: 4.92,
    reviewsCount: 115,
    suitableFor: ['HEALTHY', 'GRILL', 'QUICK DINNER', 'BBQ']
  },
  {
    id: 'deep-sea-rock-lobster',
    name: 'Wild Deep-Sea Rock Lobster Tails',
    subtitle: 'Plump, sweet succulent tails flash-frozen on the ocean',
    category: 'crab-lobster',
    badge: 'PREMIUM',
    price: 1850,
    originalPrice: 2200,
    weight: '400g (2 large tails)',
    weightGrams: 400,
    weightOptions: [
      { label: '400g (2 tails)', weightGrams: 400, price: 1850, originalPrice: 2200, inStock: true },
      { label: '800g (4 tails)', weightGrams: 800, price: 3500, originalPrice: 4200, inStock: true },
      { label: 'Whole Lobster (700g)', weightGrams: 700, price: 2350, originalPrice: 2750, inStock: true },
    ],
    description: 'Indulge in the finest coastal luxury. These rock lobster tails are prized for their firm, snowy meat with an unmistakably rich, buttery sweetness that elevates any dining occasion.',
    origin: 'Cold depths off the Cape Comorin seabed',
    catchMethod: 'Sub-sea deepwater traps',
    hygienicProcessing: 'Tail-separated, cold-water rinsed, deveined, and protected with an ultra-thin protective water glaze before blast freezing.',
    storageInstructions: 'Store at -18°C. Thaw fully before grilling or broiling.',
    cookingSuggestions: [
      'Butterfly the shell, pull meat upward, baste with garlic butter & paprika, and broil for 8 minutes.',
      'Toss steamed lobster chunks into homemade creamy pasta with parmesan and fresh parsley.',
      'Grill directly on hot coals with lemon herb marinade.'
    ],
    nutrition: {
      calories: 89,
      protein: '19g',
      fat: '0.9g',
      omega3: '320mg'
    },
    image: 'https://images.unsplash.com/photo-1553240799-36bbf332a5c3?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1553240799-36bbf332a5c3?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=1200&q=80'
    ],
    inStock: true,
    rating: 4.96,
    reviewsCount: 78,
    suitableFor: ['PARTY', 'BBQ', 'GRILL', 'FAMILY MEAL']
  },
  {
    id: 'blue-mussels-half-shell',
    name: 'Chilean Blue Mussels on Half Shell',
    subtitle: 'Tender ocean-plump mussels, cleaned and ready to steam',
    category: 'crab-lobster',
    badge: 'NEW',
    price: 499,
    originalPrice: 599,
    weight: '500g pack',
    weightGrams: 500,
    weightOptions: [
      { label: '500g (20-25 pcs)', weightGrams: 500, price: 499, originalPrice: 599, inStock: true },
      { label: '1000g Family Pack', weightGrams: 1000, price: 920, originalPrice: 1100, inStock: true },
    ],
    description: 'Pre-cooked and flash-frozen on the half-shell in their natural sea juices. Bursting with minerals, iron, and a distinct briny sweetness.',
    origin: 'Pristine southern fjords of Patagonia',
    catchMethod: 'Rope-grown sustainable mariculture',
    hygienicProcessing: 'De-bearded, sand-purged in recirculating marine tanks, and vacuum-sealed.',
    storageInstructions: 'Keep frozen at -18°C. Add straight from frozen into hot cooking broths.',
    cookingSuggestions: [
      'Simmer in white wine, butter, shallots, and fresh parsley for Moules Marinière.',
      'Bake topped with panko crumbs, parmesan, garlic, and extra virgin olive oil.',
      'Fold into saffron seafood paella during the last 5 minutes of cooking.'
    ],
    nutrition: {
      calories: 86,
      protein: '12g',
      fat: '2.2g',
      omega3: '560mg'
    },
    image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=1200&q=80'
    ],
    inStock: true,
    rating: 4.79,
    reviewsCount: 52,
    suitableFor: ['PARTY', 'QUICK DINNER', 'HEALTHY']
  },
  {
    id: 'white-pomfret-whole',
    name: 'Silver Pomfret (Cleaned & Gutted)',
    subtitle: 'Silky, delicate flesh with sweet taste, scored for marinades',
    category: 'fresh-fish',
    badge: 'BESTSELLER',
    price: 680,
    originalPrice: 790,
    weight: '500g (2 medium fish)',
    weightGrams: 500,
    weightOptions: [
      { label: '500g (2 medium fish)', weightGrams: 500, price: 680, originalPrice: 790, inStock: true },
      { label: '1000g (3-4 medium fish)', weightGrams: 1000, price: 1290, originalPrice: 1520, inStock: true },
      { label: 'Large Whole Pomfret (700g)', weightGrams: 700, price: 950, originalPrice: 1100, inStock: true },
    ],
    description: 'Prized in traditional coastal households, Silver Pomfret features soft, melt-in-the-mouth white meat with minimal bones. Scored gently along both sides for effortless marinade absorption.',
    origin: 'Konkan Coast & Mumbai offshore reefs',
    catchMethod: 'Small-scale artisanal gillnets',
    hygienicProcessing: 'Scaled, gutted, and gills removed with surgical hygiene; zero ammonia guarantee.',
    storageInstructions: 'Store at -18°C. Defrost in refrigerator.',
    cookingSuggestions: [
      'Slather with green coriander-mint masala and pan-fry in coconut oil.',
      'Steam Cantonese style with julienned ginger, scallions, and light soy sauce.',
      'Crispy tawa fry coated in spiced rice flour.'
    ],
    nutrition: {
      calories: 96,
      protein: '17g',
      fat: '3.0g',
      omega3: '620mg'
    },
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=1200&q=80'
    ],
    inStock: true,
    rating: 4.89,
    reviewsCount: 134,
    suitableFor: ['FRY', 'FAMILY MEAL', 'CURRY']
  },
  {
    id: 'rtc-malabar-fish-tikka',
    name: 'Malabar Marinated Fish Tikka (Ready to Cook)',
    subtitle: 'Boneless Seer fillets marinated in roasted coastal spices and yogurt',
    category: 'ready-to-cook',
    badge: 'READY TO COOK',
    price: 540,
    originalPrice: 620,
    weight: '400g (8-10 chunks)',
    weightGrams: 400,
    weightOptions: [
      { label: '400g Pack (8-10 chunks)', weightGrams: 400, price: 540, originalPrice: 620, inStock: true },
      { label: '800g Party Pack', weightGrams: 800, price: 990, originalPrice: 1180, inStock: true },
    ],
    description: 'Handcrafted by our culinary chefs. Tender prime chunks of boneless seer fish marinated with stone-ground Byadgi red chilies, roasted coriander, hung curd, ginger, garlic, and cold-pressed coconut oil. Cooks in just 8 minutes!',
    origin: 'Fresh catch from Cochin, marinated in Ceeyme Master Kitchen',
    catchMethod: 'Longline wild catch',
    hygienicProcessing: 'Prepared in HACCP-certified kitchen with zero artificial colors or synthetic preservatives.',
    storageInstructions: 'Keep frozen at -18°C. Cook straight from thawed state.',
    cookingSuggestions: [
      'Pan-sear in a non-stick skillet with 1 tsp oil for 3-4 minutes per side.',
      'Skewer with bell peppers and onion; grill in oven or air-fry at 200°C for 7-8 minutes.',
      'Barbecue over hot charcoal coals for an authentic smoky charred finish.'
    ],
    nutrition: {
      calories: 145,
      protein: '23g',
      fat: '4.2g',
      omega3: '650mg'
    },
    image: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=1200&q=80'
    ],
    inStock: true,
    rating: 4.93,
    reviewsCount: 176,
    suitableFor: ['QUICK DINNER', 'BBQ', 'GRILL', 'PARTY']
  },
  {
    id: 'rtc-garlic-butter-prawns',
    name: 'Garlic Herb Butter Prawn Skewers (Ready to Cook)',
    subtitle: 'De-veined prawns infused with French butter, roasted garlic & parsley',
    category: 'ready-to-cook',
    badge: 'READY TO COOK',
    price: 590,
    originalPrice: 690,
    weight: '380g (4 bamboo skewers)',
    weightGrams: 380,
    weightOptions: [
      { label: '380g (4 loaded skewers)', weightGrams: 380, price: 590, originalPrice: 690, inStock: true },
      { label: '760g (8 loaded skewers)', weightGrams: 760, price: 1100, originalPrice: 1320, inStock: true },
    ],
    description: 'Juicy ocean prawns threaded on bamboo skewers and steeped in compound garlic butter infused with sea salt, crushed peppercorns, and fresh Italian parsley. Sizzles in under 5 minutes.',
    origin: 'Pristine coastal lagoons of Kerala',
    catchMethod: 'Artisanal harvesting',
    hygienicProcessing: 'Tail-on peeled, deveined, marinated, and vacuum skin packed.',
    storageInstructions: 'Keep frozen at -18°C. Defrost in sealed pack for 10 minutes.',
    cookingSuggestions: [
      'Sear directly on a smoking hot grill pan for 2 minutes each side.',
      'Bake in preheated oven at 210°C for 6 minutes until pink and edges caramelize.',
      'Squeeze fresh lemon wedge and serve with toasted sourdough.'
    ],
    nutrition: {
      calories: 128,
      protein: '21g',
      fat: '3.8g',
      omega3: '420mg'
    },
    image: 'https://images.unsplash.com/photo-1559742811-822873691df8?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1559742811-822873691df8?auto=format&fit=crop&w=1200&q=80'
    ],
    inStock: true,
    rating: 4.97,
    reviewsCount: 162,
    suitableFor: ['QUICK DINNER', 'BBQ', 'GRILL', 'PARTY']
  },
  {
    id: 'rtc-crispy-calamari-bites',
    name: 'Seasoned Crispy Calamari Rings (Ready to Fry)',
    subtitle: 'Crumbed in herb-seasoned semolina and cracked black pepper',
    category: 'ready-to-cook',
    badge: 'NEW',
    price: 460,
    originalPrice: 530,
    weight: '400g pack',
    weightGrams: 400,
    weightOptions: [
      { label: '400g Pack', weightGrams: 400, price: 460, originalPrice: 530, inStock: true },
      { label: '800g Party Pack', weightGrams: 800, price: 860, originalPrice: 990, inStock: true },
    ],
    description: 'Restaurant-quality calamari made effortless at home. Lightly coated in seasoned breadcrumbs and coastal pepper, giving you ultra-crispy golden rings with succulent, tender squid inside.',
    origin: 'Offshore Coromandel waters',
    catchMethod: 'Light jigging',
    hygienicProcessing: 'Cleaned, pre-seasoned, IQF frozen.',
    storageInstructions: 'Store at -18°C. Do NOT thaw before frying.',
    cookingSuggestions: [
      'Drop straight from frozen into 180°C hot oil for 2.5 minutes until golden and crisp.',
      'Air-fry at 200°C for 8 minutes with a light spray of olive oil.',
      'Serve with homemade tartar sauce, garlic aioli, and lemon wedges.'
    ],
    nutrition: {
      calories: 160,
      protein: '16g',
      fat: '4.8g',
      omega3: '380mg'
    },
    image: 'https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&w=1200&q=80'
    ],
    inStock: true,
    rating: 4.85,
    reviewsCount: 89,
    suitableFor: ['FRY', 'PARTY', 'QUICK DINNER']
  }
];
