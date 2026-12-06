'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { formatINR } from '@/lib/pricing';
import { SocietyOrder } from '@/types';
import {
  X,
  Building2,
  Truck,
  CheckCircle2,
  ShieldCheck,
  QrCode,
  Banknote,
  ArrowRight,
  Share2,
  Sparkles,
} from 'lucide-react';

export function CheckoutModal() {
  const {
    isCheckoutOpen,
    setIsCheckoutOpen,
    cartTotals,
    deliveryMethod,
    setDeliveryMethod,
    currentSociety,
    placeOrder,
  } = useApp();

  // Form fields
  const [tower, setTower] = useState('Tower B');
  const [flatNumber, setFlatNumber] = useState('Flat 402');
  const [residentName, setResidentName] = useState('Rahul Verma');
  const [phoneNumber, setPhoneNumber] = useState('9811122334');
  const [notes, setNotes] = useState('Leave with tower security if door locked');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'cod' | 'wallet'>('upi');

  // Form error state
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  // Placed order confirmation state
  const [confirmedOrder, setConfirmedOrder] = useState<SocietyOrder | null>(null);
  const [isCopied, setIsCopied] = useState(false);

  if (!isCheckoutOpen) return null;

  const validate = () => {
    const errs: { [key: string]: string } = {};
    if (!residentName.trim()) errs.residentName = 'Resident name is required';
    if (!flatNumber.trim()) errs.flatNumber = 'Flat number is required';
    if (!phoneNumber.trim()) {
      errs.phoneNumber = 'Phone number is required';
    } else if (!/^\d{10}$/.test(phoneNumber.replace(/\s+/g, ''))) {
      errs.phoneNumber = 'Please enter a valid 10-digit mobile number';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const newOrder = placeOrder(
      {
        tower,
        flatNumber,
        residentName,
        phoneNumber,
        notes,
      },
      deliveryMethod
    );

    setConfirmedOrder(newOrder);
  };

  const handleShareToNeighbors = () => {
    if (!confirmedOrder) return;
    const text = `Hey neighbors! Just placed a BachatCircle group order (${confirmedOrder.id}) for ${currentSociety.name}. Join the batch before Thursday to help unlock deeper wholesale discounts!`;
    navigator.clipboard?.writeText(text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2500);
  };

  const handleClose = () => {
    setConfirmedOrder(null);
    setIsCheckoutOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-stone-950/60 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-stone-200 overflow-hidden my-6 max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-stone-200 bg-[#FAF9F5] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-800 text-white flex items-center justify-center">
              <ShieldCheck className="w-4 h-4 text-emerald-300" />
            </div>
            <div>
              <h2 className="text-base font-bold text-stone-900">
                {confirmedOrder ? 'Order Confirmed!' : 'Society Batch Checkout'}
              </h2>
              <p className="text-xs text-stone-500 font-medium">
                {currentSociety.name} • {currentSociety.locality}
              </p>
            </div>
          </div>

          <button
            onClick={handleClose}
            className="w-8 h-8 rounded-full bg-stone-200/80 hover:bg-stone-300 text-stone-700 flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-4 sm:p-6 space-y-6 flex-1">
          {confirmedOrder ? (
            /* Order Confirmed Screen */
            <div className="text-center space-y-5 py-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center mx-auto shadow-inner animate-soft-pulse">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full">
                  Batch Order Placed
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-stone-900 mt-2">
                  Order ID: {confirmedOrder.id}
                </h3>
                <p className="text-xs sm:text-sm text-stone-500 mt-1 max-w-md mx-auto leading-relaxed">
                  Your order has been consolidated with {currentSociety.name}&apos;s weekly batch.
                  The supplier will dispatch all items together to optimize wholesale pricing.
                </p>
              </div>

              {/* Order summary card */}
              <div className="bg-[#FAF9F5] rounded-2xl border border-stone-200 p-4 text-left space-y-3 text-xs">
                <div className="flex items-center justify-between pb-3 border-b border-stone-200">
                  <div>
                    <p className="text-stone-500">Pickup / Delivery OTP</p>
                    <p className="text-lg font-black text-emerald-800 tracking-wider">
                      {confirmedOrder.pickupOtp}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-stone-500">Payable at Delivery</p>
                    <p className="text-lg font-black text-stone-900">
                      {formatINR(confirmedOrder.totalPayable)}
                    </p>
                  </div>
                </div>

                <div className="space-y-1 text-stone-600">
                  <div className="flex justify-between">
                    <span>Delivery Location:</span>
                    <strong className="text-stone-900">
                      {confirmedOrder.deliveryMethod === 'society_hub'
                        ? 'Tower B Clubhouse Hub (Free)'
                        : `${confirmedOrder.deliveryAddress.tower}, ${confirmedOrder.deliveryAddress.flatNumber}`}
                    </strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Resident:</span>
                    <strong className="text-stone-900">
                      {confirmedOrder.deliveryAddress.residentName} ({confirmedOrder.deliveryAddress.phoneNumber})
                    </strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Estimated Slot:</span>
                    <strong className="text-stone-900">
                      {confirmedOrder.estimatedDeliveryTime}
                    </strong>
                  </div>
                  <div className="flex justify-between text-emerald-800 font-bold">
                    <span>Total Society Savings:</span>
                    <span>{formatINR(confirmedOrder.groupSavings)}</span>
                  </div>
                </div>
              </div>

              {/* WhatsApp Share Card */}
              <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-2xl text-left space-y-2.5">
                <div className="flex items-center gap-2 font-bold text-xs text-emerald-950">
                  <Sparkles className="w-4 h-4 text-emerald-700" />
                  <span>Invite Neighbors to Unlock Deeper Tiers!</span>
                </div>
                <p className="text-[11px] text-emerald-800 leading-relaxed">
                  If 12 more neighbors in {currentSociety.name} join this batch before Thursday, the rice and dal prices drop by an additional ₹35/pack for everyone!
                </p>
                <button
                  onClick={handleShareToNeighbors}
                  className="w-full flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs py-2.5 px-4 rounded-xl transition-colors shadow-2xs"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>
                    {isCopied ? 'Link Copied to Clipboard!' : 'Share Batch Link on Society WhatsApp'}
                  </span>
                </button>
              </div>

              {/* Action buttons */}
              <div className="flex flex-col sm:flex-row gap-2 pt-2">
                <Link
                  href="/orders"
                  onClick={handleClose}
                  className="flex-1 py-3 px-4 rounded-xl bg-[#0F3D2E] text-white font-bold text-xs text-center hover:bg-[#14432A] transition-colors"
                >
                  View Order Status in My Orders
                </Link>
                <button
                  onClick={handleClose}
                  className="py-3 px-4 rounded-xl border border-stone-300 bg-white text-stone-700 font-semibold text-xs hover:bg-stone-50 transition-colors"
                >
                  Back to Deals Catalog
                </button>
              </div>
            </div>
          ) : (
            /* Checkout Form Screen */
            <form onSubmit={handleSubmitOrder} className="space-y-5">
              {/* Delivery method preference */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-stone-900 block">
                  1. Delivery Option
                </label>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div
                    onClick={() => setDeliveryMethod('society_hub')}
                    className={`p-3 rounded-xl border cursor-pointer transition-all ${
                      deliveryMethod === 'society_hub'
                        ? 'border-emerald-600 bg-emerald-50/80 ring-1 ring-emerald-600 font-semibold'
                        : 'border-stone-200 bg-white hover:bg-stone-50'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 text-emerald-800 font-bold">
                      <Building2 className="w-4 h-4" />
                      <span>Society Hub</span>
                    </div>
                    <p className="text-[11px] text-stone-500 mt-1">
                      Tower B Clubhouse / Gate 2 Hub
                    </p>
                    <p className="text-[11px] font-bold text-emerald-800 mt-1">
                      FREE Collection
                    </p>
                  </div>

                  <div
                    onClick={() => setDeliveryMethod('doorstep')}
                    className={`p-3 rounded-xl border cursor-pointer transition-all ${
                      deliveryMethod === 'doorstep'
                        ? 'border-emerald-600 bg-emerald-50/80 ring-1 ring-emerald-600 font-semibold'
                        : 'border-stone-200 bg-white hover:bg-stone-50'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 text-stone-900 font-bold">
                      <Truck className="w-4 h-4" />
                      <span>Flat Doorstep</span>
                    </div>
                    <p className="text-[11px] text-stone-500 mt-1">
                      Delivery straight to your flat
                    </p>
                    <p className="text-[11px] font-bold text-stone-800 mt-1">
                      +₹25 Nominal Fee
                    </p>
                  </div>
                </div>
              </div>

              {/* Resident Address & Contact */}
              <div className="space-y-3">
                <label className="text-xs font-bold text-stone-900 block">
                  2. Resident & Flat Details
                </label>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] font-medium text-stone-600 block mb-1">
                      Tower / Wing
                    </label>
                    <select
                      value={tower}
                      onChange={(e) => setTower(e.target.value)}
                      className="w-full text-xs p-2.5 rounded-xl border border-stone-300 bg-white text-stone-800 focus:outline-none focus:ring-2 focus:ring-emerald-700/30"
                    >
                      <option value="Tower A">Tower A (Maple)</option>
                      <option value="Tower B">Tower B (Oak)</option>
                      <option value="Tower C">Tower C (Pine)</option>
                      <option value="Tower D">Tower D (Cedar)</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[11px] font-medium text-stone-600 block mb-1">
                      Flat / Apartment Number
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Flat 402"
                      value={flatNumber}
                      onChange={(e) => setFlatNumber(e.target.value)}
                      className={`w-full text-xs p-2.5 rounded-xl border bg-white text-stone-800 focus:outline-none focus:ring-2 ${
                        errors.flatNumber
                          ? 'border-rose-400 focus:ring-rose-300'
                          : 'border-stone-300 focus:ring-emerald-700/30'
                      }`}
                    />
                    {errors.flatNumber && (
                      <p className="text-[10px] text-rose-600 mt-0.5">{errors.flatNumber}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] font-medium text-stone-600 block mb-1">
                      Resident Full Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Rahul Verma"
                      value={residentName}
                      onChange={(e) => setResidentName(e.target.value)}
                      className={`w-full text-xs p-2.5 rounded-xl border bg-white text-stone-800 focus:outline-none focus:ring-2 ${
                        errors.residentName
                          ? 'border-rose-400 focus:ring-rose-300'
                          : 'border-stone-300 focus:ring-emerald-700/30'
                      }`}
                    />
                    {errors.residentName && (
                      <p className="text-[10px] text-rose-600 mt-0.5">{errors.residentName}</p>
                    )}
                  </div>

                  <div>
                    <label className="text-[11px] font-medium text-stone-600 block mb-1">
                      Mobile Number (10 digits)
                    </label>
                    <input
                      type="tel"
                      placeholder="e.g. 9811122334"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      className={`w-full text-xs p-2.5 rounded-xl border bg-white text-stone-800 focus:outline-none focus:ring-2 ${
                        errors.phoneNumber
                          ? 'border-rose-400 focus:ring-rose-300'
                          : 'border-stone-300 focus:ring-emerald-700/30'
                      }`}
                    />
                    {errors.phoneNumber && (
                      <p className="text-[10px] text-rose-600 mt-0.5">{errors.phoneNumber}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-medium text-stone-600 block mb-1">
                    Special Guard / Society Instructions (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Leave with Tower B security if not home"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-xl border border-stone-300 bg-white text-stone-800 focus:outline-none focus:ring-2 focus:ring-emerald-700/30"
                  />
                </div>
              </div>

              {/* Payment Mode Selection (Simulated) */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-stone-900 block">
                  3. Payment Method (Simulated Prototype)
                </label>
                <div className="space-y-2 text-xs">
                  <label
                    className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                      paymentMethod === 'upi'
                        ? 'border-emerald-600 bg-emerald-50/70 font-semibold'
                        : 'border-stone-200 bg-white hover:bg-stone-50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'upi'}
                      onChange={() => setPaymentMethod('upi')}
                      className="text-emerald-700 focus:ring-emerald-600"
                    />
                    <QrCode className="w-4 h-4 text-emerald-800" />
                    <div className="flex-1">
                      <span className="font-bold text-stone-900">Simulated UPI / QR Code</span>
                      <p className="text-[10px] text-stone-500 font-normal">
                        Google Pay, PhonePe, Paytm, BHIM (Demo authorization)
                      </p>
                    </div>
                  </label>

                  <label
                    className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                      paymentMethod === 'cod'
                        ? 'border-emerald-600 bg-emerald-50/70 font-semibold'
                        : 'border-stone-200 bg-white hover:bg-stone-50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'cod'}
                      onChange={() => setPaymentMethod('cod')}
                      className="text-emerald-700 focus:ring-emerald-600"
                    />
                    <Banknote className="w-4 h-4 text-emerald-800" />
                    <div className="flex-1">
                      <span className="font-bold text-stone-900">
                        Pay on Pickup to Society Hub Coordinator
                      </span>
                      <p className="text-[10px] text-stone-500 font-normal">
                        Pay cash or scan QR when collecting from Clubhouse
                      </p>
                    </div>
                  </label>
                </div>
              </div>

              {/* Summary table */}
              <div className="bg-[#FAF9F5] p-4 rounded-2xl border border-stone-200/90 text-xs space-y-2">
                <div className="flex justify-between text-stone-600">
                  <span>Batch Subtotal ({cartTotals.totalItemsCount} items):</span>
                  <span className="font-semibold text-stone-900">{formatINR(cartTotals.subtotal)}</span>
                </div>
                <div className="flex justify-between font-bold text-emerald-800">
                  <span>Estimated Total Community Savings:</span>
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
                <div className="pt-2 border-t border-stone-200 flex justify-between items-baseline font-black text-stone-900 text-sm">
                  <span>Final Payable Amount:</span>
                  <span className="text-lg font-black text-[#0F3D2E]">
                    {formatINR(cartTotals.totalPayable)}
                  </span>
                </div>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-[#0F3D2E] hover:bg-[#14432A] text-white font-bold py-3.5 px-6 rounded-xl shadow-md transition-all hover:scale-101 text-sm"
              >
                <span>Confirm & Place Group Batch Order</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

