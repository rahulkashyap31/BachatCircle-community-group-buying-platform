'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { OrderCard } from '@/components/orders/OrderCard';
import { Package, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function OrdersPage() {
  const { orders, currentSociety } = useApp();
  const [filterTab, setFilterTab] = useState<'all' | 'active' | 'completed'>('all');

  const filteredOrders = orders.filter((o) => {
    if (filterTab === 'active') {
      return o.status !== 'delivered';
    }
    if (filterTab === 'completed') {
      return o.status === 'delivered';
    }
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-stone-200">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-emerald-100 text-emerald-900">
              <Package className="w-4 h-4 text-emerald-800" />
            </span>
            <h1 className="text-xl sm:text-2xl font-black text-stone-900 tracking-tight">
              My Society Orders
            </h1>
          </div>
          <p className="text-xs text-stone-500 mt-1">
            Track batch status, pickup OTPs, and delivery slots in {currentSociety.name}
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-1 bg-stone-100 p-1 rounded-xl self-start sm:self-auto text-xs">
          <button
            onClick={() => setFilterTab('all')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
              filterTab === 'all'
                ? 'bg-white text-stone-900 shadow-2xs'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            All Orders ({orders.length})
          </button>
          <button
            onClick={() => setFilterTab('active')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
              filterTab === 'active'
                ? 'bg-white text-emerald-800 shadow-2xs font-bold'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            Active Group Buys ({orders.filter((o) => o.status !== 'delivered').length})
          </button>
          <button
            onClick={() => setFilterTab('completed')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
              filterTab === 'completed'
                ? 'bg-white text-stone-900 shadow-2xs'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            Past Delivered
          </button>
        </div>
      </div>

      {/* Orders List */}
      {filteredOrders.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-stone-200 shadow-2xs space-y-4">
          <div className="w-14 h-14 rounded-full bg-stone-100 text-stone-400 flex items-center justify-center mx-auto">
            <Package className="w-7 h-7" />
          </div>
          <h3 className="text-base font-bold text-stone-800">
            No orders found in this category
          </h3>
          <p className="text-xs text-stone-500 max-w-sm mx-auto">
            Browse our catalog to join ongoing residential group grocery orders.
          </p>
          <Link
            href="/deals"
            className="inline-flex items-center gap-2 bg-[#0F3D2E] text-white text-xs font-bold py-2.5 px-5 rounded-xl hover:bg-[#14432A] transition-colors"
          >
            <span>Explore Active Deals</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="space-y-5">
          {filteredOrders.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      )}
    </div>
  );
}

