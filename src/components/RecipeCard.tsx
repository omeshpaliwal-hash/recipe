import React from 'react';
import { Clock, Users, Heart, ChevronRight } from 'lucide-react';
import { Recipe } from '../types';
import { motion } from 'motion/react';

export interface RecipeCardProps {
  recipe: Recipe;
  onClick: (recipe: Recipe) => void;
}

export const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, onClick }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      className="group bg-white rounded-3xl overflow-hidden border border-brand-200 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
      onClick={() => onClick(recipe)}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={recipe.image}
          alt={recipe.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-brand-700 text-xs font-semibold rounded-full shadow-sm">
            {recipe.category}
          </span>
        </div>
        <div className="absolute top-4 right-4">
          <button className="p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-sm hover:bg-white transition-colors">
            <Heart className="w-4 h-4 text-brand-500" />
          </button>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[10px] uppercase tracking-widest font-bold text-brand-400">
            {recipe.difficulty}
          </span>
          <span className="w-1 h-1 rounded-full bg-brand-200" />
          <span className="text-[10px] uppercase tracking-widest font-bold text-brand-400">
            {recipe.author}
          </span>
        </div>
        
        <h3 className="text-xl font-serif font-bold text-brand-900 mb-2 group-hover:text-brand-600 transition-colors">
          {recipe.title}
        </h3>
        
        <p className="text-brand-600 text-sm line-clamp-2 mb-6 font-sans leading-relaxed">
          {recipe.description}
        </p>

        <div className="flex items-center justify-between pt-4 border-t border-brand-100">
          <div className="flex items-center gap-4 text-brand-500">
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              <span className="text-xs font-medium">{recipe.cookTime}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Users className="w-4 h-4" />
              <span className="text-xs font-medium">{recipe.servings}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-1 text-brand-600 font-semibold text-xs group-hover:translate-x-1 transition-transform">
            <span>View Recipe</span>
            <ChevronRight className="w-4 h-4" />
          </div>
        </div>
      </div>
    </motion.div>
  );
};
