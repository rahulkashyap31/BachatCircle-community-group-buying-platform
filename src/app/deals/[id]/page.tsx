'use client';

import React, { useState, Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { calculateTierPricing, formatINR, formatTimeRemaining } from '@/lib/pricing';
import { TierProgressBar } from '@/components/deals/TierProgressBar';
import {
  ArrowLeft,
  Users,
  Clock,
  Truck,
  Plus,
  Minus,
  Check,
  Share2,
  Sparkles,
  ShoppingBag,
} from 'lucide-react';

function DealDetailContent() {
  const params = useParams();
  const productId = params?.id as string;
  const { products, addToCart, cart, currentSociety, addToast } = useApp();

  const [quantity, setQuantity] = useState(1);
  const [imgError, setImgError] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const product = products.find((p) => p.id === productId);

  const [timeInfo, setTimeInfo] = useState<{ text: string; isUrgent: boolean }>({
    text: '12h remaining',
    isUrgent: false,
  });

  React.useEffect(() => {
    if (product?.endsAt) {
      setTimeInfo(formatTimeRemaining(product.endsAt));
    }
  }, [product?.endsAt]);

  if (!product) {
    return (
      <div className="bg-white rounded-3xl p-12 text-center border border-stone-200 shadow-2xs space-y-4">
        <div className="w-14 h-14 rounded-full bg-stone-100 text-stone-400 flex items-center justify-center mx-auto">
          <ShoppingBag className="w-7 h-7" />
        </div>
        <h2 className="text-lg font-bold text-stone-900">Deal Not Found</h2>
        <p className="text-xs text-stone-500 max-w-sm mx-auto">
          The requested group buying campaign may have concluded or is unavailable for {currentSociety.name}.
        </p>
        <Link
          href="/deals"
          className="inline-flex items-center gap-2 bg-[#0F3D2E] text-white text-xs font-bold py-2.5 px-5 rounded-xl"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Browse Active Deals</span>
        </Link>
      </div>
    );
  }

  const pricing = calculateTierPricing(product, quantity);

  const cartItem = cart.find((item) => item.product.id === product.id);
  const inCartQty = cartItem ? cartItem.quantity : 0;

  const handleShare = () => {
    navigator.clipboard?.writeText(
      `Join BachatCircle group order for ${product.name} at ${currentSociety.name}! Current price: ${formatINR(pricing.effectiveUnitPrice)} (MRP ${formatINR(product.referenceMRP)}). Help unlock the next wholesale tier!`
    );
    setIsCopied(true);
    addToast('success', 'Deal Invite Copied', 'Share on your society WhatsApp group!');
    setTimeout(() => setIsCopied(false), 2500);
  };

  const handleJoin = () => {
    addToCart(product, quantity);
  };

  return (
    <div className="space-y-6">
      {/* Back button */}
      <div>
        <Link
          href="/deals"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-emerald-800 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Deals</span>
        </Link>
      </div>

      <div className="bg-white rounded-3xl border border-stone-200/90 shadow-2xs p-5 sm:p-8 space-y-8">
        {/* Top Split: Image & Core Info */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Image */}
          <div className="relative h-72 sm:h-96 w-full rounded-3xl overflow-hidden bg-stone-100 border border-stone-200">
            {!imgError ? (
              <Image
                src={product.imageUrl}
                alt={product.name}
                fill
                className="object-cover"
                onError={() => setImgError(true)}
                unoptimized
                priority
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-4 text-stone-400">
                <ShoppingBag className="w-16 h-16 text-emerald-800/40 mb-2" />
                <span className="text-sm font-semibold">{product.name}</span>
              </div>
            )}

            <div className="absolute top-4 left-4 bg-[#0F3D2E] text-white text-xs font-bold px-3 py-1 rounded-lg shadow-sm">
              Save {pricing.savingsPercentage}% vs Retail MRP
            </div>

            <div className="absolute bottom-4 left-4 bg-stone-900/85 backdrop-blur-xs text-stone-200 text-xs px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
              <Clock className="w-3.5 h-3.5 text-amber-400" />
              <span>{timeInfo.text}</span>
            </div>
          </div>

          {/* Details & Actions */}
          <div className="space-y-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                  {product.brand}
                </span>
                <span className="text-xs font-medium text-stone-500">
                  {product.collectionPoint}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-black text-stone-900 leading-tight mt-1">
                {product.name}
              </h1>

              {product.hindiName && (
                <p className="text-sm text-stone-500 font-medium mt-0.5">
                  {product.hindiName}
                </p>
              )}

              <div className="mt-2 inline-block text-xs font-semibold text-stone-700 bg-stone-100 px-3 py-1 rounded-md">
                Pack Size: {product.packSize}
              </div>
            </div>

            {/* Price Box */}
            <div className="bg-emerald-50/70 p-4 sm:p-5 rounded-2xl border border-emerald-200/80 space-y-1">
              <span className="text-[11px] font-bold text-emerald-900 uppercase tracking-wide">
                Confirmed Society Batch Price
              </span>
              <div className="flex items-baseline gap-3">
                <span className="text-3xl sm:text-4xl font-black text-[#0F3D2E]">
                  {formatINR(pricing.effectiveUnitPrice)}
                </span>
                <span className="text-base text-stone-400 line-through">
                  MRP {formatINR(product.referenceMRP)}
                </span>
              </div>
              <p className="text-xs font-bold text-emerald-800 pt-1">
                You save {formatINR(pricing.savingsPerUnit)} per pack ({pricing.savingsPercentage}% lower than retail stores)
              </p>
            </div>

            {/* Participants */}
            <div className="flex items-center gap-3 text-xs text-stone-600 bg-stone-50 p-3 rounded-xl border border-stone-200">
              <Users className="w-4 h-4 text-emerald-700 shrink-0" />
              <div>
                <strong className="text-stone-900">{product.totalBuyers} neighbors</strong> in {currentSociety.name} ordered a total of <strong className="text-stone-900">{product.currentUnits} packs</strong> so far.
              </div>
            </div>

            {/* Quantity Selector & Join CTA */}
            <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-stone-200 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-stone-900 block">
                    Choose Quantity
                  </span>
                  <span className="text-[11px] text-stone-500">
                    Payable: <strong className="text-stone-900">{formatINR(pricing.effectiveUnitPrice * quantity)}</strong>
                  </span>
                </div>

                <div className="flex items-center border border-stone-300 rounded-xl bg-white p-1">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-8 h-8 rounded-lg hover:bg-stone-100 flex items-center justify-center text-stone-700"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center font-bold text-stone-900 text-sm">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="w-8 h-8 rounded-lg hover:bg-stone-100 flex items-center justify-center text-stone-700"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleJoin}
                  className="flex-1 flex items-center justify-center gap-2 bg-[#0F3D2E] hover:bg-[#14432A] text-white font-bold py-3 px-6 rounded-xl shadow-md transition-transform hover:scale-101 text-sm"
                >
                  <Plus className="w-4 h-4" />
                  <span>
                    {inCartQty > 0
                      ? `Add More (${quantity} pack)`
                      : `Join Group Deal (${quantity} pack)`}
                  </span>
                </button>

                <button
                  onClick={handleShare}
                  className="p-3 rounded-xl border border-stone-300 bg-white hover:bg-stone-50 text-stone-700 transition-colors"
                  title="Share with neighbors"
                >
                  {isCopied ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Share2 className="w-4 h-4 text-stone-600" />
                  )}
                </button>
              </div>

              <div className="text-[10px] text-stone-500 italic">
                * Future price reductions depend on society batch reaching the specified threshold and distributor confirmation.
              </div>
            </div>
          </div>
        </div>

        {/* Tier Ladder Section */}
        <div className="space-y-3 pt-4 border-t border-stone-200">
          <h3 className="text-base font-bold text-stone-900 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>Volume Discount Progress for {currentSociety.name}</span>
          </h3>
          <TierProgressBar product={product} />
        </div>

        {/* Description & Transparency breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-stone-200">
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-stone-900">
              Product Overview & Wholesaler Source
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              {product.description}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {product.tags?.map((t) => (
                <span
                  key={t}
                  className="text-xs bg-stone-100 text-stone-700 px-2.5 py-1 rounded-md font-medium"
                >
                  ✓ {t}
                </span>
              ))}
            </div>
            <p className="text-xs text-emerald-800 font-semibold pt-2">
              Procured via: {product.wholesalerPartner}
            </p>
          </div>

          {/* Delivery Details */}
          <div className="bg-[#FAF9F5] p-5 rounded-2xl border border-stone-200 space-y-3 text-xs">
            <div className="flex items-center gap-2 font-bold text-stone-900">
              <Truck className="w-4 h-4 text-emerald-700" />
              <span>Consolidated Delivery Information</span>
            </div>
            <p className="text-stone-600 leading-relaxed">
              Consolidated order delivery scheduled for <strong>{product.estimatedDelivery} ({product.deliveryDate})</strong> at <strong>{product.collectionPoint}</strong>.
            </p>
            <p className="text-stone-600">
              Option to choose doorstep delivery to your flat is available at checkout for a nominal ₹25 fee.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DealDetailPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-xs text-stone-500">Loading deal details...</div>}>
      <DealDetailContent />
    </Suspense>
  );
}
