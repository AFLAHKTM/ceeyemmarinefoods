import { Product, WeightOption } from './product';

export interface CartItem {
  id: string; // unique item id (productId + weightOption label, or bundleId)
  product: Product;
  selectedWeight: WeightOption;
  quantity: number;
}

export interface BoxBundleItem {
  fish: Product | null;
  prawn: Product | null;
  shellfish: Product | null;
  readyToCook: Product | null;
}

export interface CartBundleItem {
  id: string;
  name: string;
  items: {
    fish: Product;
    prawn: Product;
    shellfish: Product;
    readyToCook: Product;
  };
  totalWeightGrams: number;
  originalPrice: number;
  bundlePrice: number;
  quantity: number;
}
