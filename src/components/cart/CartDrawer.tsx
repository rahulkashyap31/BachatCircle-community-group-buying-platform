'use client';

import React from 'react';
import Image from 'next/image';
import { useApp } from '@/context/AppContext';
import { calculateTierPricing, formatINR } from '@/lib/pricing';
import {
  X,
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ShieldCheck,
  Building2,
  Truck,
  Sparkles,
} from 'lucide-react';

export function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
    cartTotals,
    deliveryMethod,
    setDeliveryMethod,
    setIsCheckoutOpen,
    currentSociety,
  } = useApp();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={() => setIsCartOpen(false)}
        className="absolute inset-0 bg-stone-950/60 backdrop-blur-xs transition-opacity duration-300"
      />

      {/* Drawer */}
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between">
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-stone-200 bg-[#FAF9F5] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-900 flex items-center justify-center font-bold">
                <ShoppingBag className="w-4 h-4 text-emerald-800" />
              </div>
              <div>
                <h2 className="text-base font-bold text-stone-900">
                  Society Batch Cart
                </h2>
                <p className="text-xs text-stone-500 font-medium">
                  {currentSociety.name} • {cartTotals.totalItemsCount} items
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsCartOpen(false)}
              className="w-8 h-8 rounded-full bg-stone-200/70 hover:bg-stone-300 text-stone-600 flex items-center justify-center transition-colors"
              aria-label="Close cart"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-stone-900">
                    Your Society Cart is Empty
                  </h3>
                  <p className="text-xs text-stone-500 mt-1 max-w-xs leading-relaxed">
                    Join ongoing community grocery batches with your neighbors in {currentSociety.name} to unlock wholesale discounts.
                  </p>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="bg-[#0F3D2E] text-white text-xs font-bold py-2.5 px-5 rounded-xl hover:bg-[#14432A] transition-colors shadow-xs"
                >
                  Browse Active Society Deals
                </button>
              </div>
            ) : (
              <>
                {/* Collective Savings callout banner */}
                <div className="bg-emerald-50 border border-emerald-200/90 rounded-2xl p-3.5 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 font-black">
                    <Sparkles className="w-5 h-5 text-emerald-100" />
                  </div>
                  <div className="text-xs flex-1">
                    <p className="font-bold text-emerald-950">
                      You are saving {formatINR(cartTotals.groupSavings)} on this batch!
                    </p>
                    <p className="text-emerald-800 text-[11px] mt-0.5">
                      Wholesale group buying saves {cartTotals.overallSavingsPercent}% vs standard retail MRP.
                    </p>
                  </div>
                </div>

                {/* Items list */}
                <div className="space-y-3">
                  {cart.map((item) => {
                    const pricing = calculateTierPricing(item.product);
                    const itemSubtotal = pricing.effectiveUnitPrice * item.quantity;
                    const itemMrpTotal = item.product.referenceMRP * item.quantity;
                    const itemSavings = itemMrpTotal - itemSubtotal;

                    return (
                      <div
                        key={item.product.id}
                        className="p-3.5 rounded-2xl border border-stone-200 bg-white shadow-2xs hover:border-stone-300 transition-colors space-y-3"
                      >
                        <div className="flex gap-3">
                          {/* Image thumbnail */}
                          <div className="relative w-16 h-16 rounded-xl bg-stone-100 overflow-hidden shrink-0 border border-stone-200">
                            <Image
                              src={item.product.imageUrl}
                              alt={item.product.name}
                              fill
                              className="object-cover"
                              unoptimized
                            />
                          </div>

                          {/* Info */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-1">
                              <div>
                                <span className="text-[10px] font-bold uppercase text-emerald-800 tracking-wider">
                                  {item.product.brand}
                                </span>
                                <h4 className="text-xs font-bold text-stone-900 leading-snug truncate">
                                  {item.product.name}
                                </h4>
                              </div>
                              <button
                                onClick={() => removeFromCart(item.product.id)}
                                className="text-stone-400 hover:text-rose-600 p-1 rounded-md transition-colors"
                                title="Remove item"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <p className="text-[11px] text-stone-500 mt-0.5">
                              {item.product.packSize}
                            </p>

                            <div className="flex items-baseline gap-2 mt-1">
                              <span className="text-sm font-black text-stone-900">
                                {formatINR(pricing.effectiveUnitPrice)}
                              </span>
                              <span className="text-xs text-stone-400 line-through">
                                MRP {formatINR(item.product.referenceMRP)}
                              </span>
                              <span className="text-[10px] font-semibold text-emerald-800 bg-emerald-50 px-1.5 py-0.2 rounded">
                                -{pricing.savingsPercentage}%
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Quantity Counter & Item Subtotal */}
                        <div className="pt-2 border-t border-stone-100 flex items-center justify-between">
                          <div className="flex items-center border border-stone-200 rounded-lg bg-stone-50 p-0.5">
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                              className="w-6 h-6 rounded flex items-center justify-center text-stone-700 hover:bg-white transition-colors"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-8 text-center text-xs font-bold text-stone-900">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                              className="w-6 h-6 rounded flex items-center justify-center text-stone-700 hover:bg-white transition-colors"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <div className="text-right">
                            <div className="text-xs font-black text-stone-900">
                              {formatINR(itemSubtotal)}
                            </div>
                            <div className="text-[10px] text-emerald-700 font-semibold">
                              Saved {formatINR(itemSavings)}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Delivery Preference Selector */}
                <div className="pt-3 border-t border-stone-200 space-y-2">
                  <label className="text-xs font-bold text-stone-900">
                    Delivery Preference in {currentSociety.name}
                  </label>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => setDeliveryMethod('society_hub')}
                      className={`p-2.5 rounded-xl border text-left flex flex-col justify-between transition-all ${
                        deliveryMethod === 'society_hub'
                          ? 'border-emerald-600 bg-emerald-50/70 font-semibold ring-1 ring-emerald-600'
                          : 'border-stone-200 bg-white hover:bg-stone-50'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 text-emerald-800 font-bold mb-1">
                        <Building2 className="w-3.5 h-3.5" />
                        <span>Society Hub</span>
                      </div>
                      <span className="text-[10px] text-stone-500">
                        Tower B Clubhouse / Gate 2
                      </span>
                      <span className="text-[11px] font-bold text-emerald-800 mt-1">
                        FREE Delivery
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setDeliveryMethod('doorstep')}
                      className={`p-2.5 rounded-xl border text-left flex flex-col justify-between transition-all ${
                        deliveryMethod === 'doorstep'
                          ? 'border-emerald-600 bg-emerald-50/70 font-semibold ring-1 ring-emerald-600'
                          : 'border-stone-200 bg-white hover:bg-stone-50'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 text-stone-800 font-bold mb-1">
                        <Truck className="w-3.5 h-3.5" />
                        <span>Flat Doorstep</span>
                      </div>
                      <span className="text-[10px] text-stone-500">
                        Direct to your tower & door
                      </span>
                      <span className="text-[11px] font-bold text-stone-800 mt-1">
                        +₹25 Flat Fee
                      </span>
                    </button>
                  </div>
                </div>

                {/* Reset / Clear cart */}
                <div className="pt-1 text-center">
                  <button
                    onClick={clearCart}
                    className="text-[11px] text-stone-400 hover:text-stone-700 underline"
                  >
                    Clear All Items
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Footer Order Summary & Checkout CTA */}
          {cart.length > 0 && (
            <div className="p-4 sm:p-5 border-t border-stone-200 bg-[#FAF9F5] space-y-3">
              {/* Calculations */}
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-stone-600">
                  <span>Retail Price MRP Total:</span>
                  <span className="line-through">{formatINR(cartTotals.mrpTotal)}</span>
                </div>
                <div className="flex justify-between font-medium text-emerald-800">
                  <span>Society Batch Savings:</span>
                  <span>- {formatINR(cartTotals.groupSavings)}</span>
                </div>
                <div className="flex justify-between text-stone-600">
                  <span>Delivery ({deliveryMethod === 'society_hub' ? 'Society Hub' : 'Doorstep'}):</span>
                  <span>
                    {cartTotals.deliveryFee === 0 ? (
                      <strong className="text-emerald-700">FREE</strong>
                    ) : (
                      formatINR(cartTotals.deliveryFee)
                    )}
                  </span>
                </div>
                <div className="pt-2 border-t border-stone-200 flex justify-between items-baseline font-bold text-stone-900 text-sm">
                  <span>Total Payable:</span>
                  <span className="text-lg font-black text-[#0F3D2E]">
                    {formatINR(cartTotals.totalPayable)}
                  </span>
                </div>
              </div>

              {/* Checkout CTA */}
              <button
                onClick={() => {
                  setIsCartOpen(false);
                  setIsCheckoutOpen(true);
                }}
                className="w-full flex items-center justify-center gap-2 bg-[#0F3D2E] hover:bg-[#14432A] text-white font-bold py-3 px-4 rounded-xl shadow-md transition-all hover:scale-101"
              >
                <span>Proceed to Society Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[10px] text-stone-500">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                <span>Simulated demo checkout • No payment credentials required</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

