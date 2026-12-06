'use client';

import React from 'react';
import { UPCOMING_BUYING_WINDOWS } from '@/lib/mockData';
import { useApp } from '@/context/AppContext';
import { Calendar, Clock, MapPin, AlertCircle, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export function UpcomingDeliveries() {
  const { currentSociety } = useApp();

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-stone-900 tracking-tight">
            Upcoming Society Delivery Windows
          </h3>
          <p className="text-xs text-stone-500">
            Bulk deliveries arrive in consolidated trucks to {currentSociety.name}
          </p>
        </div>

        <Link
          href="/society"
          className="text-xs font-bold text-emerald-800 hover:text-emerald-950 flex items-center gap-1 transition-colors"
        >
          <span>Society Hub Schedule</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {UPCOMING_BUYING_WINDOWS.map((win, idx) => (
          <div
            key={win.id}
            className={`p-4 sm:p-5 rounded-2xl border transition-all ${
              idx === 0
                ? 'bg-emerald-50/50 border-emerald-300 ring-1 ring-emerald-300/50'
                : 'bg-white border-stone-200'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  idx === 0
                    ? 'bg-amber-400 text-stone-950'
                    : 'bg-stone-100 text-stone-600'
                }`}
              >
                {win.status}
              </span>
              <span className="text-[11px] font-semibold text-rose-700 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {win.cutoff}
              </span>
            </div>

            <h4 className="text-sm font-bold text-stone-900 leading-snug">
              {win.title}
            </h4>

            <div className="mt-3 space-y-1.5 text-xs text-stone-600">
              <div className="flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5 text-emerald-700" />
                <span>{win.day}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-emerald-700" />
                <span>{win.time}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-emerald-700" />
                <span className="truncate">{win.location}</span>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-stone-200/70 flex flex-wrap gap-1">
              {win.categories.map((c) => (
                <span
                  key={c}
                  className="text-[10px] bg-white border border-stone-200 px-2 py-0.5 rounded-md text-stone-600 font-medium"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

