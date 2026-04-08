import { Recipe, CookingTip } from '../types';

export const MOCK_RECIPES: Recipe[] = [
  {
    id: '1',
    title: 'Classic Margherita Pizza',
    description: 'A simple yet delicious Italian classic with fresh basil, mozzarella, and tomato sauce.',
    image: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?q=80&w=1000&auto=format&fit=crop',
    author: 'Chef Mario',
    prepTime: '20 mins',
    cookTime: '15 mins',
    servings: 2,
    difficulty: 'Medium',
    category: 'Italian',
    ingredients: [
      'Pizza dough',
      'Fresh mozzarella cheese',
      'Tomato sauce',
      'Fresh basil leaves',
      'Extra virgin olive oil',
      'Salt'
    ],
    instructions: [
      'Preheat oven to 450°F (230°C).',
      'Roll out the pizza dough on a floured surface.',
      'Spread tomato sauce evenly over the dough.',
      'Add slices of fresh mozzarella.',
      'Bake for 12-15 minutes until crust is golden and cheese is bubbly.',
      'Top with fresh basil and a drizzle of olive oil before serving.'
    ],
    tips: [
      'Use a pizza stone for a crispier crust.',
      'Don\'t overload with sauce to prevent sogginess.'
    ],
    createdAt: '2024-03-20T10:00:00Z',
    likes: 124
  },
  {
    id: '2',
    title: 'Creamy Avocado Pasta',
    description: 'Quick, healthy, and incredibly creamy pasta made with ripe avocados and garlic.',
    image: 'https://images.unsplash.com/photo-1522906456132-bc223056391e?q=80&w=1000&auto=format&fit=crop',
    author: 'GreenEats',
    prepTime: '10 mins',
    cookTime: '10 mins',
    servings: 2,
    difficulty: 'Easy',
    category: 'Vegetarian',
    ingredients: [
      '200g pasta',
      '2 ripe avocados',
      '2 cloves garlic',
      '1/4 cup fresh basil',
      '1 tbsp lemon juice',
      'Salt and pepper to taste'
    ],
    instructions: [
      'Cook pasta according to package instructions.',
      'While pasta cooks, blend avocados, garlic, basil, and lemon juice until smooth.',
      'Drain pasta, reserving a little pasta water.',
      'Toss pasta with avocado sauce, adding pasta water if needed for consistency.',
      'Season and serve immediately.'
    ],
    tips: [
      'Add cherry tomatoes for a pop of color and flavor.',
      'Best eaten fresh as avocado can brown over time.'
    ],
    createdAt: '2024-03-21T14:30:00Z',
    likes: 89
  },
  {
    id: '3',
    title: 'Spicy Thai Red Curry',
    description: 'A fragrant and spicy curry with coconut milk, bamboo shoots, and your choice of protein.',
    image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?q=80&w=1000&auto=format&fit=crop',
    author: 'SiamSpice',
    prepTime: '15 mins',
    cookTime: '25 mins',
    servings: 4,
    difficulty: 'Hard',
    category: 'Thai',
    ingredients: [
      'Thai red curry paste',
      'Coconut milk',
      'Chicken or Tofu',
      'Bamboo shoots',
      'Red bell pepper',
      'Fish sauce (or soy sauce)',
      'Palm sugar'
    ],
    instructions: [
      'Sauté curry paste in a bit of coconut cream until fragrant.',
      'Add protein and cook until browned.',
      'Pour in remaining coconut milk and bring to a simmer.',
      'Add vegetables and seasonings.',
      'Simmer for 15-20 minutes until flavors meld.',
      'Serve with jasmine rice.'
    ],
    tips: [
      'Adjust curry paste amount for your preferred spice level.',
      'Fresh kaffir lime leaves add an authentic aroma.'
    ],
    createdAt: '2024-03-22T18:00:00Z',
    likes: 210
  }
];

export const MOCK_TIPS: CookingTip[] = [
  {
    id: 't1',
    title: 'How to Dice an Onion Like a Pro',
    content: 'Keep the root intact while dicing to hold the onion together. Make horizontal cuts, then vertical, and finally dice across.',
    category: 'Knife Skills',
    author: 'Chef Mario',
    createdAt: '2024-03-19T09:00:00Z'
  },
  {
    id: 't2',
    title: 'The Secret to Perfect Scrambled Eggs',
    content: 'Cook them low and slow. Remove from heat while they still look slightly wet; they will finish cooking on the plate.',
    category: 'Breakfast',
    author: 'EggMaster',
    createdAt: '2024-03-20T08:30:00Z'
  },
  {
    id: 't3',
    title: 'Always Salt Your Pasta Water',
    content: 'The water should be "salty like the sea." This is your only chance to season the pasta itself.',
    category: 'Basics',
    author: 'PastaLover',
    createdAt: '2024-03-21T12:00:00Z'
  }
];
