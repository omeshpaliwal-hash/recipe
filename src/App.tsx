/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { RecipeCard } from './components/RecipeCard';
import { RecipeDetail } from './components/RecipeDetail';
import { RecipeForm } from './components/RecipeForm';
import { TipsSection } from './components/TipsSection';
import { MOCK_RECIPES, MOCK_TIPS } from './data/mockData';
import { Recipe } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, ChefHat, ArrowRight } from 'lucide-react';

type Tab = 'home' | 'recipes' | 'tips' | 'add';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [recipes, setRecipes] = useState<Recipe[]>(MOCK_RECIPES);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(() => {
    const cats = new Set(recipes.map(r => r.category));
    return ['All', ...Array.from(cats)];
  }, [recipes]);

  const filteredRecipes = useMemo(() => {
    return recipes.filter(recipe => {
      const matchesSearch = recipe.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          recipe.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || recipe.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [recipes, searchQuery, selectedCategory]);

  const handleSaveRecipe = (newRecipeData: Omit<Recipe, 'id' | 'createdAt' | 'likes'>) => {
    const newRecipe: Recipe = {
      ...newRecipeData,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
      likes: 0
    };
    setRecipes([newRecipe, ...recipes]);
    setActiveTab('recipes');
  };

  const renderContent = () => {
    if (selectedRecipe) {
      return <RecipeDetail recipe={selectedRecipe} onBack={() => setSelectedRecipe(null)} />;
    }

    switch (activeTab) {
      case 'home':
        return (
          <div className="space-y-20 pb-20">
            {/* Hero Section */}
            <section className="relative h-[80vh] flex items-center overflow-hidden">
              <div className="absolute inset-0 z-0">
                <img 
                  src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=2000&auto=format&fit=crop" 
                  className="w-full h-full object-cover brightness-50"
                  alt="Hero"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  className="max-w-2xl"
                >
                  <span className="inline-block px-4 py-1.5 bg-brand-500/30 backdrop-blur-md rounded-full text-sm font-bold uppercase tracking-widest mb-6 border border-white/20">
                    Welcome to CulinaShare
                  </span>
                  <h1 className="text-7xl font-serif font-bold mb-6 leading-tight">
                    Where Every Recipe <br />
                    <span className="text-brand-400 italic">Tells a Story.</span>
                  </h1>
                  <p className="text-xl text-brand-100 mb-10 leading-relaxed font-sans font-light">
                    Join our community of passionate cooks. Share your secret ingredients, 
                    discover global flavors, and master the art of cooking.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <button 
                      onClick={() => setActiveTab('recipes')}
                      className="px-8 py-4 bg-white text-brand-900 rounded-full font-bold hover:bg-brand-50 transition-all flex items-center gap-2 group"
                    >
                      Explore Recipes
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                    <button 
                      onClick={() => setActiveTab('add')}
                      className="px-8 py-4 bg-brand-500 text-white rounded-full font-bold hover:bg-brand-600 transition-all"
                    >
                      Share a Recipe
                    </button>
                  </div>
                </motion.div>
              </div>
            </section>

            {/* Featured Recipes */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-end mb-12">
                <div>
                  <h2 className="text-4xl font-serif font-bold text-brand-950 mb-2">Featured Recipes</h2>
                  <p className="text-brand-500">Hand-picked delights from our top chefs.</p>
                </div>
                <button 
                  onClick={() => setActiveTab('recipes')}
                  className="text-brand-600 font-bold flex items-center gap-2 hover:gap-3 transition-all"
                >
                  View all recipes <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {recipes.slice(0, 3).map(recipe => (
                  <RecipeCard key={recipe.id} recipe={recipe} onClick={setSelectedRecipe} />
                ))}
              </div>
            </section>

            {/* Community Stats */}
            <section className="bg-brand-900 py-20 overflow-hidden relative">
              <div className="absolute top-0 right-0 opacity-10">
                <ChefHat className="w-96 h-96 -mr-20 -mt-20 text-white" />
              </div>
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
                  {[
                    { label: 'Recipes Shared', value: '12k+' },
                    { label: 'Expert Chefs', value: '450+' },
                    { label: 'Cooking Tips', value: '3.2k' },
                    { label: 'Happy Cooks', value: '50k+' },
                  ].map((stat, i) => (
                    <div key={i} className="space-y-2">
                      <p className="text-5xl font-serif font-bold text-white">{stat.value}</p>
                      <p className="text-brand-400 text-sm font-bold uppercase tracking-widest">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        );
      case 'recipes':
        return (
          <div className="max-w-7xl mx-auto px-4 py-12 space-y-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <h1 className="text-5xl font-serif font-bold text-brand-950 mb-2">Recipe Library</h1>
                <p className="text-brand-500">Discover your next favorite meal from our collection.</p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-400" />
                  <input 
                    type="text"
                    placeholder="Search recipes..."
                    className="pl-10 pr-4 py-3 rounded-2xl bg-white border border-brand-200 focus:ring-2 focus:ring-brand-500 outline-none w-full sm:w-64 transition-all"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                  />
                </div>
                <div className="relative">
                  <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-400" />
                  <select 
                    className="pl-10 pr-8 py-3 rounded-2xl bg-white border border-brand-200 focus:ring-2 focus:ring-brand-500 outline-none appearance-none cursor-pointer"
                    value={selectedCategory}
                    onChange={e => setSelectedCategory(e.target.value)}
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {filteredRecipes.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredRecipes.map(recipe => (
                  <RecipeCard key={recipe.id} recipe={recipe} onClick={setSelectedRecipe} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white rounded-[3rem] border border-dashed border-brand-300">
                <div className="w-20 h-20 bg-brand-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Search className="w-10 h-10 text-brand-300" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-brand-900 mb-2">No recipes found</h3>
                <p className="text-brand-500">Try adjusting your search or filters.</p>
              </div>
            )}
          </div>
        );
      case 'tips':
        return <TipsSection tips={MOCK_TIPS} />;
      case 'add':
        return <RecipeForm onSave={handleSaveRecipe} onCancel={() => setActiveTab('recipes')} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header activeTab={activeTab} setActiveTab={(tab) => {
        setActiveTab(tab);
        setSelectedRecipe(null);
      }} />
      
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab + (selectedRecipe?.id || '')}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="bg-white border-t border-brand-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-brand-500 rounded-lg">
                <ChefHat className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-serif font-bold text-brand-900">CulinaShare</span>
            </div>
            
            <div className="flex gap-8 text-sm font-medium text-brand-400">
              <button onClick={() => setActiveTab('home')} className="hover:text-brand-600 transition-colors">Home</button>
              <button onClick={() => setActiveTab('recipes')} className="hover:text-brand-600 transition-colors">Recipes</button>
              <button onClick={() => setActiveTab('tips')} className="hover:text-brand-600 transition-colors">Tips</button>
              <button onClick={() => setActiveTab('add')} className="hover:text-brand-600 transition-colors">Share</button>
            </div>

            <p className="text-sm text-brand-300">
              © 2024 CulinaShare. Made with love for food.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
