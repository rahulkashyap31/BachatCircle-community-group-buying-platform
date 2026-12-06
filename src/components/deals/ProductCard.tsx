'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Product } from '@/types';
import { useApp } from '@/context/AppContext';
import { calculateTierPricing, formatINR, formatTimeRemaining } from '@/lib/pricing';
import { TierProgressBar } from './TierProgressBar';
import { Users, Clock, Plus, Check, Sparkles, ShoppingBag } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, cart, openDealModal } = useApp();
  const [imgError, setImgError] = useState(false);
  const [timeInfo, setTimeInfo] = useState<{ text: string; isUrgent: boolean }>({
    text: '12h remaining',
    isUrgent: false,
  });

  const pricing = calculateTierPricing(product);

  React.useEffect(() => {
    setTimeInfo(formatTimeRemaining(product.endsAt));
  }, [product.endsAt]);

  // Check if item is already in cart
  const cartItem = cart.find((item) => item.product.id === product.id);
  const inCartQty = cartItem ? cartItem.quantity : 0;

  return (
    <div className="bg-white rounded-2xl border border-stone-200/90 shadow-2xs hover:shadow-md transition-all duration-300 flex flex-col overflow-hidden group">
      {/* Product Image & Badges */}
      <div
        onClick={() => openDealModal(product)}
        className="relative h-48 w-full bg-stone-100 cursor-pointer overflow-hidden"
      >
        {!imgError ? (
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            onError={() => setImgError(true)}
            unoptimized
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-stone-100 text-stone-400 p-4">
            <ShoppingBag className="w-10 h-10 text-emerald-800/40 mb-1" />
            <span className="text-xs font-medium text-stone-500 text-center">
              {product.name}
            </span>
          </div>
        )}

        {/* Top Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 items-start z-10">
          <span className="bg-[#0F3D2E] text-white text-[11px] font-bold px-2 py-0.5 rounded-md shadow-xs">
            Save {pricing.savingsPercentage}%
          </span>
          {product.isFeatured && (
            <span className="bg-amber-400 text-stone-950 text-[10px] font-bold px-1.5 py-0.5 rounded shadow-xs flex items-center gap-0.5">
              <Sparkles className="w-2.5 h-2.5" /> Society Favorite
            </span>
          )}
        </div>

        {/* Time remaining pill */}
        <div className="absolute bottom-2.5 left-2.5 z-10">
          <span
            className={`text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1 backdrop-blur-md shadow-xs ${
              timeInfo.isUrgent
                ? 'bg-rose-900/90 text-white'
                : 'bg-stone-900/80 text-stone-200'
            }`}
          >
            <Clock className="w-2.5 h-2.5" />
            {timeInfo.text}
          </span>
        </div>

        {/* Pack size pill */}
        <div className="absolute top-2.5 right-2.5 z-10">
          <span className="bg-white/95 text-stone-700 text-[11px] font-semibold px-2 py-0.5 rounded-md shadow-xs border border-stone-200/60">
            {product.packSize}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          {/* Brand & Category */}
          <div className="flex items-center justify-between text-[11px] text-stone-500 mb-1">
            <span className="font-semibold text-emerald-800 uppercase tracking-wider">
              {product.brand}
            </span>
            <div className="flex items-center gap-1 text-stone-500 font-medium">
              <Users className="w-3 h-3 text-emerald-700" />
              <span>{product.totalBuyers} neighbors</span>
            </div>
          </div>

          {/* Product Title */}
          <h3
            onClick={() => openDealModal(product)}
            className="text-base font-bold text-stone-900 leading-snug hover:text-emerald-800 cursor-pointer transition-colors line-clamp-2"
          >
            {product.name}
          </h3>
          {product.hindiName && (
            <p className="text-xs text-stone-500 mt-0.5 font-normal">
              {product.hindiName}
            </p>
          )}

          {/* Pricing Box */}
          <div className="mt-3 pt-3 border-t border-stone-100 flex items-baseline justify-between">
            <div>
              <div className="text-[10px] uppercase font-semibold text-stone-400">
                Confirmed Group Price
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-xl sm:text-2xl font-black text-[#0F3D2E] tracking-tight">
                  {formatINR(pricing.effectiveUnitPrice)}
                </span>
                <span className="text-xs text-stone-400 line-through">
                  MRP {formatINR(product.referenceMRP)}
                </span>
              </div>
            </div>

            {/* Savings callout */}
            <div className="text-right">
              <span className="inline-block text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200/80 px-2 py-0.5 rounded-lg">
                Save {formatINR(pricing.savingsPerUnit)}
              </span>
            </div>
          </div>

          {/* Progress bar towards next quantity tier */}
          <div className="mt-3">
            <TierProgressBar product={product} compact />
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-4 pt-3 border-t border-stone-100 flex items-center gap-2">
          <button
            onClick={() => openDealModal(product)}
            className="flex-1 text-xs font-semibold py-2 px-2.5 rounded-xl border border-stone-300 text-stone-700 hover:bg-stone-50 transition-colors"
          >
            View Tiers
          </button>

          <button
            onClick={() => addToCart(product, 1)}
            className="flex-1 flex items-center justify-center gap-1.5 bg-[#0F3D2E] hover:bg-[#14432A] text-white text-xs font-bold py-2 px-3 rounded-xl shadow-xs transition-all hover:scale-102"
          >
            {inCartQty > 0 ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-300" />
                <span>Add ({inCartQty})</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" />
                <span>Join Deal</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

