'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { formatINR } from '@/lib/pricing';
import { TrendingUp, Users, CheckCircle2, Clock } from 'lucide-react';

export function CommunitySavingsCard() {
  const { currentSociety } = useApp();

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-7 border border-stone-200/90 shadow-xs relative overflow-hidden">
      {/* Top watermark badge */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-stone-100">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center font-bold">
            <TrendingUp className="w-4 h-4 text-emerald-700" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-stone-900">
              {currentSociety.name} Savings Dashboard
            </h3>
            <p className="text-[11px] text-stone-500 font-medium">
              Illustrative community aggregate metrics • Updated daily
            </p>
          </div>
        </div>

        <span className="text-[10px] font-bold text-stone-600 bg-stone-100 border border-stone-200 px-2 py-0.5 rounded-full">
          Demo Society Cohort
        </span>
      </div>

      {/* 4 Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pt-5">
        {/* Cumulative Savings */}
        <div className="space-y-1">
          <p className="text-[11px] font-semibold text-stone-500 uppercase tracking-wider">
            Total Society Savings
          </p>
          <div className="text-2xl sm:text-3xl font-black text-[#0F3D2E] tracking-tight">
            {formatINR(currentSociety.cumulativeSavings)}
          </div>
          <p className="text-[11px] text-emerald-800 font-semibold flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
            Saved across 6 months
          </p>
        </div>

        {/* Participating Households */}
        <div className="space-y-1">
          <p className="text-[11px] font-semibold text-stone-500 uppercase tracking-wider">
            Active Households
          </p>
          <div className="text-2xl sm:text-3xl font-black text-stone-900 tracking-tight">
            {currentSociety.activeHouseholds} <span className="text-sm font-semibold text-stone-400">/ {currentSociety.totalFlats}</span>
          </div>
          <p className="text-[11px] text-stone-500 font-medium flex items-center gap-1">
            <Users className="w-3 h-3 text-emerald-700" />
            41% society adoption rate
          </p>
        </div>

        {/* Wholesale Unlock Success Rate */}
        <div className="space-y-1">
          <p className="text-[11px] font-semibold text-stone-500 uppercase tracking-wider">
            Tier Unlock Rate
          </p>
          <div className="text-2xl sm:text-3xl font-black text-emerald-800 tracking-tight">
            94.2%
          </div>
          <p className="text-[11px] text-emerald-700 font-semibold flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
            Campaigns reached Tier 2 or 3
          </p>
        </div>

        {/* Next Consolidated Drop */}
        <div className="space-y-1">
          <p className="text-[11px] font-semibold text-stone-500 uppercase tracking-wider">
            Next Bulk Drop
          </p>
          <div className="text-base sm:text-lg font-black text-stone-900 leading-tight">
            Thursday, 11 AM
          </div>
          <p className="text-[11px] text-amber-800 font-semibold flex items-center gap-1">
            <Clock className="w-3 h-3 text-amber-700" />
            Tower B Clubhouse Hub
          </p>
        </div>
      </div>

      {/* Illustrative disclaimer line */}
      <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-[11px] text-stone-500">
        <span>* Figures derived from simulated order consolidation within {currentSociety.name}.</span>
        <span className="text-emerald-800 font-semibold hidden sm:inline">
          Hub Coordinator: {currentSociety.coordinatorName}
        </span>
      </div>
    </div>
  );
}

