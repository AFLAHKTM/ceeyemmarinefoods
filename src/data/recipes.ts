import { Recipe } from '../types/recipe';

export const RECIPES: Recipe[] = [
  {
    id: 'kerala-seer-fish-curry',
    title: 'Traditional Malabar Seer Fish Curry (Meen Mulakittathu)',
    cuisine: 'Coastal Kerala',
    cookingTime: '25 mins',
    difficulty: 'Medium',
    servings: 4,
    mainSeafood: 'King Seer Fish Steaks',
    productId: 'king-seer-fish-steaks',
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=1200&q=80',
    description: 'A legendary crimson coastal curry slow-simmered in an earthenware pot with soaked Kodampuli (Malabar tamarind), shallots, and fiery stone-ground chili paste.',
    ingredients: [
      '500g Ceeyem King Seer Fish Steaks',
      '3 pieces Kodampuli (soaked in 1/2 cup warm water)',
      '15 Shallots (sliced thin)',
      '2 tbsp Kashmiri chili powder & 1 tsp spicy red chili',
      '1 tsp Turmeric powder',
      '1 tbsp Grated ginger & 6 crushed garlic cloves',
      '3 sprigs Fresh Curry Leaves',
      '3 tbsp Cold-pressed Coconut Oil',
      'Sea salt to taste'
    ],
    instructions: [
      'Heat virgin coconut oil in an earthenware pot (Meen Chatti). Splutter mustard seeds, fenugreek seeds, and curry leaves.',
      'Sauté the sliced shallots, minced ginger, and garlic until aromatic and translucent.',
      'Mix red chili powders, turmeric, and water into a smooth slurry; pour into the pot and roast until fragrant oil separates.',
      'Add the soaked Kodampuli along with its water and another cup of hot water. Bring to a vigorous rolling boil.',
      'Gently slide in the Ceeyem Seer Fish Steaks. Swirl the pot by its handles rather than stirring with a spoon to keep steaks whole.',
      'Simmer on low heat for 12-14 minutes until the gravy thickens to a glossy crimson sheen. Rest for 2 hours before serving for flavor saturation.'
    ],
    chefTip: 'This curry tastes twice as good the next day when the earthen pot infuses the smoke and tang deep into the fish flesh.',
    tags: ['Curry', 'Spicy', 'Authentic', 'Coastal']
  },
  {
    id: 'garlic-butter-tiger-prawns',
    title: 'Sizzling Garlic Herb Butter Tiger Prawns',
    cuisine: 'Mediterranean Coastal',
    cookingTime: '12 mins',
    difficulty: 'Easy',
    servings: 2,
    mainSeafood: 'Jumbo Black Tiger Prawns',
    productId: 'tiger-prawns-premium',
    image: 'https://images.unsplash.com/photo-1559742811-822873691df8?auto=format&fit=crop&w=1200&q=80',
    description: 'Plump, snap-tender tiger prawns pan-seared in bubbling French butter with toasted golden garlic slivers, crushed pink peppercorns, and fresh Italian parsley.',
    ingredients: [
      '500g Ceeyem Jumbo Black Tiger Prawns (deveined, tail-on)',
      '4 tbsp Unsalted butter',
      '2 tbsp Extra virgin olive oil',
      '8 Garlic cloves (sliced thin)',
      '1/2 tsp Red chili flakes',
      '3 tbsp Chopped flat-leaf parsley',
      'Juice of 1 fresh lemon',
      'Flaky sea salt & freshly cracked pepper',
      'Crusty sourdough bread for dipping'
    ],
    instructions: [
      'Pat the prawns completely dry with paper towels. Season with sea salt and cracked black pepper.',
      'Heat olive oil and 1 tbsp butter in a wide cast-iron skillet over medium-high heat until shimmering.',
      'Arrange prawns in a single layer. Sear without moving for 2 minutes until pink and lightly caramelized.',
      'Flip prawns, add the sliced garlic, remaining butter, and chili flakes. Baste the melted foaming butter continuously over the prawns for 90 seconds.',
      'Remove from heat, squeeze lemon juice over the skillet, and scatter generous amounts of chopped parsley.',
      'Serve immediately straight from the pan with warmed sourdough to mop up the garlic butter.'
    ],
    chefTip: 'Never overcrowd the pan. Cooking prawns in a single uncrowded layer ensures a caramelized sear rather than steaming.',
    tags: ['Quick Dinner', 'Grill', 'Buttery', 'Low Carb']
  },
  {
    id: 'crispy-golden-squid-roast',
    title: 'Coastal Peppered Crispy Squid Roast',
    cuisine: 'Indo-Portuguese Coastal',
    cookingTime: '18 mins',
    difficulty: 'Easy',
    servings: 3,
    mainSeafood: 'Cleaned Baby Calamari Rings',
    productId: 'cleaned-baby-calamari',
    image: 'https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&w=1200&q=80',
    description: 'Tender calamari rings tossed in browned shallots, coarse Tellicherry black pepper, curry leaves, and toasted coconut flakes.',
    ingredients: [
      '450g Ceeyem Cleaned Baby Calamari Rings',
      '1 cup Pearl onions / Shallots (chopped)',
      '1.5 tbsp Coarsely crushed Tellicherry black pepper',
      '1 tbsp Ginger-garlic paste',
      '1/2 tsp Fennel powder',
      '2 tbsp Fresh coconut slices (Thengakothu)',
      '2 sprigs Curry leaves',
      '2 tbsp Coconut oil'
    ],
    instructions: [
      'Toss cleaned squid with turmeric, pepper, and sea salt. Cook covered in a dry pan on low heat for 5 minutes (squid releases its own moisture). Strain and reserve juices.',
      'In a heavy pan, heat coconut oil and fry fresh coconut slices until toasted golden brown; set aside.',
      'In the same oil, fry curry leaves, shallots, and ginger-garlic paste until rich mahogany brown.',
      'Add crushed pepper, fennel powder, and reduce the heat. Add the par-cooked squid and any reserved juices.',
      'Roast on high heat for 3-4 minutes until the sauce clings tightly to each calamari ring and turns glossy dark brown.',
      'Garnish with the toasted coconut chips and fresh green chilies.'
    ],
    chefTip: 'Squid cooks either very fast (under 3 mins) or very long (45 mins). This flash-roast method ensures it stays tender and never rubbery.',
    tags: ['Fry', 'Appetizer', 'Spicy', 'Coastal']
  },
  {
    id: 'pan-seared-norwegian-salmon',
    title: 'Crispy-Skin Norwegian Salmon with Dill Butter',
    cuisine: 'Nordic Contemporary',
    cookingTime: '15 mins',
    difficulty: 'Easy',
    servings: 2,
    mainSeafood: 'Atlantic Salmon Portions',
    productId: 'atlantic-salmon-fillet',
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=1200&q=80',
    description: 'Shatteringly crisp skin paired with a melt-in-your-mouth medium-rare center, finished with velvety lemon dill compound butter.',
    ingredients: [
      '2 Ceeyem Atlantic Salmon Portions (skin-on)',
      '1 tbsp High-smoke point neutral oil',
      '2 tbsp Cold butter',
      '1 tbsp Fresh chopped dill',
      '1 Lemon (zested and halved)',
      'Maldon sea salt flakes'
    ],
    instructions: [
      'Use the back of a knife to gently scrape moisture from the salmon skin. Pat thoroughly dry.',
      'Heat oil in a stainless steel or cast-iron pan over medium-high until shimmering.',
      'Place salmon skin-side down. Press gently with a fish spatula for 15 seconds to prevent curling.',
      'Cook undisturbed for 5-6 minutes until 80% cooked and skin is shatteringly crisp.',
      'Flip for 60 seconds, add butter, lemon zest, and dill. Spoon over fillets and rest on a warm board for 3 minutes before serving.'
    ],
    chefTip: 'The secret to crisp salmon skin is dryness. Uncover the fillet in your fridge for 1 hour before cooking.',
    tags: ['Healthy', 'High Protein', 'Keto', 'Dinner']
  },
  {
    id: 'chettinad-mud-crab-roast',
    title: 'Fiery Chettinad Mud Crab Masala',
    cuisine: 'Chettinad Coastal',
    cookingTime: '35 mins',
    difficulty: 'Master Chef',
    servings: 4,
    mainSeafood: 'Live-Pack Mangrove Mud Crab',
    productId: 'mangrove-mud-crab',
    image: 'https://images.unsplash.com/photo-1548811579-017cf2a4268b?auto=format&fit=crop&w=1200&q=80',
    description: 'Fresh cracked mud crab simmered in a roasted spice masala of stone-ground star anise, kalpasi (black stone flower), dry red chilies, and coconut.',
    ingredients: [
      '800g Ceeyem Mangrove Mud Crab (cracked claws)',
      '1 large Onion (finely diced)',
      '2 ripe Country Tomatoes (crushed)',
      'Chettinad Masala: 2 tbsp coriander seeds, 1 tbsp peppercorns, 1 tsp cumin, 1 star anise, 1 piece kalpasi, 6 dry red chilies (roasted and powdered)',
      '1 tbsp Ginger garlic paste',
      '1/2 cup Freshly ground coconut paste',
      'Gingelly oil and curry leaves'
    ],
    instructions: [
      'Dry-roast whole Chettinad spices until fragrant; grind to a fine aromatic powder.',
      'Heat gingelly oil in a broad wok; sauté curry leaves, onions, and ginger-garlic paste until golden brown.',
      'Add crushed tomatoes and ground spice powder. Cook until oil beads on the surface.',
      'Add the cracked mud crabs and toss vigorously so the masala coats the inner shells.',
      'Pour 1 cup water, cover, and simmer for 14 minutes. Stir in fresh coconut paste for the final 5 minutes.',
      'Serve hot with steaming jasmine rice or flaky Malabar parottas.'
    ],
    chefTip: 'Pre-cracking the thickest parts of the crab claws with a pestle allows the fragrant masala to permeate the sweet claw meat.',
    tags: ['Spicy', 'Family Feast', 'Traditional']
  },
  {
    id: 'mediterranean-seafood-paella',
    title: 'Artisanal Coastal Seafood Paella',
    cuisine: 'Spanish Coastal',
    cookingTime: '40 mins',
    difficulty: 'Medium',
    servings: 6,
    mainSeafood: 'Prawns, Squid & Blue Mussels',
    productId: 'tiger-prawns-premium',
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=1200&q=80',
    description: 'Spanish Bomba rice steeped in saffron-infused fish broth, crowned with jumbo tiger prawns, tender calamari rings, and Chilean blue mussels.',
    ingredients: [
      '300g Ceeyem Jumbo Prawns & 200g Squid Rings',
      '300g Chilean Blue Mussels',
      '2 cups Bomba or Calasparra paella rice',
      '4.5 cups Rich seafood stock',
      'Pinch of Spanish saffron threads (steeped)',
      '1 Spanish onion, 1 red bell pepper (diced)',
      '3 cloves Garlic & 1 cup crushed plum tomatoes',
      'Extra virgin olive oil and lemon wedges'
    ],
    instructions: [
      'In a wide paella pan, sear prawns and squid in olive oil for 2 minutes; set aside.',
      'Build the sofrito: sauté onions, bell pepper, and garlic until soft and caramelized; add crushed tomatoes and saffron broth.',
      'Scatter the rice evenly across the pan. Do NOT stir again after this point to allow the crispy bottom crust (socarrat) to develop.',
      'Simmer gently for 15 minutes. Arrange the par-cooked prawns, squid rings, and blue mussels on top.',
      'Cover with foil and cook for another 8 minutes until mussels open and broth is fully absorbed.',
      'Let rest 5 minutes. Serve straight from the pan with lemon wedges and alioli.'
    ],
    chefTip: 'To achieve the prized socarrat (crunchy caramel rice bottom), crank the heat to medium-high during the last 2 minutes until you hear a crackling sound.',
    tags: ['Party', 'Gourmet', 'Celebration', 'Showstopper']
  }
];
