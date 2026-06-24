/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navigation } from './components/Navigation';
import { Home } from './components/Home';
import { ProductDetail } from './components/ProductDetail';
import { Cart } from './components/Cart';
import { Checkout } from './components/Checkout';
import { OrderTracking } from './components/OrderTracking';
import { Auth } from './components/Auth';
import { Admin } from './components/Admin';

const AppContent: React.FC = () => {
  const { activePage } = useApp();

  return (
    <div className="min-h-screen bg-black font-sans selection:bg-bento-accent selection:text-black pb-16 sm:pb-0">
      {/* Sticky Navigation Header */}
      <Navigation />

      {/* Main Content Router */}
      <main className="transition-all duration-300">
        {activePage === 'home' && <Home />}
        {activePage === 'product' && <ProductDetail />}
        {activePage === 'cart' && <Cart />}
        {activePage === 'checkout' && <Checkout />}
        {activePage === 'tracking' && <OrderTracking />}
        {activePage === 'auth' && <Auth />}
        {activePage === 'admin' && <Admin />}
      </main>

      {/* Minimal Aesthetic Footer */}
      <footer className="border-t border-zinc-800 bg-black py-8 text-center text-[10px] text-zinc-600 uppercase tracking-widest font-black">
        <div className="mx-auto max-w-7xl px-4">
          <p>© 2026 NEXKART. ALL RIGHTS RESERVED.</p>
          <p className="mt-1 text-[8px] text-bento-accent/50 tracking-wider">Fashion Delivered Fast.</p>
        </div>
      </footer>
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
