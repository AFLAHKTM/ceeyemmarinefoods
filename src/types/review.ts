export interface CustomerReview {
  id: string;
  name: string;
  role: string; // e.g. "Executive Chef, The Coastal Grille" or "Home Cook & Seafood Enthusiast"
  location: string;
  avatar: string;
  rating: number;
  review: string;
  purchasedProduct: string;
  date: string;
  verified: boolean;
}
