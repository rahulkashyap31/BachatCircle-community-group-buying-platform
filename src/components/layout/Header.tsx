'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import {
  ShoppingBag,
  Search,
  MapPin,
  ChevronDown,
  Shield,
} from 'lucide-react';

export function Header() {
  const pathname = usePathname();
  const {
    currentSociety,
    allSocieties,
    setCurrentSociety,
    searchQuery,
    setSearchQuery,
    cart,
    setIsCartOpen,
    addToast,
  } = useApp();

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Dynamic greeting handled in useEffect for SSR/prerender safety
  const [greeting, setGreeting] = useState('Good morning');

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good morning');
    else if (hour < 17) setGreeting('Good afternoon');
    else setGreeting('Good evening');
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F5]/95 backdrop-blur-md border-b border-stone-200/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-3 h-16 sm:h-20">
          {/* Logo & Tagline */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-[#0F3D2E] text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              {/* Circular Community Shopping Basket Icon */}
              <div className="relative">
                <ShoppingBag className="w-5 h-5 text-emerald-300" />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-amber-400 rounded-full border-2 border-[#0F3D2E]" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F3D2E]">
                  Bachat<span className="text-emerald-700">Circle</span>
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider bg-emerald-100 text-emerald-900 px-1.5 py-0.5 rounded-sm">
                  India
                </span>
              </div>
              <p className="text-[11px] text-stone-500 font-medium tracking-tight -mt-0.5 hidden sm:block">
                Buy together. Save together.
              </p>
            </div>
          </Link>

          {/* Society Selector Chip */}
          <div className="relative hidden md:flex items-center">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-stone-200/90 shadow-2xs hover:border-emerald-600 transition-colors">
              <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-800 flex items-center justify-center">
                <MapPin className="w-4 h-4 text-emerald-700" />
              </div>
              <div className="text-left text-xs">
                <div className="flex items-center gap-1 text-[10px] text-stone-500 font-medium">
                  <span>{greeting}</span>
                  <span>•</span>
                  <span className="text-emerald-700 font-semibold">{currentSociety.activeHouseholds} neighbors active</span>
                </div>
                <div className="font-semibold text-stone-900 flex items-center gap-1">
                  <span>{currentSociety.name}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-stone-400" />
                </div>
              </div>
              <select
                aria-label="Select residential society"
                value={currentSociety.id}
                onChange={(e) => {
                  const s = allSocieties.find((soc) => soc.id === e.target.value);
                  if (s) {
                    setCurrentSociety(s);
                    addToast('info', 'Society Selected', `Showing live group orders for ${s.name}`);
                  }
                }}
                className="absolute inset-0 opacity-0 cursor-pointer w-full"
              >
                {allSocieties.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} - {s.locality}, {s.city}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Search bar on desktop */}
          <div className="flex-1 max-w-md hidden lg:block mx-4">
            <div className="relative">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search basmati rice, atta, oil, detergent..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-white border border-stone-200 rounded-full text-sm text-stone-800 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-emerald-700/30 focus:border-emerald-700 transition-all shadow-2xs"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-stone-400 hover:text-stone-600 bg-stone-100 px-1.5 py-0.5 rounded"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Desktop Navigation links */}
            <nav className="hidden md:flex items-center gap-1 text-sm font-medium text-stone-700 mr-2">
              <Link
                href="/deals"
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  pathname === '/deals'
                    ? 'text-emerald-800 bg-emerald-50 font-semibold'
                    : 'hover:text-emerald-800 hover:bg-stone-100/70'
                }`}
              >
                Deals
              </Link>
              <Link
                href="/society"
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  pathname === '/society'
                    ? 'text-emerald-800 bg-emerald-50 font-semibold'
                    : 'hover:text-emerald-800 hover:bg-stone-100/70'
                }`}
              >
                My Society
              </Link>
              <Link
                href="/orders"
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  pathname === '/orders'
                    ? 'text-emerald-800 bg-emerald-50 font-semibold'
                    : 'hover:text-emerald-800 hover:bg-stone-100/70'
                }`}
              >
                Orders
              </Link>
              <Link
                href="/admin"
                className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1 ${
                  pathname === '/admin'
                    ? 'text-amber-800 bg-amber-50 font-semibold'
                    : 'hover:text-amber-800 hover:bg-stone-100/70'
                }`}
              >
                <Shield className="w-3.5 h-3.5" />
                Admin
              </Link>
            </nav>

            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-2 bg-[#0F3D2E] hover:bg-[#14432A] text-white px-3.5 sm:px-4 py-2 rounded-xl font-medium shadow-sm transition-all hover:scale-102"
              aria-label="Open Shopping Cart"
            >
              <div className="relative">
                <ShoppingBag className="w-4 h-4 text-emerald-300" />
                {totalCartCount > 0 && (
                  <span className="absolute -top-2.5 -right-2.5 bg-amber-400 text-stone-950 text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#0F3D2E] shadow-sm animate-soft-pulse">
                    {totalCartCount}
                  </span>
                )}
              </div>
              <span className="text-xs sm:text-sm font-semibold hidden sm:inline">
                Cart
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Search & Society Bar */}
        <div className="pb-3 lg:hidden flex flex-col gap-2">
          {/* Mobile Society badge */}
          <div className="flex items-center justify-between text-xs px-1">
            <div className="flex items-center gap-1.5 text-stone-600 font-medium">
              <MapPin className="w-3.5 h-3.5 text-emerald-700" />
              <span className="font-semibold text-stone-900">{currentSociety.name}</span>
              <span className="text-[11px] text-stone-400">({currentSociety.locality})</span>
            </div>
            <div className="text-[11px] text-emerald-800 bg-emerald-50 border border-emerald-200/60 font-semibold px-2 py-0.5 rounded-full">
              {currentSociety.activeHouseholds} neighbors buying
            </div>
          </div>

          {/* Mobile Search input */}
          <div className="relative">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search rice, atta, oil, dal, detergent..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white border border-stone-200 rounded-xl text-sm text-stone-800 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-emerald-700/30 shadow-2xs"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-stone-400 hover:text-stone-600 bg-stone-100 px-1.5 py-0.5 rounded"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

