'use client';

import React from 'react';
import Link from 'next/link';
import { ShoppingBag, ShieldCheck, Truck, Users, HeartHandshake, PhoneCall } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export function Footer() {
  const { currentSociety } = useApp();

  return (
    <footer className="bg-stone-900 text-stone-300 pt-12 pb-24 md:pb-12 border-t border-stone-800 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Value props grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pb-10 border-b border-stone-800 text-sm">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-950/80 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-800/40">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <p className="font-semibold text-white">Community Power</p>
              <p className="text-xs text-stone-400 mt-1 leading-relaxed">
                Neighbors aggregate demand to unlock wholesale quantity tiers.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-950/80 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-800/40">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="font-semibold text-white">Direct Mandi & Mills</p>
              <p className="text-xs text-stone-400 mt-1 leading-relaxed">
                No retail middlemen or high distributor markups. 100% genuine brands.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-950/80 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-800/40">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <p className="font-semibold text-white">Zero Waste Delivery</p>
              <p className="text-xs text-stone-400 mt-1 leading-relaxed">
                One consolidated delivery truck to your society hub every Thursday & Saturday.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-950/80 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-800/40">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <div>
              <p className="font-semibold text-white">Society Volunteer Hub</p>
              <p className="text-xs text-stone-400 mt-1 leading-relaxed">
                Managed locally with resident coordinators in {currentSociety.name}.
              </p>
            </div>
          </div>
        </div>

        {/* Middle row */}
        <div className="py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-xl bg-emerald-800 text-white flex items-center justify-center">
                <ShoppingBag className="w-4 h-4 text-emerald-300" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                Bachat<span className="text-emerald-400">Circle</span>
              </span>
            </div>
            <p className="text-sm text-stone-400 max-w-md leading-relaxed">
              BachatCircle is India&apos;s community group-buying platform for residential societies.
              We help flat owners and tenants save money by bundling essential staples directly
              from verified wholesalers and manufacturers.
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs text-emerald-400 bg-emerald-950/50 border border-emerald-800/40 p-2.5 rounded-xl max-w-md">
              <PhoneCall className="w-4 h-4 shrink-0 text-emerald-400" />
              <span>
                Society Resident Coordinator: {currentSociety.coordinatorName} ({currentSociety.coordinatorFlat})
              </span>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Explore
            </h4>
            <ul className="space-y-2 text-sm text-stone-400">
              <li>
                <Link href="/" className="hover:text-emerald-400 transition-colors">
                  Home Catalog
                </Link>
              </li>
              <li>
                <Link href="/deals" className="hover:text-emerald-400 transition-colors">
                  Active Group Deals
                </Link>
              </li>
              <li>
                <Link href="/society" className="hover:text-emerald-400 transition-colors">
                  My Society Hub
                </Link>
              </li>
              <li>
                <Link href="/orders" className="hover:text-emerald-400 transition-colors">
                  Order Status & Tracking
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-amber-400 transition-colors">
                  Society Admin Dashboard
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Community Hub
            </h4>
            <div className="space-y-3 text-sm text-stone-400">
              <p className="text-xs">
                Active in {currentSociety.name}, {currentSociety.locality}, {currentSociety.city}.
              </p>
              <div className="bg-stone-800/80 p-3 rounded-xl border border-stone-700">
                <p className="text-xs font-semibold text-white">Society Invite Code</p>
                <div className="flex items-center justify-between mt-1 text-emerald-300 font-mono text-xs font-bold">
                  <span>{currentSociety.inviteCode}</span>
                  <span className="text-[10px] bg-emerald-900/60 px-1.5 py-0.5 rounded text-emerald-300">
                    Active
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Prototype Disclaimer */}
        <div className="pt-6 border-t border-stone-800 text-center text-xs text-stone-400 leading-relaxed space-y-2">
          <p className="max-w-2xl mx-auto">
            <strong className="text-stone-300">MVP Prototype Notice:</strong> BachatCircle is an illustrative demonstration of residential community group-buying mechanics in India. All product names, pricing tiers, member counts, and collective savings figures are simulated sample data.
          </p>
          <p className="text-stone-400 text-[11px]">
            &copy; 2026 BachatCircle Technologies Pvt. Ltd. • &quot;Buy together. Save together.&quot;
          </p>
        </div>
      </div>
    </footer>
  );
}

