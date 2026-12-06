'use client';

import React from 'react';
import { Product } from '@/types';
import { calculateTierPricing, formatINR } from '@/lib/pricing';
import { Sparkles, CheckCircle2, Lock } from 'lucide-react';

interface TierProgressBarProps {
  product: Product;
  compact?: boolean;
}

export function TierProgressBar({ product, compact = false }: TierProgressBarProps) {
  const pricing = calculateTierPricing(product);
  const { currentTier, nextTier, unitsToNextTier, percentProgressToNextTier, hasReachedMaxTier } = pricing;

  if (!product.tiers || product.tiers.length === 0) {
    return null;
  }

  if (compact) {
    return (
      <div className="space-y-1.5 w-full">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-semibold text-emerald-800 flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
            {currentTier.label}: {formatINR(currentTier.unitPrice)}
          </span>
          {nextTier ? (
            <span className="text-stone-500 font-medium">
              Next: <strong className="text-stone-800">{formatINR(nextTier.unitPrice)}</strong>
            </span>
          ) : (
            <span className="text-amber-800 font-bold bg-amber-50 px-1.5 py-0.5 rounded text-[10px]">
              Max Wholesale!
            </span>
          )}
        </div>

        {/* Bar */}
        <div className="w-full bg-stone-200 h-2 rounded-full overflow-hidden relative">
          <div
            className="bg-emerald-600 h-full rounded-full transition-all duration-500"
            style={{ width: `${hasReachedMaxTier ? 100 : percentProgressToNextTier}%` }}
          />
        </div>

        <div className="flex items-center justify-between text-[10px] text-stone-500">
          <span>{product.currentUnits} units ordered</span>
          {nextTier ? (
            <span className="text-amber-800 font-medium">
              {unitsToNextTier} more to reach {formatINR(nextTier.unitPrice)}
            </span>
          ) : (
            <span className="text-emerald-700 font-medium">Lowest tier unlocked!</span>
          )}
        </div>
      </div>
    );
  }

  // Full detailed display
  return (
    <div className="bg-stone-50 p-3.5 rounded-xl border border-stone-200/90 space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-semibold text-stone-900">
            Society Volume Progress
          </span>
        </div>
        <span className="text-xs font-bold text-emerald-800 bg-emerald-100/80 px-2 py-0.5 rounded-md">
          {product.currentUnits} units locked
        </span>
      </div>

      {/* Visual tier steps */}
      <div className="grid grid-cols-3 gap-1.5 text-center text-xs">
        {product.tiers.map((tier) => {
          const isUnlocked = product.currentUnits >= tier.minUnits;
          const isNext = nextTier?.tierNumber === tier.tierNumber;

          return (
            <div
              key={tier.tierNumber}
              className={`p-2 rounded-lg border transition-all ${
                isUnlocked
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-900 font-semibold'
                  : isNext
                  ? 'bg-amber-50/70 border-amber-300 text-stone-800 font-medium ring-1 ring-amber-300'
                  : 'bg-white border-stone-200 text-stone-400'
              }`}
            >
              <div className="flex items-center justify-center gap-1 text-[11px] mb-0.5">
                {isUnlocked ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                ) : (
                  <Lock className="w-3 h-3 text-stone-400 shrink-0" />
                )}
                <span className="truncate">{tier.minUnits}+ packs</span>
              </div>
              <div className="text-xs sm:text-sm font-bold text-stone-900">
                {formatINR(tier.unitPrice)}
              </div>
              <div className="text-[10px] text-stone-500 truncate">
                {isUnlocked ? 'Unlocked' : isNext ? 'Target Tier' : 'Locked'}
              </div>
            </div>
          );
        })}
      </div>

      {/* Progress slider bar */}
      <div className="space-y-1">
        <div className="w-full bg-stone-200 h-2.5 rounded-full overflow-hidden">
          <div
            className="bg-linear-to-r from-emerald-600 to-emerald-500 h-full rounded-full transition-all duration-700"
            style={{ width: `${hasReachedMaxTier ? 100 : percentProgressToNextTier}%` }}
          />
        </div>
        <div className="flex items-center justify-between text-[11px] text-stone-600 pt-0.5">
          <span>Current Confirmed Price: <strong className="text-emerald-800">{formatINR(pricing.effectiveUnitPrice)}</strong></span>
          {nextTier ? (
            <span className="text-amber-800 font-semibold flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              {unitsToNextTier} more to drop to {formatINR(nextTier.unitPrice)}
            </span>
          ) : (
            <span className="text-emerald-700 font-semibold">Maximum wholesale tier reached!</span>
          )}
        </div>
      </div>

      <p className="text-[10px] text-stone-500 italic leading-snug">
        * Confirmed price is guaranteed. Next lower tier unlocks for everyone once total society batch reaches the threshold and wholesaler accepts.
      </p>
    </div>
  );
}

