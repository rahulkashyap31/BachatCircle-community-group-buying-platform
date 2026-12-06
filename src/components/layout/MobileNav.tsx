'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { Home, Sparkles, Building2, Package, ShoppingBag } from 'lucide-react';

export function MobileNav() {
  const pathname = usePathname();
  const { cart, setIsCartOpen } = useApp();

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navItems = [
    { label: 'Home', href: '/', icon: Home },
    { label: 'Deals', href: '/deals', icon: Sparkles },
    { label: 'Society', href: '/society', icon: Building2 },
    { label: 'Orders', href: '/orders', icon: Package },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-stone-200/90 py-1.5 px-2 shadow-lg safe-bottom">
      <div className="grid grid-cols-5 items-center">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center py-1 rounded-xl transition-all ${
                isActive
                  ? 'text-[#0F3D2E] font-bold scale-105'
                  : 'text-stone-500 hover:text-stone-900 font-medium'
              }`}
            >
              <div
                className={`p-1 rounded-lg ${
                  isActive ? 'bg-emerald-100/70 text-emerald-800' : ''
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-[10px] mt-0.5 tracking-tight">{item.label}</span>
            </Link>
          );
        })}

        {/* Cart tab opens cart drawer */}
        <button
          onClick={() => setIsCartOpen(true)}
          className="flex flex-col items-center justify-center py-1 text-stone-600 hover:text-emerald-800 transition-all relative"
          aria-label="View Cart"
        >
          <div className="relative p-1">
            <ShoppingBag className="w-5 h-5 text-stone-700" />
            {totalCartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-amber-400 text-stone-950 text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border-2 border-white shadow-xs">
                {totalCartCount}
              </span>
            )}
          </div>
          <span className="text-[10px] mt-0.5 font-medium tracking-tight">Cart</span>
        </button>
      </div>
    </nav>
  );
}

