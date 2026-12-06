'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { formatINR } from '@/lib/pricing';
import { UPCOMING_BUYING_WINDOWS } from '@/lib/mockData';
import {
  Building2,
  Share2,
  Check,
  Sparkles,
  Phone,
  MapPin,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';
import Link from 'next/link';

export function SocietyHub() {
  const { currentSociety, products, addToast } = useApp();
  const [copied, setCopied] = useState(false);

  const handleCopyInvite = () => {
    navigator.clipboard?.writeText(
      `Join BachatCircle in ${currentSociety.name}! Use invite code ${currentSociety.inviteCode} to pool grocery orders and unlock up to 35% wholesale discounts: https://bachatcircle.in/join?code=${currentSociety.inviteCode}`
    );
    setCopied(true);
    addToast('success', 'Invite Code Copied!', 'Share on your Tower WhatsApp group to invite neighbors.');
    setTimeout(() => setCopied(false), 2500);
  };

  const activeProducts = products.filter((p) => p.inStock);

  return (
    <div className="space-y-8">
      {/* Society Hero Banner */}
      <div className="bg-[#0F3D2E] text-white rounded-3xl p-6 sm:p-10 relative overflow-hidden shadow-lg border border-emerald-800/40">
        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 bg-emerald-950/70 border border-emerald-700/60 rounded-full px-3.5 py-1 text-xs">
            <Building2 className="w-3.5 h-3.5 text-emerald-300" />
            <span className="text-emerald-200 font-semibold">
              Verified Society Chapter
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
            {currentSociety.name}
          </h1>

          <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
            {currentSociety.locality}, {currentSociety.city} • Resident Community Group Buying Portal
          </p>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-3">
            <div className="bg-white/10 backdrop-blur-xs p-3.5 rounded-2xl border border-white/10">
              <p className="text-[10px] uppercase font-bold text-emerald-300">
                Active Households
              </p>
              <p className="text-xl sm:text-2xl font-black text-white mt-0.5">
                {currentSociety.activeHouseholds} <span className="text-xs font-normal text-stone-300">/ {currentSociety.totalFlats}</span>
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-xs p-3.5 rounded-2xl border border-white/10">
              <p className="text-[10px] uppercase font-bold text-amber-300">
                Collective Savings
              </p>
              <p className="text-xl sm:text-2xl font-black text-white mt-0.5">
                {formatINR(currentSociety.cumulativeSavings)}
              </p>
            </div>

            <div className="col-span-2 sm:col-span-1 bg-white/10 backdrop-blur-xs p-3.5 rounded-2xl border border-white/10">
              <p className="text-[10px] uppercase font-bold text-emerald-300">
                Next Drop Date
              </p>
              <p className="text-sm font-bold text-white mt-1">
                {currentSociety.nextDeliverySlot}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Invite Code & WhatsApp Share Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-7 border border-stone-200/90 shadow-2xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-xl bg-amber-50 text-amber-800">
                <Sparkles className="w-4 h-4 text-amber-600" />
              </span>
              <h3 className="text-base font-bold text-stone-900">
                Invite Flat Neighbors & Unlock Next Tier
              </h3>
            </div>
            <p className="text-xs text-stone-500 mt-1 max-w-xl leading-relaxed">
              Every neighbor who joins your society order increases the batch quantity and unlocks lower wholesale pricing for everybody.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="bg-stone-50 border border-stone-200 px-4 py-2.5 rounded-xl font-mono text-sm font-black text-stone-800">
              {currentSociety.inviteCode}
            </div>
            <button
              onClick={handleCopyInvite}
              className="flex items-center gap-1.5 bg-[#0F3D2E] hover:bg-[#14432A] text-white text-xs font-bold py-2.5 px-4 rounded-xl shadow-xs transition-all hover:scale-102"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-300" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Share on WhatsApp</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Society Coordinator & Hub details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Volunteer Coordinator */}
        <div className="bg-[#FAF9F5] p-5 sm:p-6 rounded-3xl border border-stone-200/90 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#0F3D2E] text-white flex items-center justify-center font-bold text-base shadow-xs">
              RK
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100/70 px-2 py-0.5 rounded-sm">
                Resident Volunteer Lead
              </span>
              <h4 className="text-base font-bold text-stone-900 mt-0.5">
                {currentSociety.coordinatorName}
              </h4>
              <p className="text-xs text-stone-500 font-medium">
                {currentSociety.coordinatorFlat} • Resident Coordinator
              </p>
            </div>
          </div>

          <p className="text-xs text-stone-600 leading-relaxed pt-1">
            Rajesh coordinates single-truck drop receiving, oversees clubhouse sorting, and helps residents verify bulk orders upon delivery.
          </p>

          <div className="pt-2 flex items-center gap-2 text-xs text-stone-700">
            <Phone className="w-3.5 h-3.5 text-emerald-700" />
            <span className="font-semibold">{currentSociety.coordinatorContact}</span>
          </div>
        </div>

        {/* Collection Hub */}
        <div className="bg-[#FAF9F5] p-5 sm:p-6 rounded-3xl border border-stone-200/90 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-500 text-stone-950 flex items-center justify-center font-bold text-base shadow-xs">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-900 bg-amber-100 px-2 py-0.5 rounded-sm">
                Single-Drop Facility
              </span>
              <h4 className="text-base font-bold text-stone-900 mt-0.5">
                Society Collection Hub
              </h4>
              <p className="text-xs text-stone-500 font-medium">
                {currentSociety.hubLocation}
              </p>
            </div>
          </div>

          <p className="text-xs text-stone-600 leading-relaxed pt-1">
            Consolidated deliveries arrive Thursdays and Saturdays. Show your 4-digit pickup OTP at the parcel counter or select doorstep delivery at checkout.
          </p>

          <div className="pt-2 flex items-center gap-2 text-xs text-emerald-800 font-semibold">
            <ShieldCheck className="w-4 h-4 text-emerald-700" />
            <span>Zero Plastic Outer Packaging • Eco-friendly collective distribution</span>
          </div>
        </div>
      </div>

      {/* Active Group Campaigns in Society */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-stone-900 tracking-tight">
              Active Campaigns in {currentSociety.name}
            </h3>
            <p className="text-xs text-stone-500">
              Orders currently aggregating with distributor deadlines
            </p>
          </div>
          <Link
            href="/deals"
            className="text-xs font-bold text-emerald-800 hover:text-emerald-950 flex items-center gap-1"
          >
            <span>View All Deals</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {activeProducts.slice(0, 3).map((prod) => (
            <div
              key={prod.id}
              className="bg-white p-4 rounded-2xl border border-stone-200/90 shadow-2xs space-y-3"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-emerald-800">{prod.brand}</span>
                <span className="text-stone-500 font-medium">{prod.totalBuyers} buyers</span>
              </div>
              <h4 className="text-sm font-bold text-stone-900 line-clamp-1">
                {prod.name}
              </h4>
              <div className="flex justify-between items-baseline text-xs">
                <span className="text-base font-black text-[#0F3D2E]">
                  {formatINR(prod.confirmedPrice)}
                </span>
                <span className="text-stone-400 line-through">
                  MRP {formatINR(prod.referenceMRP)}
                </span>
              </div>
              <div className="w-full bg-stone-100 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-emerald-600 h-full rounded-full"
                  style={{ width: `${Math.min(100, (prod.currentUnits / prod.targetUnits) * 100)}%` }}
                />
              </div>
              <div className="flex justify-between text-[10px] text-stone-500">
                <span>{prod.currentUnits} units ordered</span>
                <span className="text-amber-800 font-medium">Goal: {prod.targetUnits}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Buying Schedule Table */}
      <div className="bg-white rounded-3xl p-6 sm:p-7 border border-stone-200/90 shadow-2xs space-y-4">
        <div>
          <h3 className="text-base font-bold text-stone-900">
            Society Consolidated Delivery Windows
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">
            Bulk orders are coordinated on fixed calendar windows to minimize delivery overhead
          </p>
        </div>

        <div className="divide-y divide-stone-100">
          {UPCOMING_BUYING_WINDOWS.map((win) => (
            <div
              key={win.id}
              className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
            >
              <div className="space-y-0.5">
                <p className="font-bold text-stone-900 text-sm">{win.title}</p>
                <p className="text-stone-500">
                  {win.day} • {win.time} • {win.location}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-rose-700 font-semibold bg-rose-50 border border-rose-200 px-2.5 py-1 rounded-full text-[11px]">
                  {win.cutoff}
                </span>
                <span className="font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full text-[11px]">
                  {win.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

