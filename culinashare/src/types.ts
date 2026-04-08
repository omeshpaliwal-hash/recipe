export interface Recipe {
  id: string;
  title: string;
  description: string;
  image: string;
  author: string;
  prepTime: string;
  cookTime: string;
  servings: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  category: string;
  ingredients: string[];
  instructions: string[];
  tips: string[];
  createdAt: string;
  likes: number;
}

export interface CookingTip {
  id: string;
  title: string;
  content: string;
  category: string;
  author: string;
  createdAt: string;
}
