'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { HeroBanner } from '@/components/home/HeroBanner';
import { CommunitySavingsCard } from '@/components/home/CommunitySavingsCard';
import { CategoryChips } from '@/components/home/CategoryChips';
import { ProductCard } from '@/components/deals/ProductCard';
import { HowItWorks } from '@/components/home/HowItWorks';
import { UpcomingDeliveries } from '@/components/home/UpcomingDeliveries';
import { AdminDashboard } from '@/components/admin/AdminDashboard';
import {
  TrendingDown,
  ShoppingBag,
  ArrowRight,
  Share2,
} from 'lucide-react';
import Link from 'next/link';

export function HomePageContent() {
  const {
    filteredProducts,
    products,
    currentSociety,
    searchQuery,
    selectedCategory,
    userRole,
  } = useApp();

  // If role is admin, show the prototype Admin view directly
  if (userRole === 'admin') {
    return <AdminDashboard />;
  }

  // Best savings products (e.g. products marked isBestSaving or sorted by savings %)
  const bestSavingProducts = [...products]
    .sort((a, b) => {
      const saveA = (a.referenceMRP - a.confirmedPrice) / a.referenceMRP;
      const saveB = (b.referenceMRP - b.confirmedPrice) / b.referenceMRP;
      return saveB - saveA;
    })
    .slice(0, 4);

  return (
    <div className="space-y-10">
      {/* 1. Hero Banner */}
      <HeroBanner />

      {/* 2. Community Savings Card with Illustrative Data */}
      <CommunitySavingsCard />

      {/* 3. Category Filter Chips */}
      <CategoryChips />

      {/* 4. Active Group-Buying Deals Section */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-pulse" />
              <h2 className="text-xl sm:text-2xl font-black text-stone-900 tracking-tight">
                Active Society Group Buys
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-stone-500 mt-0.5">
              Current open batches for {currentSociety.name} • Prices decrease as neighbors join
            </p>
          </div>

          <Link
            href="/deals"
            className="text-xs font-bold text-emerald-800 hover:text-emerald-950 flex items-center gap-1 self-start sm:self-auto"
          >
            <span>View All ({filteredProducts.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Empty state if search or filter yields nothing */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-3xl p-10 text-center border border-stone-200/90 shadow-2xs space-y-3">
            <div className="w-12 h-12 rounded-full bg-stone-100 text-stone-400 flex items-center justify-center mx-auto">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-stone-800">
              No matching products found
            </h3>
            <p className="text-xs text-stone-500 max-w-sm mx-auto">
              We couldn&apos;t find any group deals matching &quot;{searchQuery}&quot;. Try searching for &quot;rice&quot;, &quot;atta&quot;, &quot;oil&quot;, or browse all categories.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* 5. Best-Saving Products Showcase */}
      {selectedCategory === 'all' && !searchQuery && (
        <section className="bg-emerald-900/5 rounded-3xl p-6 sm:p-8 border border-emerald-900/10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-800">
                <TrendingDown className="w-4 h-4 text-emerald-700" />
                <span>Maximum Wholesale Discounts</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-stone-900 tracking-tight mt-1">
                Top Household Savings This Week
              </h2>
              <p className="text-xs text-stone-500">
                Bulk staples offering over 25% discount compared to local supermarket shelves
              </p>
            </div>
            <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-100/80 px-3 py-1 rounded-full self-start sm:self-auto">
              Mandi Direct Procured
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {bestSavingProducts.map((prod) => (
              <ProductCard key={`best_${prod.id}`} product={prod} />
            ))}
          </div>
        </section>
      )}

      {/* 6. Upcoming Group Orders & Delivery Windows */}
      <UpcomingDeliveries />

      {/* 7. How It Works Section */}
      <HowItWorks />

      {/* 8. WhatsApp Community Referral Card */}
      <div className="bg-[#FAF9F5] rounded-3xl p-6 sm:p-8 border border-stone-200/90 shadow-2xs flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-900 text-xs font-bold px-2.5 py-0.5 rounded-full">
            <Share2 className="w-3.5 h-3.5" />
            <span>Community Buying Multiplier</span>
          </div>
          <h3 className="text-lg sm:text-xl font-black text-stone-900">
            Invite Your Wing Neighbors in {currentSociety.name}
          </h3>
          <p className="text-xs text-stone-600 leading-relaxed">
            Wholesale quantity tiers activate when more flats buy together. Share your society&apos;s exclusive code <strong className="text-stone-900 font-mono">{currentSociety.inviteCode}</strong> on your tower WhatsApp group to push today&apos;s prices down further.
          </p>
        </div>

        <Link
          href="/society"
          className="shrink-0 bg-[#0F3D2E] hover:bg-[#14432A] text-white text-xs sm:text-sm font-bold py-3 px-6 rounded-xl shadow-xs transition-transform hover:scale-102 flex items-center gap-2"
        >
          <span>Open Society Referral Hub</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}

export default function HomePage() {
  return <HomePageContent />;
}
