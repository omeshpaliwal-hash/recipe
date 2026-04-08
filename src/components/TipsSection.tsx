import React from 'react';
import { Lightbulb, User, Calendar, Tag } from 'lucide-react';
import { CookingTip } from '../types';
import { motion } from 'motion/react';

interface TipsSectionProps {
  tips: CookingTip[];
}

export function TipsSection({ tips }: TipsSectionProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-12 text-center">
        <h2 className="text-4xl font-serif font-bold text-brand-950 mb-4">Pro Cooking Tips</h2>
        <p className="text-brand-600 max-w-2xl mx-auto">
          Elevate your cooking game with these expert tips and tricks from our community of chefs.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {tips.map((tip, i) => (
          <motion.div
            key={tip.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="group bg-white p-8 rounded-[2rem] border border-brand-100 shadow-sm hover:shadow-xl transition-all duration-300"
          >
            <div className="w-12 h-12 bg-brand-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Lightbulb className="w-6 h-6 text-brand-600" />
            </div>
            
            <div className="flex items-center gap-2 mb-4">
              <span className="px-3 py-1 bg-brand-50 text-brand-500 text-[10px] font-bold uppercase tracking-widest rounded-full">
                {tip.category}
              </span>
            </div>

            <h3 className="text-xl font-serif font-bold text-brand-900 mb-4 leading-tight">
              {tip.title}
            </h3>
            
            <p className="text-brand-600 text-sm leading-relaxed mb-8">
              {tip.content}
            </p>

            <div className="flex items-center justify-between pt-6 border-t border-brand-50">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-brand-200 flex items-center justify-center">
                  <User className="w-4 h-4 text-brand-600" />
                </div>
                <span className="text-xs font-bold text-brand-700">{tip.author}</span>
              </div>
              <div className="flex items-center gap-1.5 text-brand-400">
                <Calendar className="w-3.5 h-3.5" />
                <span className="text-[10px] font-bold uppercase tracking-tighter">
                  {new Date(tip.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
