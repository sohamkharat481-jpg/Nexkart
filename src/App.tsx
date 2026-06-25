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
import { Wishlist } from './components/Wishlist';
import { AddressManagement } from './components/AddressManagement';
import { Profile } from './components/Profile';

const AppContent: React.FC = () => {
  const { activePage } = useApp();

  return (
    <div className="min-h-screen font-sans selection:bg-bento-accent selection:text-zinc-900 pb-16 sm:pb-0">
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
        {activePage === 'wishlist' && <Wishlist />}
        {activePage === 'addresses' && <AddressManagement />}
        {activePage === 'profile' && <Profile />}
      </main>

      {/* Minimal Aesthetic Footer */}
      <footer className="border-t border-zinc-200 bg-zinc-950 py-8 text-center text-[10px] text-zinc-650 uppercase tracking-widest font-black">
        <div className="mx-auto max-w-7xl px-4">
          <p>© 2026 NEXKART. ALL RIGHTS RESERVED.</p>
          <p className="mt-1 text-[8px] text-bento-accent/80 tracking-wider">Fashion Delivered in 60 Minutes.</p>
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
