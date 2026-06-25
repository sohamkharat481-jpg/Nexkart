import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ShoppingBag, User, Sliders, LogOut, Package, Zap, Home as HomeIcon, Heart, MapPin } from 'lucide-react';
import { motion } from 'motion/react';

export const Navigation: React.FC = () => {
  const { activePage, setActivePage, cart, currentUser, logout, orders, wishlist } = useApp();
  const [showUserDropdown, setShowUserDropdown] = useState(false);

  const cartItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleNavClick = (page: 'home' | 'cart' | 'admin' | 'auth' | 'tracking') => {
    setActivePage(page);
    setShowUserDropdown(false);
  };

  return (
    <>
      {/* Demo Sandbox Alert Bar */}
      <div className="bg-zinc-950 text-[9px] text-center py-2 border-b border-zinc-900 text-zinc-400 font-black uppercase tracking-widest flex items-center justify-center space-x-2">
        <span className="h-1.5 w-1.5 bg-bento-accent rounded-full animate-pulse"></span>
        <span>Startup Demo Mode Active — Browse, checkout, and track simulated transactions</span>
      </div>

      {/* High-Visibility Brand Tagline Bar */}
      <div className="bg-bento-accent py-2.5 border-b border-zinc-200 text-zinc-900 text-[10px] sm:text-xs font-black uppercase tracking-widest flex items-center justify-center space-x-2 shadow-sm">
        <Zap className="h-3.5 w-3.5 text-zinc-900 fill-zinc-900" />
        <span>FASHION DELIVERED IN 60 MINUTES</span>
        <span className="hidden md:inline-block h-1.5 w-1.5 bg-zinc-900 rounded-full"></span>
        <span className="hidden md:inline-block">TRY & BUY AT YOUR DOORSTEP</span>
        <Zap className="h-3.5 w-3.5 text-zinc-900 fill-zinc-900" />
      </div>

      {/* Top Header */}
      <header id="nav_header" className="sticky top-0 z-50 w-full border-b border-zinc-850 bg-zinc-950/80 backdrop-blur-lg text-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          
          {/* Logo */}
          <div 
            id="logo_container"
            onClick={() => handleNavClick('home')} 
            className="flex cursor-pointer items-center space-x-2.5 group"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-bento-accent text-black transition-all duration-300 group-hover:scale-105">
              <Zap className="h-5 w-5 fill-black stroke-[2.5]" />
            </div>
            <span className="font-display text-xl font-black tracking-tighter uppercase italic sm:text-2xl">
              NEX<span className="bg-bento-accent px-1.5 py-0.5 rounded text-black font-extrabold ml-0.5 inline-block rotate-[-1deg]">KART</span>
            </span>
          </div>

          {/* Center delivery indicator - Premium style */}
          <div id="eta_indicator" className="hidden md:flex items-center space-x-2 rounded-full border border-zinc-800 bg-zinc-900 px-4 py-1.5 text-xs text-zinc-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-bento-accent"></span>
            <span>⚡ Delivery Active | Deliveries in <strong className="text-bento-accent font-black italic">60 Mins</strong></span>
          </div>

          {/* Right Navigation Controls */}
          <nav id="desktop_nav" className="hidden sm:flex items-center space-x-4">
            
            {/* Home Link (Desktop) */}
            <button 
              id="desktop_nav_home"
              onClick={() => handleNavClick('home')}
              className={`hidden sm:flex items-center space-x-1.5 px-3 py-2 text-sm font-semibold tracking-wide transition-colors ${
                activePage === 'home' ? 'text-bento-accent font-bold' : 'text-zinc-400 hover:text-white'
              }`}
            >
              <HomeIcon className="h-4 w-4" />
              <span>Explore</span>
            </button>

            {/* Cart Link with Badge */}
            <button 
              id="desktop_nav_cart"
              onClick={() => handleNavClick('cart')}
              className={`relative flex items-center space-x-1.5 rounded-full px-3.5 py-2 text-sm font-semibold tracking-wide transition-all ${
                activePage === 'cart' 
                  ? 'bg-bento-accent text-black font-extrabold' 
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
              }`}
            >
              <div className="relative">
                <ShoppingBag className="h-5 w-5" />
                {cartItemsCount > 0 && (
                  <motion.span 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-black text-[10px] font-black text-bento-accent border border-bento-accent"
                  >
                    {cartItemsCount}
                  </motion.span>
                )}
              </div>
              <span className="hidden sm:inline uppercase tracking-tight text-xs font-bold">Bag</span>
            </button>

            {/* Track Drop Link */}
            {orders.length > 0 && (
              <button 
                id="desktop_nav_tracking"
                onClick={() => handleNavClick('tracking')}
                className={`relative flex items-center space-x-1.5 rounded-full px-3.5 py-2 text-sm font-semibold tracking-wide transition-all ${
                  activePage === 'tracking' 
                    ? 'bg-bento-accent text-black font-extrabold' 
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
                }`}
              >
                <div className="relative">
                  <Package className="h-4.5 w-4.5" />
                  <span className="absolute -top-0.5 -right-0.5 flex h-1.5 w-1.5 rounded-full bg-red-500 animate-ping" />
                </div>
                <span className="hidden sm:inline uppercase tracking-tight text-xs font-bold">Track ({orders.length})</span>
              </button>
            )}

            {/* Admin Controls Button */}
            {currentUser?.role === 'admin' && (
              <button 
                id="desktop_nav_admin"
                onClick={() => handleNavClick('admin')}
                className={`flex items-center space-x-1.5 rounded-full border px-3.5 py-2 text-sm font-semibold transition-all ${
                  activePage === 'admin'
                    ? 'border-bento-accent bg-bento-accent text-black font-extrabold'
                    : 'border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-900'
                }`}
              >
                <Sliders className="h-4 w-4" />
                <span className="hidden sm:inline uppercase tracking-tight text-xs font-bold">Admin</span>
              </button>
            )}

            {/* User Profile Trigger */}
            <div className="relative">
              <button 
                id="user_profile_trigger"
                onClick={() => {
                  if (currentUser) {
                    setShowUserDropdown(!showUserDropdown);
                  } else {
                    handleNavClick('auth');
                  }
                }}
                className={`flex h-10 w-10 items-center justify-center rounded-full border border-zinc-800 transition-all ${
                  currentUser ? 'bg-zinc-900 hover:border-zinc-500' : 'bg-bento-accent text-black hover:opacity-90'
                }`}
              >
                {currentUser ? (
                  <span className="text-sm font-bold text-white uppercase">{currentUser.name[0]}</span>
                ) : (
                  <User className="h-5 w-5 text-black" />
                )}
              </button>

              {/* Dropdown Menu */}
              {showUserDropdown && currentUser && (
                <div id="user_dropdown" className="absolute right-0 mt-2 w-56 rounded-lg border border-zinc-800 bg-zinc-950 p-2 shadow-xl">
                  <div className="px-3 py-2 border-b border-zinc-900">
                    <p className="text-xs text-zinc-400">Logged in as</p>
                    <p className="font-semibold text-sm truncate text-white">{currentUser.name}</p>
                    <p className="text-xs text-zinc-500 truncate">{currentUser.email}</p>
                  </div>
                  
                  {orders.length > 0 && (
                    <button 
                      id="dropdown_tracking"
                      onClick={() => handleNavClick('tracking')}
                      className="flex w-full items-center space-x-2 rounded px-3 py-2 text-left text-sm text-zinc-300 hover:bg-zinc-900 hover:text-white transition-colors"
                    >
                      <Package className="h-4 w-4 text-bento-accent" />
                      <span>Track Active Drops ({orders.length})</span>
                    </button>
                  )}

                  {currentUser.role === 'admin' && (
                    <button 
                      id="dropdown_admin"
                      onClick={() => handleNavClick('admin')}
                      className="flex w-full items-center space-x-2 rounded px-3 py-2 text-left text-sm text-zinc-300 hover:bg-zinc-900 hover:text-white transition-colors"
                    >
                      <Sliders className="h-4 w-4" />
                      <span>Admin Panel</span>
                    </button>
                  )}

                  <button 
                    id="dropdown_profile"
                    onClick={() => {
                      setActivePage('profile');
                      setShowUserDropdown(false);
                    }}
                    className="flex w-full items-center space-x-2 rounded px-3 py-2 text-left text-sm text-zinc-300 hover:bg-zinc-900 hover:text-white transition-colors"
                  >
                    <User className="h-4 w-4 text-bento-accent" />
                    <span>My Profile</span>
                  </button>

                  <button 
                    id="dropdown_wishlist"
                    onClick={() => {
                      setActivePage('wishlist');
                      setShowUserDropdown(false);
                    }}
                    className="flex w-full items-center space-x-2 rounded px-3 py-2 text-left text-sm text-zinc-300 hover:bg-zinc-900 hover:text-white transition-colors"
                  >
                    <Heart className="h-4 w-4 text-bento-accent" />
                    <span>My Wishlist ({wishlist.length})</span>
                  </button>

                  <button 
                    id="dropdown_addresses"
                    onClick={() => {
                      setActivePage('addresses');
                      setShowUserDropdown(false);
                    }}
                    className="flex w-full items-center space-x-2 rounded px-3 py-2 text-left text-sm text-zinc-300 hover:bg-zinc-900 hover:text-white transition-colors"
                  >
                    <MapPin className="h-4 w-4 text-bento-accent" />
                    <span>My Addresses</span>
                  </button>

                  <button 
                    id="dropdown_logout"
                    onClick={() => {
                      logout();
                      setShowUserDropdown(false);
                    }}
                    className="flex w-full items-center space-x-2 rounded px-3 py-2 text-left text-sm text-red-400 hover:bg-red-950/20 hover:text-red-300 transition-colors"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>

          </nav>
        </div>
      </header>

      {/* Mobile Sticky Bottom Navigation (Adds premium app feel) */}
      <nav id="mobile_bottom_nav" className="fixed bottom-0 left-0 right-0 z-40 border-t border-zinc-900 bg-black/95 backdrop-blur-md px-4 py-2 sm:hidden flex justify-around items-center text-white pb-safe">
        
        {/* Explore Button */}
        <button 
          id="mobile_nav_explore"
          onClick={() => handleNavClick('home')}
          className={`flex flex-col items-center space-y-1 py-1 px-3 ${
            activePage === 'home' ? 'text-white' : 'text-zinc-500'
          }`}
        >
          <HomeIcon className="h-5 w-5" />
          <span className="text-[10px] font-bold tracking-wider uppercase">Explore</span>
        </button>

        {/* Cart/Bag Button */}
        <button 
          id="mobile_nav_cart"
          onClick={() => handleNavClick('cart')}
          className={`relative flex flex-col items-center space-y-1 py-1 px-3 ${
            activePage === 'cart' ? 'text-white' : 'text-zinc-500'
          }`}
        >
          <div className="relative">
            <ShoppingBag className="h-5 w-5" />
            {cartItemsCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-extrabold text-white">
                {cartItemsCount}
              </span>
            )}
          </div>
          <span className="text-[10px] font-bold tracking-wider uppercase">Bag</span>
        </button>

        {/* Admin Link (if admin) */}
        {currentUser?.role === 'admin' ? (
          <button 
            id="mobile_nav_admin"
            onClick={() => handleNavClick('admin')}
            className={`flex flex-col items-center space-y-1 py-1 px-3 ${
              activePage === 'admin' ? 'text-white' : 'text-zinc-500'
            }`}
          >
            <Sliders className="h-5 w-5" />
            <span className="text-[10px] font-bold tracking-wider uppercase">Admin</span>
          </button>
        ) : (
          /* Profile / Auth Button for user */
          <button 
            id="mobile_nav_auth"
            onClick={() => currentUser ? setActivePage('profile') : setActivePage('auth')}
            className={`flex flex-col items-center space-y-1 py-1 px-3 ${
              activePage === 'profile' || activePage === 'auth' ? 'text-white' : 'text-zinc-500'
            }`}
          >
            <User className="h-5 w-5" />
            <span className="text-[10px] font-bold tracking-wider uppercase">
              {currentUser ? 'Profile' : 'Sign In'}
            </span>
          </button>
        )}
      </nav>
    </>
  );
};
