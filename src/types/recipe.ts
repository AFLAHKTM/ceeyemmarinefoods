export interface Recipe {
  id: string;
  title: string;
  cuisine: string;
  cookingTime: string;
  difficulty: 'Easy' | 'Medium' | 'Master Chef';
  servings: number;
  mainSeafood: string;
  productId?: string;
  image: string;
  description: string;
  ingredients: string[];
  instructions: string[];
  chefTip: string;
  tags: string[];
}
