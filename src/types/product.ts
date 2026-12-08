export type ProductCategory = 
  | 'all'
  | 'fresh-fish'
  | 'prawns-shrimp'
  | 'squid-octopus'
  | 'crab-lobster'
  | 'ready-to-cook';

export type ProductBadge = 'FRESH' | 'BESTSELLER' | 'NEW' | 'PREMIUM' | 'READY TO COOK' | 'FLAGSHIP SPECIMEN';

export interface WeightOption {
  label: string;
  weightGrams: number;
  price: number;
  originalPrice?: number;
  inStock: boolean;
}

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: ProductCategory;
  badge?: ProductBadge;
  price: number;
  originalPrice?: number;
  weight: string;
  weightGrams: number;
  weightOptions: WeightOption[];
  description: string;
  origin: string;
  catchMethod: string;
  hygienicProcessing: string;
  storageInstructions: string;
  cookingSuggestions: string[];
  nutrition: {
    calories: number;
    protein: string;
    fat: string;
    omega3: string;
  };
  image: string;
  gallery: string[];
  inStock: boolean;
  rating: number;
  reviewsCount: number;
  suitableFor: ('QUICK DINNER' | 'FAMILY MEAL' | 'BBQ' | 'CURRY' | 'FRY' | 'GRILL' | 'PARTY' | 'HEALTHY')[];
}
