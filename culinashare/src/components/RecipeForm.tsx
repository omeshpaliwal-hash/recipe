import React, { useState } from 'react';
import { Plus, Trash2, Image as ImageIcon, Clock, Users, Tag } from 'lucide-react';
import { Recipe } from '../types';
import { motion } from 'motion/react';

interface RecipeFormProps {
  onSave: (recipe: Omit<Recipe, 'id' | 'createdAt' | 'likes'>) => void;
  onCancel: () => void;
}

export function RecipeForm({ onSave, onCancel }: RecipeFormProps) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    image: '',
    author: '',
    prepTime: '',
    cookTime: '',
    servings: 2,
    difficulty: 'Medium' as const,
    category: 'General',
    ingredients: [''],
    instructions: [''],
    tips: ['']
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  const addField = (field: 'ingredients' | 'instructions' | 'tips') => {
    setFormData({ ...formData, [field]: [...formData[field], ''] });
  };

  const removeField = (field: 'ingredients' | 'instructions' | 'tips', index: number) => {
    const newArr = formData[field].filter((_, i) => i !== index);
    setFormData({ ...formData, [field]: newArr });
  };

  const updateField = (field: 'ingredients' | 'instructions' | 'tips', index: number, value: string) => {
    const newArr = [...formData[field]];
    newArr[index] = value;
    setFormData({ ...formData, [field]: newArr });
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-4xl mx-auto px-4 py-12"
    >
      <div className="bg-white rounded-[2.5rem] shadow-2xl border border-brand-100 overflow-hidden">
        <div className="bg-brand-900 p-8 text-white">
          <h2 className="text-3xl font-serif font-bold">Share Your Culinary Masterpiece</h2>
          <p className="text-brand-300 mt-2">Fill in the details below to share your recipe with the community.</p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-brand-500">Recipe Title</label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Grandma's Secret Pasta"
                  className="w-full px-4 py-3 rounded-xl border border-brand-200 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all"
                  value={formData.title}
                  onChange={e => setFormData({ ...formData, title: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-brand-500">Short Description</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Tell us a bit about this dish..."
                  className="w-full px-4 py-3 rounded-xl border border-brand-200 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all resize-none"
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-brand-500">Category</label>
                  <div className="relative">
                    <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-400" />
                    <input
                      type="text"
                      placeholder="e.g. Italian"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-brand-200 focus:ring-2 focus:ring-brand-500 outline-none"
                      value={formData.category}
                      onChange={e => setFormData({ ...formData, category: e.target.value })}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-brand-500">Difficulty</label>
                  <select
                    className="w-full px-4 py-3 rounded-xl border border-brand-200 focus:ring-2 focus:ring-brand-500 outline-none appearance-none bg-white"
                    value={formData.difficulty}
                    onChange={e => setFormData({ ...formData, difficulty: e.target.value as any })}
                  >
                    <option>Easy</option>
                    <option>Medium</option>
                    <option>Hard</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-brand-500">Image URL</label>
                <div className="relative">
                  <ImageIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-400" />
                  <input
                    required
                    type="url"
                    placeholder="https://images.unsplash.com/..."
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-brand-200 focus:ring-2 focus:ring-brand-500 outline-none"
                    value={formData.image}
                    onChange={e => setFormData({ ...formData, image: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-brand-500">Prep Time</label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-400" />
                    <input
                      type="text"
                      placeholder="15 mins"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-brand-200 focus:ring-2 focus:ring-brand-500 outline-none"
                      value={formData.prepTime}
                      onChange={e => setFormData({ ...formData, prepTime: e.target.value })}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-brand-500">Cook Time</label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-400" />
                    <input
                      type="text"
                      placeholder="30 mins"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-brand-200 focus:ring-2 focus:ring-brand-500 outline-none"
                      value={formData.cookTime}
                      onChange={e => setFormData({ ...formData, cookTime: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-brand-500">Servings</label>
                  <div className="relative">
                    <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-400" />
                    <input
                      type="number"
                      min="1"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-brand-200 focus:ring-2 focus:ring-brand-500 outline-none"
                      value={formData.servings}
                      onChange={e => setFormData({ ...formData, servings: parseInt(e.target.value) })}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-brand-500">Your Name</label>
                  <input
                    required
                    type="text"
                    placeholder="Chef Omesh"
                    className="w-full px-4 py-3 rounded-xl border border-brand-200 focus:ring-2 focus:ring-brand-500 outline-none"
                    value={formData.author}
                    onChange={e => setFormData({ ...formData, author: e.target.value })}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-serif font-bold text-brand-900">Ingredients</h3>
              <button
                type="button"
                onClick={() => addField('ingredients')}
                className="flex items-center gap-2 text-sm font-bold text-brand-600 hover:text-brand-700"
              >
                <Plus className="w-4 h-4" /> Add Ingredient
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {formData.ingredients.map((ing, i) => (
                <div key={i} className="flex gap-2">
                  <input
                    required
                    type="text"
                    placeholder={`Ingredient ${i + 1}`}
                    className="flex-1 px-4 py-2 rounded-lg border border-brand-200 outline-none"
                    value={ing}
                    onChange={e => updateField('ingredients', i, e.target.value)}
                  />
                  {formData.ingredients.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeField('ingredients', i)}
                      className="p-2 text-brand-300 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-serif font-bold text-brand-900">Instructions</h3>
              <button
                type="button"
                onClick={() => addField('instructions')}
                className="flex items-center gap-2 text-sm font-bold text-brand-600 hover:text-brand-700"
              >
                <Plus className="w-4 h-4" /> Add Step
              </button>
            </div>
            <div className="space-y-4">
              {formData.instructions.map((step, i) => (
                <div key={i} className="flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center font-bold text-sm">
                    {i + 1}
                  </span>
                  <textarea
                    required
                    rows={2}
                    placeholder={`Describe step ${i + 1}...`}
                    className="flex-1 px-4 py-2 rounded-lg border border-brand-200 outline-none resize-none"
                    value={step}
                    onChange={e => updateField('instructions', i, e.target.value)}
                  />
                  {formData.instructions.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeField('instructions', i)}
                      className="p-2 text-brand-300 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-end gap-4 pt-6 border-t border-brand-100">
            <button
              type="button"
              onClick={onCancel}
              className="px-8 py-3 rounded-full font-bold text-brand-500 hover:bg-brand-50 transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-12 py-3 bg-brand-900 text-white rounded-full font-bold shadow-xl shadow-brand-200 hover:bg-brand-950 hover:-translate-y-0.5 transition-all"
            >
              Publish Recipe
            </button>
          </div>
        </form>
      </div>
    </motion.div>
  );
}
