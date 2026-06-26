/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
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
import { FashionStylistChatbot } from './components/FashionStylistChatbot';
import { Instagram, Facebook, Twitter, ArrowRight, CheckCircle2 } from 'lucide-react';

const AppContent: React.FC = () => {
  const { activePage, setActivePage } = useApp();
  const [subscribed, setSubscribed] = useState(false);
  const [emailInput, setEmailInput] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput.trim()) {
      setSubscribed(true);
      setEmailInput('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <div className="min-h-screen font-sans selection:bg-bento-accent selection:text-zinc-900 pb-16 sm:pb-0 bg-white">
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

      {/* Elegant AI Chatbot Floating Window */}
      <FashionStylistChatbot />

      {/* Redesigned Multi-column Premium Footer */}
      <footer className="border-t border-zinc-900 bg-zinc-950 pt-16 pb-12 text-zinc-400 font-accent">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-zinc-900">
            {/* Column 1: Brand & Bio */}
            <div className="md:col-span-4 flex flex-col space-y-4">
              <span className="font-display text-2xl font-light tracking-[0.18em] text-white uppercase">
                NEX<span className="font-normal font-display italic text-amber-500 tracking-normal">KART</span>
              </span>
              <p className="text-xs text-zinc-500 leading-relaxed max-w-xs font-medium">
                High-speed luxury fashion hub delivering curated drops to your doorstep within 60 minutes. Sourced from fine design houses.
              </p>
              {/* Social Icons */}
              <div className="flex space-x-3.5 pt-2">
                <a href="#" className="h-8 w-8 rounded-full border border-zinc-900 bg-zinc-900/50 hover:bg-white hover:text-zinc-950 flex items-center justify-center text-zinc-400 transition-all duration-300">
                  <Instagram className="h-4 w-4 stroke-[1.5]" />
                </a>
                <a href="#" className="h-8 w-8 rounded-full border border-zinc-900 bg-zinc-900/50 hover:bg-white hover:text-zinc-950 flex items-center justify-center text-zinc-400 transition-all duration-300">
                  <Facebook className="h-4 w-4 stroke-[1.5]" />
                </a>
                <a href="#" className="h-8 w-8 rounded-full border border-zinc-900 bg-zinc-900/50 hover:bg-white hover:text-zinc-950 flex items-center justify-center text-zinc-400 transition-all duration-300">
                  <Twitter className="h-4 w-4 stroke-[1.5]" />
                </a>
              </div>
            </div>

            {/* Column 2: Collections */}
            <div className="md:col-span-2 flex flex-col space-y-4">
              <h4 className="text-xs font-semibold text-white uppercase tracking-[0.15em]">Collections</h4>
              <ul className="space-y-2.5 text-xs font-medium">
                <li><button onClick={() => { setActivePage('home'); window.scrollTo({top: 0, behavior: 'smooth'}); }} className="text-zinc-500 hover:text-white transition-colors text-left">Men's Wardrobe</button></li>
                <li><button onClick={() => { setActivePage('home'); window.scrollTo({top: 0, behavior: 'smooth'}); }} className="text-zinc-500 hover:text-white transition-colors text-left">Women's Edit</button></li>
                <li><button onClick={() => { setActivePage('home'); window.scrollTo({top: 0, behavior: 'smooth'}); }} className="text-zinc-500 hover:text-white transition-colors text-left">Sneaker Vault</button></li>
                <li><button onClick={() => { setActivePage('home'); window.scrollTo({top: 0, behavior: 'smooth'}); }} className="text-zinc-500 hover:text-white transition-colors text-left">Sartorial Accents</button></li>
              </ul>
            </div>

            {/* Column 3: Brand Info */}
            <div className="md:col-span-2 flex flex-col space-y-4">
              <h4 className="text-xs font-semibold text-white uppercase tracking-[0.15em]">The Brand</h4>
              <ul className="space-y-2.5 text-xs font-medium text-zinc-500">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Sustainability</a></li>
                <li><a href="#" className="hover:text-white transition-colors">60-Min Transit</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Try & Buy Service</a></li>
              </ul>
            </div>

            {/* Column 4: Newsletter */}
            <div className="md:col-span-4 flex flex-col space-y-4">
              <h4 className="text-xs font-semibold text-white uppercase tracking-[0.15em]">Sartorial Newsletter</h4>
              <p className="text-xs text-zinc-500 leading-relaxed font-medium">
                Subscribe to receive early dispatch alerts, private catalog entries, and luxury styling drops.
              </p>
              {subscribed ? (
                <div className="flex items-center space-x-2 text-amber-500 text-xs font-semibold py-2">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Subscribed successfully! Check inbox soon.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input 
                    type="email" 
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="Enter email address" 
                    className="bg-zinc-900 border border-zinc-850 rounded-full px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 flex-1 font-medium placeholder-zinc-650"
                  />
                  <button type="submit" className="h-9.5 w-9.5 rounded-full bg-amber-500 hover:bg-amber-400 text-zinc-950 flex items-center justify-center transition-all duration-300 cursor-pointer shrink-0">
                    <ArrowRight className="h-4 w-4 stroke-[2]" />
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between pt-8 text-[10px] text-zinc-600 uppercase tracking-widest font-semibold gap-4">
            <p>© 2026 NEXKART. ALL RIGHTS RESERVED.</p>
            <div className="flex space-x-6 text-[9px] tracking-wider text-zinc-600">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Accessibility Statement</a>
            </div>
          </div>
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
