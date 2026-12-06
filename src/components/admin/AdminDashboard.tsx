'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { formatINR } from '@/lib/pricing';
import { Product, OrderStatus } from '@/types';
import {
  ShieldAlert,
  TrendingUp,
  Plus,
  X,
} from 'lucide-react';

export function AdminDashboard() {
  const {
    products,
    orders,
    currentSociety,
    addNewProduct,
    updateProductTiers,
    updateOrderStatus,
    setUserRole,
    addToast,
  } = useApp();

  const [isNewCampaignOpen, setIsNewCampaignOpen] = useState(false);

  // New Campaign Form State
  const [newProductName, setNewProductName] = useState('');
  const [newBrand, setNewBrand] = useState('');
  const [newCategory, setNewCategory] = useState<Product['category']>('dals-pulses');
  const [newPackSize, setNewPackSize] = useState('');
  const [newMrp, setNewMrp] = useState(250);
  const [newTier1Units, setNewTier1Units] = useState(20);
  const [newTier1Price, setNewTier1Price] = useState(210);
  const [newTier2Units, setNewTier2Units] = useState(50);
  const [newTier2Price, setNewTier2Price] = useState(185);
  const [newTier3Units, setNewTier3Units] = useState(100);
  const [newTier3Price, setNewTier3Price] = useState(165);
  const [newWholesaler, setNewWholesaler] = useState('Delhi Grain & FMCG Mandi Consortium');

  // Compute Admin KPIs
  const totalGMV = orders.reduce((sum, o) => sum + o.totalPayable, 0) + 482500;
  const totalSavingsGenerated = orders.reduce((sum, o) => sum + o.groupSavings, 0) + 148200;
  const totalOrdersCount = orders.length + 382;

  const handleCreateCampaign = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProductName || !newBrand || !newPackSize) {
      addToast('error', 'Missing Fields', 'Please complete all campaign fields.');
      return;
    }

    const newProd: Product = {
      id: `prod_custom_${Date.now()}`,
      name: newProductName,
      brand: newBrand,
      category: newCategory,
      packSize: newPackSize,
      description: `Direct wholesale society batch for ${newProductName}. Sourced from authorized distribution terminals.`,
      imageUrl: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80',
      referenceMRP: Number(newMrp),
      confirmedPrice: Number(newTier1Price),
      currentUnits: 0,
      targetUnits: Number(newTier3Units),
      totalBuyers: 0,
      tiers: [
        { tierNumber: 1, minUnits: Number(newTier1Units), unitPrice: Number(newTier1Price), label: 'Club Tier' },
        { tierNumber: 2, minUnits: Number(newTier2Units), unitPrice: Number(newTier2Price), label: 'Wholesale Tier' },
        { tierNumber: 3, minUnits: Number(newTier3Units), unitPrice: Number(newTier3Price), label: 'Mega Mandi Tier' },
      ],
      endsAt: new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString(),
      estimatedDelivery: 'Thursday, 11:00 AM',
      deliveryDate: 'Thursday, Oct 24',
      collectionPoint: 'Tower B Clubhouse Hub',
      isFeatured: false,
      isBestSaving: true,
      inStock: true,
      tags: ['New Society Campaign', 'Wholesale Direct'],
      wholesalerPartner: newWholesaler,
    };

    addNewProduct(newProd);
    setIsNewCampaignOpen(false);
    // Reset
    setNewProductName('');
    setNewBrand('');
    setNewPackSize('');
  };

  return (
    <div className="space-y-8">
      {/* Prototype Notice Banner */}
      <div className="bg-amber-500/10 border border-amber-500/30 rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-2xl bg-amber-500 text-stone-950 flex items-center justify-center shrink-0 font-bold">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-stone-900">
                Society Lead & Wholesaler Admin Console
              </h2>
              <span className="text-[10px] font-bold bg-amber-200 text-amber-900 px-2 py-0.5 rounded-full uppercase">
                Prototype View
              </span>
            </div>
            <p className="text-xs text-stone-600 mt-1 leading-relaxed">
              This dashboard demonstrates how society coordinators and platform distributors manage bulk demand consolidation, quantity-tier unlocks, and supplier purchase orders.
            </p>
          </div>
        </div>

        <button
          onClick={() => {
            setUserRole('customer');
            addToast('info', 'Customer View', 'Returned to resident shopper catalog');
          }}
          className="bg-white border border-stone-300 hover:bg-stone-50 text-stone-800 text-xs font-bold py-2.5 px-4 rounded-xl shadow-2xs whitespace-nowrap transition-colors"
        >
          Switch to Resident View
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-3xl border border-stone-200/90 shadow-2xs space-y-1">
          <p className="text-[11px] uppercase font-bold text-stone-500">
            Total Society GMV
          </p>
          <p className="text-2xl sm:text-3xl font-black text-[#0F3D2E]">
            {formatINR(totalGMV)}
          </p>
          <p className="text-[11px] text-emerald-800 font-semibold flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" />
            +22.4% vs last month
          </p>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-stone-200/90 shadow-2xs space-y-1">
          <p className="text-[11px] uppercase font-bold text-stone-500">
            Community Savings
          </p>
          <p className="text-2xl sm:text-3xl font-black text-emerald-800">
            {formatINR(totalSavingsGenerated)}
          </p>
          <p className="text-[11px] text-stone-500 font-medium">
            Direct discount back to flats
          </p>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-stone-200/90 shadow-2xs space-y-1">
          <p className="text-[11px] uppercase font-bold text-stone-500">
            Consolidated Orders
          </p>
          <p className="text-2xl sm:text-3xl font-black text-stone-900">
            {totalOrdersCount}
          </p>
          <p className="text-[11px] text-stone-500 font-medium">
            Across 3 active societies
          </p>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-stone-200/90 shadow-2xs space-y-1">
          <p className="text-[11px] uppercase font-bold text-stone-500">
            Live Group Buys
          </p>
          <p className="text-2xl sm:text-3xl font-black text-amber-800">
            {products.length}
          </p>
          <p className="text-[11px] text-emerald-700 font-semibold">
            6 batches closing this week
          </p>
        </div>
      </div>

      {/* Active Campaigns Management */}
      <div className="bg-white rounded-3xl p-6 sm:p-7 border border-stone-200/90 shadow-2xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-stone-900">
              Active Society Campaigns & Quantity-Tier Engine
            </h3>
            <p className="text-xs text-stone-500">
              Manage live products, units ordered, and wholesale discount thresholds for {currentSociety.name}
            </p>
          </div>

          <button
            onClick={() => setIsNewCampaignOpen(true)}
            className="flex items-center gap-1.5 bg-[#0F3D2E] hover:bg-[#14432A] text-white text-xs font-bold py-2.5 px-4 rounded-xl shadow-xs transition-colors self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Launch New Campaign</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-stone-200 text-stone-500 uppercase tracking-wider text-[10px]">
                <th className="pb-3 font-bold">Product & Pack</th>
                <th className="pb-3 font-bold">MRP vs Confirmed</th>
                <th className="pb-3 font-bold">Society Volume</th>
                <th className="pb-3 font-bold">Next Tier Unlock</th>
                <th className="pb-3 font-bold text-right">Quick Simulate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {products.map((prod) => {
                const nextTier = prod.tiers.find((t) => t.minUnits > prod.currentUnits);
                return (
                  <tr key={prod.id} className="hover:bg-stone-50/60 transition-colors">
                    <td className="py-3 pr-4">
                      <p className="font-bold text-stone-900">{prod.name}</p>
                      <p className="text-[11px] text-stone-500">
                        {prod.brand} • {prod.packSize}
                      </p>
                    </td>

                    <td className="py-3 pr-4">
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-black text-[#0F3D2E]">
                          {formatINR(prod.confirmedPrice)}
                        </span>
                        <span className="text-stone-400 line-through">
                          {formatINR(prod.referenceMRP)}
                        </span>
                      </div>
                      <span className="text-[10px] text-emerald-800 font-bold bg-emerald-50 px-1.5 py-0.2 rounded">
                        Save {formatINR(prod.referenceMRP - prod.confirmedPrice)}
                      </span>
                    </td>

                    <td className="py-3 pr-4">
                      <div className="font-bold text-stone-900">
                        {prod.currentUnits} units
                      </div>
                      <div className="text-[10px] text-stone-500">
                        {prod.totalBuyers} households joined
                      </div>
                    </td>

                    <td className="py-3 pr-4">
                      {nextTier ? (
                        <div>
                          <span className="font-bold text-amber-800">
                            {formatINR(nextTier.unitPrice)}
                          </span>
                          <span className="text-stone-500 text-[10px] block">
                            Needs {nextTier.minUnits - prod.currentUnits} more units
                          </span>
                        </div>
                      ) : (
                        <span className="text-emerald-800 font-bold bg-emerald-50 px-2 py-0.5 rounded text-[10px]">
                          Max Wholesale Unlocked!
                        </span>
                      )}
                    </td>

                    <td className="py-3 text-right">
                      {/* Interactive button to simulate 5 more neighbors joining */}
                      <button
                        onClick={() => {
                          const newUnits = prod.currentUnits + 5;
                          const nextUnlocked = [...prod.tiers]
                            .sort((a, b) => a.minUnits - b.minUnits)
                            .reverse()
                            .find((t) => newUnits >= t.minUnits);

                          updateProductTiers(prod.id, {
                            currentUnits: newUnits,
                            totalBuyers: prod.totalBuyers + 4,
                            confirmedPrice: nextUnlocked ? nextUnlocked.unitPrice : prod.confirmedPrice,
                          });
                          addToast('success', 'Simulated +5 Orders', `${prod.name} volume updated to ${newUnits} units!`);
                        }}
                        className="text-[11px] font-bold py-1.5 px-3 rounded-lg bg-emerald-50 text-emerald-900 border border-emerald-200 hover:bg-emerald-100 transition-colors"
                      >
                        +5 Neighbors Buy
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Wholesaler Batch PO Generator & Order Status */}
      <div className="bg-white rounded-3xl p-6 sm:p-7 border border-stone-200/90 shadow-2xs space-y-4">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-stone-900">
            Consolidated Wholesaler Purchase Order & Dispatch Status
          </h3>
          <p className="text-xs text-stone-500">
            Consolidate individual household orders into a single wholesale PO for distributors
          </p>
        </div>

        <div className="divide-y divide-stone-100">
          {orders.map((ord) => (
            <div
              key={ord.id}
              className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-stone-900 text-sm">
                    {ord.id}
                  </span>
                  <span className="text-stone-500">
                    • {ord.deliveryAddress.residentName} ({ord.deliveryAddress.tower}, {ord.deliveryAddress.flatNumber})
                  </span>
                </div>
                <p className="text-stone-500 mt-0.5">
                  Items: {ord.items.map((i) => `${i.quantity}x ${i.productName}`).join(', ')}
                </p>
                <p className="text-[11px] font-bold text-[#0F3D2E] mt-0.5">
                  Total Payable: {formatINR(ord.totalPayable)} (Savings: {formatINR(ord.groupSavings)})
                </p>
              </div>

              {/* Status Switcher Dropdown */}
              <div className="flex items-center gap-2 self-start sm:self-auto">
                <span className="text-[11px] text-stone-400 font-medium">Status:</span>
                <select
                  value={ord.status}
                  onChange={(e) =>
                    updateOrderStatus(ord.id, e.target.value as OrderStatus)
                  }
                  className="bg-stone-50 border border-stone-300 text-stone-900 font-semibold rounded-xl px-3 py-1.5 text-xs focus:ring-1 focus:ring-emerald-600 focus:outline-none"
                >
                  <option value="collecting">Collecting Orders</option>
                  <option value="threshold_reached">Threshold Reached</option>
                  <option value="confirmed">Order Confirmed</option>
                  <option value="preparing">Preparing Order</option>
                  <option value="out_for_delivery">Out for Delivery</option>
                  <option value="delivered">Delivered</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal to launch new campaign */}
      {isNewCampaignOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl shadow-2xl border border-stone-200 max-w-lg w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-stone-200">
              <h3 className="text-base font-bold text-stone-900">
                Create Society Group Campaign
              </h3>
              <button
                onClick={() => setIsNewCampaignOpen(false)}
                className="w-7 h-7 rounded-full bg-stone-100 flex items-center justify-center text-stone-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateCampaign} className="space-y-4 text-xs">
              <div>
                <label className="font-bold text-stone-700 block mb-1">Product Name</label>
                <input
                  type="text"
                  placeholder="e.g. Saffola Gold Pro Healthy Oil"
                  value={newProductName}
                  onChange={(e) => setNewProductName(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-stone-300 text-stone-900"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-stone-700 block mb-1">Brand</label>
                  <input
                    type="text"
                    placeholder="e.g. Saffola"
                    value={newBrand}
                    onChange={(e) => setNewBrand(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-stone-300 text-stone-900"
                    required
                  />
                </div>
                <div>
                  <label className="font-bold text-stone-700 block mb-1">Pack Size</label>
                  <input
                    type="text"
                    placeholder="e.g. 5 L Can"
                    value={newPackSize}
                    onChange={(e) => setNewPackSize(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-stone-300 text-stone-900"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-stone-700 block mb-1">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as Product['category'])}
                    className="w-full p-2.5 rounded-xl border border-stone-300 text-stone-900 bg-white"
                  >
                    <option value="edible-oils">Edible Oils</option>
                    <option value="rice-grains">Rice & Grains</option>
                    <option value="atta-flours">Atta & Flours</option>
                    <option value="dals-pulses">Dals & Pulses</option>
                    <option value="household">Household & Cleaning</option>
                    <option value="tea-spices">Tea & Spices</option>
                  </select>
                </div>
                <div>
                  <label className="font-bold text-stone-700 block mb-1">Reference Supermarket MRP (₹)</label>
                  <input
                    type="number"
                    value={newMrp}
                    onChange={(e) => setNewMrp(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-stone-300 text-stone-900"
                    required
                  />
                </div>
              </div>

              {/* 3 Quantity Tiers Configuration */}
              <div className="bg-stone-50 p-3 rounded-2xl border border-stone-200 space-y-2">
                <span className="font-bold text-stone-900 block">
                  Wholesale Quantity Tiers Configuration
                </span>

                <div className="grid grid-cols-3 gap-2">
                  <div className="space-y-1">
                    <span className="text-[10px] text-stone-500 font-semibold">Tier 1 (Min Units / Price)</span>
                    <input
                      type="number"
                      value={newTier1Units}
                      onChange={(e) => setNewTier1Units(Number(e.target.value))}
                      className="w-full p-1.5 rounded border border-stone-300 bg-white"
                      placeholder="Units"
                    />
                    <input
                      type="number"
                      value={newTier1Price}
                      onChange={(e) => setNewTier1Price(Number(e.target.value))}
                      className="w-full p-1.5 rounded border border-stone-300 bg-white"
                      placeholder="Price ₹"
                    />
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] text-stone-500 font-semibold">Tier 2 (Min Units / Price)</span>
                    <input
                      type="number"
                      value={newTier2Units}
                      onChange={(e) => setNewTier2Units(Number(e.target.value))}
                      className="w-full p-1.5 rounded border border-stone-300 bg-white"
                      placeholder="Units"
                    />
                    <input
                      type="number"
                      value={newTier2Price}
                      onChange={(e) => setNewTier2Price(Number(e.target.value))}
                      className="w-full p-1.5 rounded border border-stone-300 bg-white"
                      placeholder="Price ₹"
                    />
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] text-stone-500 font-semibold">Tier 3 (Min Units / Price)</span>
                    <input
                      type="number"
                      value={newTier3Units}
                      onChange={(e) => setNewTier3Units(Number(e.target.value))}
                      className="w-full p-1.5 rounded border border-stone-300 bg-white"
                      placeholder="Units"
                    />
                    <input
                      type="number"
                      value={newTier3Price}
                      onChange={(e) => setNewTier3Price(Number(e.target.value))}
                      className="w-full p-1.5 rounded border border-stone-300 bg-white"
                      placeholder="Price ₹"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="font-bold text-stone-700 block mb-1">Wholesaler Partner</label>
                <input
                  type="text"
                  value={newWholesaler}
                  onChange={(e) => setNewWholesaler(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-stone-300 text-stone-900"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#0F3D2E] text-white font-bold rounded-xl hover:bg-[#14432A] transition-colors"
              >
                Publish Campaign to Society
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

