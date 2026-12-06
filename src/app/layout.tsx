import type { Metadata, Viewport } from 'next';
import { Suspense } from 'react';
import { Inter } from 'next/font/google';
import './globals.css';
import { AppProvider } from '@/context/AppContext';
import { DemoDisclaimerBanner } from '@/components/ui/DemoDisclaimerBanner';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MobileNav } from '@/components/layout/MobileNav';
import { ToastContainer } from '@/components/ui/ToastContainer';
import { DealDetailsModal } from '@/components/deals/DealDetailsModal';
import { CartDrawer } from '@/components/cart/CartDrawer';
import { CheckoutModal } from '@/components/checkout/CheckoutModal';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'BachatCircle | Buy Together. Save Together.',
  description: 'Community group-buying platform for Indian residential societies. Neighbors consolidate grocery orders to negotiate wholesale prices from distributors.',
  keywords: ['BachatCircle', 'Group Buying', 'Society Groceries', 'Indian Residential Societies', 'Community Savings', 'Wholesale Kirana'],
  authors: [{ name: 'BachatCircle Technologies' }],
  icons: {
    icon: '/favicon.ico',
  },
};

export const viewport: Viewport = {
  themeColor: '#0F3D2E',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body className="min-h-screen flex flex-col bg-[#FAF9F5] text-stone-900 font-sans selection:bg-emerald-100 selection:text-emerald-900">
        <AppProvider>
          {/* Top Demo Disclaimer & Quick Switcher */}
          <DemoDisclaimerBanner />

          {/* Persistent Header */}
          <Suspense fallback={<div className="h-16 bg-[#FAF9F5] border-b border-stone-200" />}>
            <Header />
          </Suspense>

          {/* Main Content Area */}
          <Suspense fallback={<div className="flex-1 max-w-7xl w-full mx-auto p-8 text-center text-xs text-stone-500">Loading society batch...</div>}>
            <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
              {children}
            </main>
          </Suspense>

          {/* Footer */}
          <Footer />

          {/* Bottom Navigation for Mobile */}
          <Suspense fallback={null}>
            <MobileNav />
          </Suspense>

          {/* Global Modals & Notifications */}
          <DealDetailsModal />
          <CartDrawer />
          <CheckoutModal />
          <ToastContainer />
        </AppProvider>
      </body>
    </html>
  );
}
