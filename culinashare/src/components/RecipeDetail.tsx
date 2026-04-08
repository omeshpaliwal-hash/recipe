import React from 'react';
import { ArrowLeft, Clock, Users, ChefHat, Heart, Share2, Printer } from 'lucide-react';
import { Recipe } from '../types';
import { motion } from 'motion/react';

interface RecipeDetailProps {
  recipe: Recipe;
  onBack: () => void;
}

export function RecipeDetail({ recipe, onBack }: RecipeDetailProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-5xl mx-auto px-4 py-8"
    >
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-brand-500 hover:text-brand-700 transition-colors mb-8 group"
      >
        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
        <span className="font-medium">Back to recipes</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div className="relative rounded-[2rem] overflow-hidden shadow-2xl">
            <img
              src={recipe.image}
              alt={recipe.title}
              className="w-full aspect-[4/5] object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>

          <div className="flex items-center justify-between p-6 bg-white rounded-3xl border border-brand-100 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-brand-100 flex items-center justify-center">
                <ChefHat className="w-6 h-6 text-brand-600" />
              </div>
              <div>
                <p className="text-xs text-brand-400 font-bold uppercase tracking-wider">Created by</p>
                <p className="font-serif font-bold text-brand-900">{recipe.author}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="p-3 rounded-full bg-brand-50 text-brand-500 hover:bg-brand-100 transition-colors">
                <Heart className="w-5 h-5" />
              </button>
              <button className="p-3 rounded-full bg-brand-50 text-brand-500 hover:bg-brand-100 transition-colors">
                <Share2 className="w-5 h-5" />
              </button>
              <button className="p-3 rounded-full bg-brand-50 text-brand-500 hover:bg-brand-100 transition-colors">
                <Printer className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-10">
          <div>
            <span className="px-4 py-1.5 bg-brand-100 text-brand-700 text-xs font-bold rounded-full uppercase tracking-widest mb-4 inline-block">
              {recipe.category}
            </span>
            <h1 className="text-5xl font-serif font-bold text-brand-950 mb-4 leading-tight">
              {recipe.title}
            </h1>
            <p className="text-lg text-brand-600 leading-relaxed italic">
              "{recipe.description}"
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {[
              { label: 'Prep Time', value: recipe.prepTime, icon: Clock },
              { label: 'Cook Time', value: recipe.cookTime, icon: Clock },
              { label: 'Servings', value: recipe.servings, icon: Users },
            ].map((stat, i) => (
              <div key={i} className="p-4 bg-brand-100/50 rounded-2xl text-center">
                <stat.icon className="w-5 h-5 text-brand-500 mx-auto mb-2" />
                <p className="text-[10px] text-brand-400 font-bold uppercase tracking-wider mb-1">{stat.label}</p>
                <p className="font-bold text-brand-900">{stat.value}</p>
              </div>
            ))}
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl font-serif font-bold text-brand-900 flex items-center gap-3">
              <span className="w-8 h-px bg-brand-300" />
              Ingredients
            </h2>
            <ul className="grid grid-cols-1 gap-3">
              {recipe.ingredients.map((ingredient, i) => (
                <li key={i} className="flex items-center gap-3 p-3 bg-white rounded-xl border border-brand-100 shadow-sm">
                  <div className="w-2 h-2 rounded-full bg-brand-400" />
                  <span className="text-brand-700">{ingredient}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl font-serif font-bold text-brand-900 flex items-center gap-3">
              <span className="w-8 h-px bg-brand-300" />
              Instructions
            </h2>
            <div className="space-y-6">
              {recipe.instructions.map((step, i) => (
                <div key={i} className="flex gap-6">
                  <span className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-900 text-white flex items-center justify-center font-serif font-bold text-lg shadow-lg">
                    {i + 1}
                  </span>
                  <p className="text-brand-700 leading-relaxed pt-1">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {recipe.tips.length > 0 && (
            <div className="p-8 bg-brand-900 rounded-[2rem] text-white space-y-4 shadow-xl">
              <h3 className="text-xl font-serif font-bold flex items-center gap-2">
                <ChefHat className="w-6 h-6" />
                Chef's Tips
              </h3>
              <ul className="space-y-3">
                {recipe.tips.map((tip, i) => (
                  <li key={i} className="flex gap-3 text-brand-100">
                    <span className="text-brand-400">•</span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
