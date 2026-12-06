'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { calculateTierPricing, formatINR } from '@/lib/pricing';
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  Sparkles,
  Building2,
  Truck,
  ShieldCheck,
} from 'lucide-react';

export default function CartPage() {
  const {
    cart,
    updateQuantity,
    removeFromCart,
    clearCart,
    cartTotals,
    deliveryMethod,
    setDeliveryMethod,
    setIsCheckoutOpen,
    currentSociety,
  } = useApp();

  if (cart.length === 0) {
    return (
      <div className="bg-white rounded-3xl p-12 text-center border border-stone-200 shadow-2xs space-y-4 max-w-xl mx-auto my-8">
        <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-stone-900">
          Your Society Batch Cart is Empty
        </h2>
        <p className="text-xs text-stone-500 max-w-sm mx-auto leading-relaxed">
          You haven&apos;t added any items to {currentSociety.name}&apos;s weekly grocery batch yet.
          Join ongoing community orders to lock in wholesale discounts.
        </p>
        <Link
          href="/deals"
          className="inline-flex items-center gap-2 bg-[#0F3D2E] hover:bg-[#14432A] text-white text-xs font-bold py-3 px-6 rounded-xl shadow-xs transition-colors"
        >
          <span>Browse Active Society Deals</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between pb-4 border-b border-stone-200">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-stone-900 tracking-tight">
            Society Batch Cart
          </h1>
          <p className="text-xs text-stone-500 mt-0.5">
            {currentSociety.name} • {cartTotals.totalItemsCount} items selected
          </p>
        </div>

        <button
          onClick={clearCart}
          className="text-xs text-rose-600 hover:text-rose-800 font-semibold"
        >
          Clear Cart
        </button>
      </div>

      {/* Savings Banner */}
      <div className="bg-emerald-50 border border-emerald-200 rounded-3xl p-4 sm:p-5 flex items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-emerald-700 text-white flex items-center justify-center shrink-0">
          <Sparkles className="w-6 h-6 text-emerald-200" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-emerald-950">
            Total Community Savings: {formatINR(cartTotals.groupSavings)} ({cartTotals.overallSavingsPercent}% off MRP)
          </h3>
          <p className="text-xs text-emerald-800 mt-0.5">
            By pooling orders with your society neighbors, you pay wholesale distributor prices instead of supermarket retail rates.
          </p>
        </div>
      </div>

      {/* Items List */}
      <div className="space-y-3">
        {cart.map((item) => {
          const pricing = calculateTierPricing(item.product);
          const itemSubtotal = pricing.effectiveUnitPrice * item.quantity;
          const itemMrpTotal = item.product.referenceMRP * item.quantity;
          const itemSavings = itemMrpTotal - itemSubtotal;

          return (
            <div
              key={item.product.id}
              className="bg-white rounded-2xl p-4 sm:p-5 border border-stone-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4">
                <div className="relative w-16 h-16 rounded-xl bg-stone-100 overflow-hidden shrink-0 border border-stone-200">
                  <Image
                    src={item.product.imageUrl}
                    alt={item.product.name}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800">
                    {item.product.brand}
                  </span>
                  <h4 className="text-sm font-bold text-stone-900 leading-snug">
                    {item.product.name}
                  </h4>
                  <p className="text-xs text-stone-500">
                    {item.product.packSize}
                  </p>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-sm font-black text-stone-900">
                      {formatINR(pricing.effectiveUnitPrice)}
                    </span>
                    <span className="text-xs text-stone-400 line-through">
                      MRP {formatINR(item.product.referenceMRP)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Counter & Subtotal */}
              <div className="flex items-center justify-between sm:justify-end gap-6 pt-3 sm:pt-0 border-t sm:border-t-0 border-stone-100">
                <div className="flex items-center border border-stone-200 rounded-lg bg-stone-50 p-1">
                  <button
                    onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                    className="w-7 h-7 rounded flex items-center justify-center text-stone-700 hover:bg-white"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-10 text-center text-xs font-bold text-stone-900">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                    className="w-7 h-7 rounded flex items-center justify-center text-stone-700 hover:bg-white"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="text-right min-w-20">
                  <div className="text-sm font-black text-stone-900">
                    {formatINR(itemSubtotal)}
                  </div>
                  <div className="text-[10px] text-emerald-700 font-semibold">
                    Saved {formatINR(itemSavings)}
                  </div>
                </div>

                <button
                  onClick={() => removeFromCart(item.product.id)}
                  className="text-stone-400 hover:text-rose-600 p-1.5 rounded-lg"
                  title="Remove item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Delivery Preference & Summary */}
      <div className="bg-white rounded-3xl p-6 sm:p-7 border border-stone-200/90 shadow-2xs space-y-5">
        <h3 className="text-sm font-bold text-stone-900">
          Delivery Preference in {currentSociety.name}
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <button
            type="button"
            onClick={() => setDeliveryMethod('society_hub')}
            className={`p-3.5 rounded-2xl border text-left transition-all ${
              deliveryMethod === 'society_hub'
                ? 'border-emerald-600 bg-emerald-50/70 font-semibold ring-1 ring-emerald-600'
                : 'border-stone-200 bg-white hover:bg-stone-50'
            }`}
          >
            <div className="flex items-center gap-2 text-emerald-800 font-bold mb-1">
              <Building2 className="w-4 h-4" />
              <span>Society Clubhouse Hub</span>
            </div>
            <p className="text-[11px] text-stone-500">
              Tower B Clubhouse / Gate 2 Collection Point
            </p>
            <p className="text-xs font-bold text-emerald-800 mt-2">
              FREE Single-Truck Delivery
            </p>
          </button>

          <button
            type="button"
            onClick={() => setDeliveryMethod('doorstep')}
            className={`p-3.5 rounded-2xl border text-left transition-all ${
              deliveryMethod === 'doorstep'
                ? 'border-emerald-600 bg-emerald-50/70 font-semibold ring-1 ring-emerald-600'
                : 'border-stone-200 bg-white hover:bg-stone-50'
            }`}
          >
            <div className="flex items-center gap-2 text-stone-900 font-bold mb-1">
              <Truck className="w-4 h-4" />
              <span>Flat Doorstep Delivery</span>
            </div>
            <p className="text-[11px] text-stone-500">
              Direct delivery to your tower & flat door
            </p>
            <p className="text-xs font-bold text-stone-900 mt-2">
              +₹25 Nominal Delivery Fee
            </p>
          </button>
        </div>

        {/* Calculations */}
        <div className="pt-4 border-t border-stone-200 space-y-2 text-xs">
          <div className="flex justify-between text-stone-600">
            <span>MRP Total:</span>
            <span className="line-through">{formatINR(cartTotals.mrpTotal)}</span>
          </div>
          <div className="flex justify-between font-bold text-emerald-800">
            <span>Society Batch Savings:</span>
            <span>- {formatINR(cartTotals.groupSavings)}</span>
          </div>
          <div className="flex justify-between text-stone-600">
            <span>Delivery Fee:</span>
            <span>
              {cartTotals.deliveryFee === 0 ? (
                <strong className="text-emerald-700">FREE</strong>
              ) : (
                formatINR(cartTotals.deliveryFee)
              )}
            </span>
          </div>
          <div className="pt-2 border-t border-stone-200 flex justify-between items-baseline font-black text-stone-900 text-base sm:text-lg">
            <span>Total Payable:</span>
            <span className="text-xl sm:text-2xl font-black text-[#0F3D2E]">
              {formatINR(cartTotals.totalPayable)}
            </span>
          </div>
        </div>

        <button
          onClick={() => setIsCheckoutOpen(true)}
          className="w-full flex items-center justify-center gap-2 bg-[#0F3D2E] hover:bg-[#14432A] text-white font-bold py-3.5 px-6 rounded-xl shadow-md transition-all hover:scale-101 text-sm"
        >
          <span>Proceed to Society Checkout</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <div className="flex items-center justify-center gap-1.5 text-[11px] text-stone-500">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
          <span>Demo checkout with simulated UPI & Cash on Pickup</span>
        </div>
      </div>
    </div>
  );
}

