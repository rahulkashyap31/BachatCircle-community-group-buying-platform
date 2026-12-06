'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { CategoryChips } from '@/components/home/CategoryChips';
import { ProductCard } from '@/components/deals/ProductCard';
import { Sparkles, ArrowUpDown, ShoppingBag } from 'lucide-react';

export default function DealsPage() {
  const { filteredProducts, currentSociety } = useApp();
  const [sortBy, setSortBy] = useState<'popular' | 'savings' | 'price_low' | 'urgency'>('popular');

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'savings') {
      const saveA = (a.referenceMRP - a.confirmedPrice) / a.referenceMRP;
      const saveB = (b.referenceMRP - b.confirmedPrice) / b.referenceMRP;
      return saveB - saveA;
    }
    if (sortBy === 'price_low') {
      return a.confirmedPrice - b.confirmedPrice;
    }
    if (sortBy === 'urgency') {
      return new Date(a.endsAt).getTime() - new Date(b.endsAt).getTime();
    }
    // Default popular
    return b.currentUnits - a.currentUnits;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-stone-200">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-emerald-100 text-emerald-900">
              <Sparkles className="w-4 h-4 text-emerald-800" />
            </span>
            <h1 className="text-xl sm:text-2xl font-black text-stone-900 tracking-tight">
              Active Group Deals in {currentSociety.name}
            </h1>
          </div>
          <p className="text-xs text-stone-500 mt-1">
            Bulk orders aggregating from {currentSociety.activeHouseholds} society households
          </p>
        </div>

        {/* Sort selector */}
        <div className="flex items-center gap-2 self-start sm:self-auto text-xs">
          <span className="text-stone-500 font-medium flex items-center gap-1">
            <ArrowUpDown className="w-3.5 h-3.5" />
            Sort by:
          </span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'popular' | 'savings' | 'price_low' | 'urgency')}
            className="bg-white border border-stone-300 rounded-xl px-3 py-1.5 font-semibold text-stone-800 focus:outline-none focus:ring-2 focus:ring-emerald-700/30"
          >
            <option value="popular">Most Popular (Society Volume)</option>
            <option value="savings">Highest Savings %</option>
            <option value="urgency">Closing Soonest</option>
            <option value="price_low">Price: Low to High</option>
          </select>
        </div>
      </div>

      {/* Category Chips */}
      <CategoryChips />

      {/* Grid */}
      {sortedProducts.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-stone-200 shadow-2xs space-y-3">
          <div className="w-14 h-14 rounded-full bg-stone-100 text-stone-400 flex items-center justify-center mx-auto">
            <ShoppingBag className="w-7 h-7" />
          </div>
          <h3 className="text-base font-bold text-stone-800">
            No deals found for the current criteria
          </h3>
          <p className="text-xs text-stone-500 max-w-sm mx-auto">
            Try switching category chips or clearing your search query.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {sortedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

