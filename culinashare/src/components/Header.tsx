import React from 'react';
import { ChefHat, Search, PlusCircle, BookOpen, Lightbulb } from 'lucide-react';
import { cn } from '../lib/utils';

interface HeaderProps {
  activeTab: 'home' | 'recipes' | 'tips' | 'add';
  setActiveTab: (tab: 'home' | 'recipes' | 'tips' | 'add') => void;
}

export function Header({ activeTab, setActiveTab }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full bg-brand-50/80 backdrop-blur-md border-b border-brand-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div 
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => setActiveTab('home')}
          >
            <div className="p-2 bg-brand-500 rounded-xl group-hover:bg-brand-600 transition-colors">
              <ChefHat className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-serif font-bold tracking-tight text-brand-900">
              CulinaShare
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            {[
              { id: 'home', label: 'Home', icon: BookOpen },
              { id: 'recipes', label: 'Recipes', icon: Search },
              { id: 'tips', label: 'Cooking Tips', icon: Lightbulb },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={cn(
                  "flex items-center gap-2 text-sm font-medium transition-colors hover:text-brand-600",
                  activeTab === item.id ? "text-brand-600" : "text-brand-400"
                )}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setActiveTab('add')}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all",
                activeTab === 'add' 
                  ? "bg-brand-600 text-white shadow-lg shadow-brand-200" 
                  : "bg-brand-100 text-brand-700 hover:bg-brand-200"
              )}
            >
              <PlusCircle className="w-4 h-4" />
              <span>Share Recipe</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
