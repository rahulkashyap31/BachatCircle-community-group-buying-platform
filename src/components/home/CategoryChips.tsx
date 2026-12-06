'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { Category } from '@/types';
import {
  Sparkles,
  Wheat,
  Utensils,
  Droplets,
  PackageCheck,
  SprayCan,
  Coffee,
} from 'lucide-react';

interface CategoryOption {
  id: Category;
  label: string;
  hindiLabel: string;
  icon: React.ElementType;
}

const CATEGORIES: CategoryOption[] = [
  { id: 'all', label: 'All Deals', hindiLabel: 'सभी वस्तुएं', icon: Sparkles },
  { id: 'atta-flours', label: 'Atta & Flours', hindiLabel: 'आटा एवं अनाज', icon: Wheat },
  { id: 'rice-grains', label: 'Basmati & Rice', hindiLabel: 'बासमती चावल', icon: Utensils },
  { id: 'edible-oils', label: 'Oils & Ghee', hindiLabel: 'तेल और घी', icon: Droplets },
  { id: 'dals-pulses', label: 'Dals & Pulses', hindiLabel: 'दालें एवं दलहन', icon: PackageCheck },
  { id: 'household', label: 'Cleaning & Wash', hindiLabel: 'सफाई एवं डिटर्जेंट', icon: SprayCan },
  { id: 'tea-spices', label: 'Tea & Spices', hindiLabel: 'चाय एवं मसाले', icon: Coffee },
];

export function CategoryChips() {
  const { selectedCategory, setSelectedCategory, products } = useApp();

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-stone-900 tracking-tight">
          Explore Society Staples
        </h3>
        <span className="text-xs text-stone-500 font-medium">
          Showing {products.length} live group buys
        </span>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0">
        {CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          const isSelected = selectedCategory === cat.id;

          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all shrink-0 ${
                isSelected
                  ? 'bg-[#0F3D2E] text-white shadow-sm ring-1 ring-emerald-700 scale-102'
                  : 'bg-white text-stone-700 border border-stone-200/90 hover:bg-stone-50 hover:border-stone-300'
              }`}
            >
              <Icon
                className={`w-3.5 h-3.5 ${
                  isSelected ? 'text-emerald-300' : 'text-stone-500'
                }`}
              />
              <div className="text-left">
                <span>{cat.label}</span>
                <span className={`hidden sm:inline text-[10px] ml-1.5 opacity-80 ${isSelected ? 'text-emerald-200' : 'text-stone-400'}`}>
                  {cat.hindiLabel}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

