'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { UserCheck, ShieldAlert, Sparkles } from 'lucide-react';

export function DemoDisclaimerBanner() {
  const { userRole, setUserRole, currentSociety, allSocieties, setCurrentSociety, addToast } = useApp();

  return (
    <div className="bg-[#092318] text-stone-200 text-xs border-b border-emerald-900/40 py-1.5 px-3 sm:px-6">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 font-semibold text-amber-300 bg-amber-950/70 border border-amber-600/40 px-2 py-0.5 rounded-full text-[11px]">
            <Sparkles className="w-3 h-3 text-amber-300 animate-pulse" />
            MVP Prototype
          </span>
          <span className="hidden sm:inline text-stone-300">
            Illustrative demo data for Indian residential societies. All prices & savings are simulated.
          </span>
          <span className="sm:hidden text-stone-300">
            Simulated Indian society group buying.
          </span>
        </div>

        <div className="flex items-center gap-3">
          {/* Quick Society Switcher */}
          <div className="flex items-center gap-1.5 text-[11px]">
            <span className="text-stone-400 hidden md:inline">Society:</span>
            <select
              value={currentSociety.id}
              onChange={(e) => {
                const found = allSocieties.find((s) => s.id === e.target.value);
                if (found) {
                  setCurrentSociety(found);
                  addToast('info', 'Switched Society', `Now viewing deals for ${found.name}`);
                }
              }}
              className="bg-[#14432A] text-emerald-100 rounded px-2 py-0.5 border border-emerald-700/60 font-medium focus:outline-none focus:ring-1 focus:ring-emerald-400"
            >
              {allSocieties.map((s) => (
                <option key={s.id} value={s.id} className="bg-stone-900 text-white">
                  {s.name} ({s.locality})
                </option>
              ))}
            </select>
          </div>

          {/* Quick Role Toggle */}
          <div className="flex items-center bg-[#14432A]/90 p-0.5 rounded-lg border border-emerald-700/50">
            <button
              onClick={() => {
                setUserRole('customer');
                addToast('info', 'Customer Mode', 'Browsing as resident shopper');
              }}
              className={`px-2 py-0.5 rounded text-[11px] font-medium flex items-center gap-1 transition-all ${
                userRole === 'customer'
                  ? 'bg-emerald-500 text-white shadow-sm font-semibold'
                  : 'text-stone-300 hover:text-white'
              }`}
            >
              <UserCheck className="w-3 h-3" />
              Resident
            </button>
            <button
              onClick={() => {
                setUserRole('admin');
                addToast('info', 'Admin Mode', 'Managing society batch orders & wholesaler tiers');
              }}
              className={`px-2 py-0.5 rounded text-[11px] font-medium flex items-center gap-1 transition-all ${
                userRole === 'admin'
                  ? 'bg-amber-500 text-stone-950 shadow-sm font-semibold'
                  : 'text-stone-300 hover:text-white'
              }`}
            >
              <ShieldAlert className="w-3 h-3" />
              Society Admin
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

