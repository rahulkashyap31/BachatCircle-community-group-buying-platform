'use client';

import React from 'react';
import { ShoppingBasket, Users, TrendingDown, Truck } from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '@/lib/mockData';

const ICONS_MAP: { [key: string]: React.ElementType } = {
  ShoppingBasket,
  Users,
  TrendingDown,
  Truck,
};

export function HowItWorks() {
  return (
    <section className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/90 shadow-2xs space-y-6">
      <div className="text-center max-w-xl mx-auto space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full">
          Simple & Transparent
        </span>
        <h2 className="text-xl sm:text-2xl font-black text-stone-900 tracking-tight">
          How BachatCircle Group Buying Works
        </h2>
        <p className="text-xs sm:text-sm text-stone-500 leading-relaxed">
          Supermarkets add 20% to 35% markups for retail real-estate and intermediary margins. We connect your apartment society directly to distributors.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pt-2">
        {HOW_IT_WORKS_STEPS.map((item) => {
          const Icon = ICONS_MAP[item.icon] || ShoppingBasket;

          return (
            <div
              key={item.step}
              className="relative p-5 rounded-2xl bg-[#FAF9F5] border border-stone-200/80 flex flex-col justify-between group hover:border-emerald-600/40 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-[#0F3D2E] text-white flex items-center justify-center shadow-xs">
                    <Icon className="w-5 h-5 text-emerald-300" />
                  </div>
                  <span className="text-2xl font-black text-stone-200 group-hover:text-emerald-700/20 transition-colors">
                    0{item.step}
                  </span>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-stone-900">
                    {item.title}
                  </h3>
                  <p className="text-xs text-stone-500 mt-1 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-stone-200/60 flex items-center text-[11px] font-semibold text-emerald-800">
                <span>Step {item.step} of 4</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

