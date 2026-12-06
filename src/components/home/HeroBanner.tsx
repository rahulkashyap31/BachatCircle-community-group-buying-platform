'use client';

import React from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { Sparkles, Users, ArrowRight, ShieldCheck, ShoppingBag } from 'lucide-react';

export function HeroBanner() {
  const { currentSociety } = useApp();

  return (
    <div className="relative overflow-hidden rounded-3xl bg-[#0F3D2E] text-white p-6 sm:p-10 shadow-lg border border-emerald-800/40">
      {/* Background ambient accents */}
      <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-emerald-700/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-60 h-60 rounded-full bg-amber-500/10 blur-2xl pointer-events-none" />

      <div className="relative z-10 max-w-2xl space-y-4">
        {/* Society status pill */}
        <div className="inline-flex items-center gap-2 bg-emerald-950/70 border border-emerald-700/60 rounded-full px-3.5 py-1 text-xs">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-emerald-200 font-semibold">
            {currentSociety.name} Community Hub
          </span>
          <span className="text-stone-400">•</span>
          <span className="text-amber-300 font-medium">
            {currentSociety.activeHouseholds} flats ordering
          </span>
        </div>

        {/* Tagline & Headline */}
        <div>
          <span className="text-amber-400 font-bold uppercase tracking-wider text-xs block mb-1">
            Buy Together. Save Together.
          </span>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white leading-tight">
            Consolidate Groceries with Neighbors. Unlock Wholesale Prices.
          </h1>
        </div>

        <p className="text-stone-300 text-xs sm:text-sm leading-relaxed max-w-xl">
          Why pay supermarket retail markups? Join residential society batches for premium staples — Basmati rice, chakki atta, cold-pressed oils, and detergents — sourced directly from mandi terminals and mill distributors.
        </p>

        {/* Action pills */}
        <div className="pt-2 flex flex-wrap items-center gap-3">
          <Link
            href="/deals"
            className="flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-stone-950 font-black text-xs sm:text-sm px-5 py-3 rounded-xl shadow-md transition-all hover:scale-102"
          >
            <span>Explore Active Group Deals</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            href="/society"
            className="flex items-center gap-2 bg-emerald-900/80 hover:bg-emerald-900 text-emerald-100 font-bold text-xs sm:text-sm px-4 py-3 rounded-xl border border-emerald-700/50 transition-colors"
          >
            <Users className="w-4 h-4 text-emerald-300" />
            <span>View Society Stats</span>
          </Link>
        </div>

        {/* Micro highlights */}
        <div className="pt-3 flex flex-wrap items-center gap-4 text-xs text-stone-300 border-t border-emerald-900/60">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>100% Genuine Brands</span>
          </div>
          <div className="flex items-center gap-1.5">
            <ShoppingBag className="w-4 h-4 text-emerald-400" />
            <span>Up to 32% Average Savings</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Zero Wastage Single-Drop Delivery</span>
          </div>
        </div>
      </div>
    </div>
  );
}

