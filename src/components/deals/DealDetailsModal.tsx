'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useApp } from '@/context/AppContext';
import { calculateTierPricing, formatINR, formatTimeRemaining } from '@/lib/pricing';
import { TierProgressBar } from './TierProgressBar';
import {
  X,
  Clock,
  Truck,
  Building2,
  ShieldCheck,
  Plus,
  Minus,
  Check,
  ShoppingBag,
  Sparkles,
  Share2,
} from 'lucide-react';

export function DealDetailsModal() {
  const { selectedDealProduct, closeDealModal, addToCart, cart, addToast, currentSociety } = useApp();
  const [selectedQuantity, setSelectedQuantity] = useState(1);
  const [imgError, setImgError] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [timeInfo, setTimeInfo] = useState<{ text: string; isUrgent: boolean }>({
    text: '12h remaining',
    isUrgent: false,
  });

  const product = selectedDealProduct;

  React.useEffect(() => {
    if (product?.endsAt) {
      setTimeInfo(formatTimeRemaining(product.endsAt));
    }
  }, [product?.endsAt]);

  if (!product) return null;

  const pricing = calculateTierPricing(product, selectedQuantity);

  // Check if item is already in cart
  const cartItem = cart.find((item) => item.product.id === product.id);
  const alreadyInCartQty = cartItem ? cartItem.quantity : 0;

  const handleJoinDeal = () => {
    addToCart(product, selectedQuantity);
    closeDealModal();
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(
      `Hey neighbors! Join the BachatCircle group order for ${product.name} at ${currentSociety.name}. Current price is ${formatINR(pricing.effectiveUnitPrice)} (MRP ${formatINR(product.referenceMRP)}). Help unlock the next wholesale tier!`
    );
    setCopiedLink(true);
    addToast('success', 'Deal Invite Copied', 'Share on your society WhatsApp group!');
    setTimeout(() => setCopiedLink(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-stone-950/60 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-stone-200 overflow-hidden my-6 max-h-[92vh] flex flex-col">
        {/* Header with Close */}
        <div className="p-4 sm:p-5 border-b border-stone-100 flex items-center justify-between bg-[#FAF9F5]">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100/70 px-2.5 py-1 rounded-full">
              Society Group Buy
            </span>
            <span className="text-xs text-stone-500 font-medium hidden sm:inline">
              {currentSociety.name}
            </span>
          </div>
          <button
            onClick={closeDealModal}
            className="w-8 h-8 rounded-full bg-stone-200/80 hover:bg-stone-300 text-stone-700 flex items-center justify-center transition-colors"
            aria-label="Close deal modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto p-4 sm:p-6 space-y-6">
          {/* Top section: Image & Pricing summary */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
            {/* Image */}
            <div className="relative h-60 w-full rounded-2xl overflow-hidden bg-stone-100 border border-stone-200">
              {!imgError ? (
                <Image
                  src={product.imageUrl}
                  alt={product.name}
                  fill
                  className="object-cover"
                  onError={() => setImgError(true)}
                  unoptimized
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-4 text-stone-400">
                  <ShoppingBag className="w-12 h-12 text-emerald-700/40 mb-2" />
                  <span className="text-sm font-semibold">{product.name}</span>
                </div>
              )}

              <div className="absolute top-3 left-3 bg-[#0F3D2E] text-white text-xs font-bold px-2.5 py-1 rounded-lg shadow-sm">
                Save {pricing.savingsPercentage}% vs Retail
              </div>

              <div className="absolute bottom-3 left-3 bg-stone-900/85 backdrop-blur-xs text-stone-200 text-xs px-2.5 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
                <Clock className="w-3.5 h-3.5 text-amber-400" />
                <span>{timeInfo.text}</span>
              </div>
            </div>

            {/* Title & Key Specs */}
            <div className="space-y-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                  {product.brand}
                </span>
                <h2 className="text-lg sm:text-xl font-bold text-stone-900 leading-snug">
                  {product.name}
                </h2>
                {product.hindiName && (
                  <p className="text-sm text-stone-500 font-medium">
                    {product.hindiName}
                  </p>
                )}
                <div className="mt-1 inline-block text-xs font-semibold text-stone-700 bg-stone-100 px-2.5 py-0.5 rounded-md">
                  Pack Size: {product.packSize}
                </div>
              </div>

              {/* Price Callout */}
              <div className="bg-emerald-50/70 p-3.5 rounded-2xl border border-emerald-200/80">
                <div className="text-[11px] font-semibold text-emerald-900 uppercase">
                  Confirmed Society Price
                </div>
                <div className="flex items-baseline gap-2.5 mt-0.5">
                  <span className="text-3xl font-black text-[#0F3D2E]">
                    {formatINR(pricing.effectiveUnitPrice)}
                  </span>
                  <span className="text-sm text-stone-400 line-through">
                    MRP {formatINR(product.referenceMRP)}
                  </span>
                </div>
                <div className="mt-1 text-xs font-bold text-emerald-700">
                  You save {formatINR(pricing.savingsPerUnit)} per pack ({pricing.savingsPercentage}% off)
                </div>
              </div>

              {/* Neighbors Cohort Avatars */}
              <div className="flex items-center gap-2 pt-1 text-xs text-stone-600">
                <div className="flex -space-x-2 overflow-hidden">
                  <div className="w-7 h-7 rounded-full bg-emerald-700 text-white flex items-center justify-center font-bold text-[10px] ring-2 ring-white">
                    RK
                  </div>
                  <div className="w-7 h-7 rounded-full bg-amber-600 text-white flex items-center justify-center font-bold text-[10px] ring-2 ring-white">
                    SV
                  </div>
                  <div className="w-7 h-7 rounded-full bg-teal-600 text-white flex items-center justify-center font-bold text-[10px] ring-2 ring-white">
                    AD
                  </div>
                </div>
                <div className="font-medium">
                  <span className="font-bold text-stone-900">{product.totalBuyers} neighbors</span> in {currentSociety.name} already joined
                </div>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="text-sm text-stone-600 leading-relaxed bg-stone-50/60 p-3.5 rounded-xl border border-stone-200/60">
            <p>{product.description}</p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {product.tags?.map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] bg-white text-stone-600 border border-stone-200 px-2 py-0.5 rounded-md font-medium"
                >
                  ✓ {tag}
                </span>
              ))}
              <span className="text-[11px] bg-white text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-md font-medium">
                Wholesaler: {product.wholesalerPartner}
              </span>
            </div>
          </div>

          {/* Quantity Tier Progress Ladder */}
          <div>
            <h4 className="text-sm font-bold text-stone-900 mb-2 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-500" />
              Volume Discount Tiers for {currentSociety.name}
            </h4>
            <TierProgressBar product={product} />
          </div>

          {/* Transparent Wholesale Savings Breakdown */}
          <div className="bg-[#FAF9F5] p-4 rounded-2xl border border-stone-200/80 space-y-2.5 text-xs">
            <div className="flex items-center gap-1.5 font-bold text-stone-900">
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
              <span>Transparent Price Breakdown (Wholesale vs Supermarket)</span>
            </div>
            <div className="space-y-1.5 text-stone-600">
              <div className="flex justify-between">
                <span>Traditional Supermarket / Local Kirana MRP:</span>
                <span className="font-semibold text-stone-900">{formatINR(product.referenceMRP)}</span>
              </div>
              <div className="flex justify-between">
                <span>Direct Bulk Wholesaler Base Price:</span>
                <span className="font-semibold text-emerald-800">{formatINR(pricing.effectiveUnitPrice * 0.95)}</span>
              </div>
              <div className="flex justify-between">
                <span>BachatCircle Platform & Society Logistics Fee (5%):</span>
                <span className="font-semibold text-stone-700">{formatINR(pricing.effectiveUnitPrice * 0.05)}</span>
              </div>
              <div className="pt-1.5 border-t border-stone-200 flex justify-between font-bold text-stone-900 text-sm">
                <span>Your Confirmed Group Buy Price:</span>
                <span className="text-[#0F3D2E]">{formatINR(pricing.effectiveUnitPrice)}</span>
              </div>
            </div>
          </div>

          {/* Delivery & Hub Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-stone-50 border border-stone-200 flex items-start gap-2.5">
              <Truck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-stone-900">Delivery Schedule</p>
                <p className="text-stone-500 mt-0.5">{product.estimatedDelivery} ({product.deliveryDate})</p>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-stone-50 border border-stone-200 flex items-start gap-2.5">
              <Building2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-stone-900">Society Collection Hub</p>
                <p className="text-stone-500 mt-0.5">{product.collectionPoint} (or choose doorstep delivery at checkout)</p>
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Action Footer */}
        <div className="p-4 sm:p-5 border-t border-stone-200 bg-[#FAF9F5] flex flex-col sm:flex-row items-center justify-between gap-3">
          {/* Quantity Selector */}
          <div className="flex items-center justify-between w-full sm:w-auto gap-4">
            <div className="flex items-center border border-stone-300 rounded-xl bg-white p-1 shadow-2xs">
              <button
                onClick={() => setSelectedQuantity((q) => Math.max(1, q - 1))}
                className="w-8 h-8 rounded-lg hover:bg-stone-100 flex items-center justify-center text-stone-700 transition-colors"
                aria-label="Decrease quantity"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-10 text-center font-bold text-stone-900 text-sm">
                {selectedQuantity}
              </span>
              <button
                onClick={() => setSelectedQuantity((q) => q + 1)}
                className="w-8 h-8 rounded-lg hover:bg-stone-100 flex items-center justify-center text-stone-700 transition-colors"
                aria-label="Increase quantity"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <div className="text-right sm:text-left">
              <div className="text-base font-black text-stone-900">
                {formatINR(pricing.effectiveUnitPrice * selectedQuantity)}
              </div>
              <div className="text-[11px] font-semibold text-emerald-700">
                Total savings: {formatINR(pricing.savingsPerUnit * selectedQuantity)}
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={handleShare}
              className="p-3 rounded-xl border border-stone-300 bg-white hover:bg-stone-50 text-stone-700 transition-colors shrink-0"
              title="Share deal with flat neighbors"
            >
              {copiedLink ? (
                <Check className="w-4 h-4 text-emerald-600" />
              ) : (
                <Share2 className="w-4 h-4 text-stone-600" />
              )}
            </button>

            <button
              onClick={handleJoinDeal}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-2 bg-[#0F3D2E] hover:bg-[#14432A] text-white font-bold text-sm py-3 px-6 rounded-xl shadow-md transition-all hover:scale-102"
            >
              <Plus className="w-4 h-4" />
              <span>
                {alreadyInCartQty > 0
                  ? `Add More (+${selectedQuantity})`
                  : `Join Group Deal (${selectedQuantity} pack)`}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

