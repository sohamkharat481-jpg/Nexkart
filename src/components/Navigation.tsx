import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ShoppingBag, User, Sliders, LogOut, Package, Zap, Home as HomeIcon, Heart, MapPin, Search, ChevronDown, Compass } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Navigation: React.FC = () => {
  const { activePage, setActivePage, cart, currentUser, logout, orders, wishlist, searchQuery, setSearchQuery } = useApp();
  const [showUserDropdown, setShowUserDropdown] = useState(false);

  const cartItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleNavClick = (page: 'home' | 'cart' | 'admin' | 'auth' | 'tracking' | 'wishlist' | 'addresses' | 'profile') => {
    setActivePage(page);
    setShowUserDropdown(false);
  };

  return (
    <>
      {/* 1. Ultra-Minimal Editorial Luxury Banner (Zara / COS vibe) */}
      <div className="bg-[#111827] text-white text-[9px] font-accent font-medium tracking-[0.3em] uppercase py-2 px-4 text-center border-b border-zinc-900 flex items-center justify-center space-x-4 select-none">
        <span className="inline-block h-1 w-1 rounded-full bg-amber-400"></span>
        <span className="text-zinc-100">Couture Delivered in 60 Mins — Trial Sizing Active</span>
        <span className="inline-block h-1 w-1 rounded-full bg-amber-400"></span>
      </div>

      {/* 2. Premium Announcement Ticker */}
      <div className="bg-[#FFFDF0] border-b border-amber-100 py-2 text-[#8C6A15] text-[10px] font-accent font-semibold uppercase tracking-[0.2em] flex items-center justify-center space-x-6 select-none shadow-sm">
        <span className="flex items-center gap-1.5 text-amber-800">
          <Zap className="h-3 w-3 text-amber-600 fill-amber-600/30 stroke-[1.5]" />
          <span>TRY &amp; BUY SERVICE INCLUDED</span>
        </span>
        <span className="h-1 w-1 bg-amber-300 rounded-full"></span>
        <span className="hidden sm:inline">COMPLIMENTARY DISPATCH PACK</span>
        <span className="hidden sm:inline h-1 w-1 bg-amber-300 rounded-full"></span>
        <span>60-MIN METROPOLIS TRANSIT</span>
      </div>

      {/* 3. Primary Header */}
      <header id="nav_header" className="sticky top-0 z-50 w-full border-b border-zinc-100 bg-white/90 backdrop-blur-md transition-all duration-300">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          
          {/* Logo - Minimalist Architectural Sans-Serif */}
          <div 
            id="logo_container"
            onClick={() => handleNavClick('home')} 
            className="flex cursor-pointer items-center space-x-2.5 group shrink-0"
          >
            <span className="font-display text-2xl font-light tracking-[0.25em] text-zinc-900 group-hover:text-amber-800 transition-colors duration-500 uppercase">
              NEX<span className="font-light italic tracking-[0.1em] text-[#8C6A15] lowercase">kart</span>
            </span>
          </div>

          {/* Centered Luxury Search bar - Apple Store / COS inspired */}
          <div className="hidden md:flex flex-1 max-w-sm lg:max-w-md mx-8 relative items-center group">
            <Search className="absolute left-4 h-3.5 w-3.5 text-zinc-400 group-focus-within:text-[#8C6A15] transition-colors duration-300 stroke-[1.5]" />
            <input
              type="text"
              placeholder="Search collections, sneakers, coordinates..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (activePage !== 'home') setActivePage('home');
              }}
              className="w-full rounded-full border border-zinc-200/80 bg-zinc-50/50 hover:bg-zinc-50 focus:bg-white pl-10 pr-12 py-2 text-xs text-zinc-900 placeholder-zinc-400 focus:border-amber-400 focus:outline-none transition-all duration-300 font-accent tracking-wide"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 text-[9px] uppercase font-semibold tracking-widest text-zinc-400 hover:text-zinc-900 transition-colors font-accent"
              >
                Clear
              </button>
            )}
          </div>

          {/* Desktop Nav Links - Absolute Minimalism */}
          <nav id="desktop_nav" className="hidden sm:flex items-center space-x-2.5 shrink-0">
            
            {/* Explore Page Link */}
            <button 
              id="desktop_nav_home"
              onClick={() => handleNavClick('home')}
              className={`flex items-center space-x-1.5 px-4 py-2 rounded-full text-[10px] font-semibold uppercase tracking-[0.2em] transition-all duration-300 font-accent ${
                activePage === 'home' 
                  ? 'bg-zinc-900 text-white shadow-sm' 
                  : 'text-zinc-500 hover:text-zinc-900 hover:bg-zinc-50/50'
              }`}
            >
              <Compass className="h-3.5 w-3.5 stroke-[1.5]" />
              <span>Explore</span>
            </button>

            {/* Track Page Link */}
            <button 
              id="desktop_nav_tracking"
              onClick={() => handleNavClick('tracking')}
              className={`flex items-center space-x-1.5 px-4 py-2 rounded-full text-[10px] font-semibold uppercase tracking-[0.2em] transition-all duration-300 font-accent ${
                activePage === 'tracking' 
                  ? 'bg-zinc-900 text-white shadow-sm' 
                  : 'text-zinc-500 hover:text-zinc-900 hover:bg-zinc-50/50'
              }`}
            >
              <Package className="h-3.5 w-3.5 stroke-[1.5]" />
              <span>Track ({orders.length})</span>
            </button>

            {/* Cart Link with Badge */}
            <button 
              id="desktop_nav_cart"
              onClick={() => handleNavClick('cart')}
              className={`relative flex items-center space-x-1.5 px-4 py-2 rounded-full text-[10px] font-semibold uppercase tracking-[0.2em] transition-all duration-300 font-accent ${
                activePage === 'cart' 
                  ? 'bg-zinc-900 text-white shadow-sm' 
                  : 'text-zinc-500 hover:text-zinc-900 hover:bg-zinc-50/50'
              }`}
            >
              <ShoppingBag className="h-3.5 w-3.5 stroke-[1.5]" />
              <span>Bag</span>
              {cartItemsCount > 0 && (
                <span className="flex h-4 min-w-[16px] px-1 items-center justify-center rounded-full bg-amber-400 text-[8px] font-bold text-zinc-950 ml-0.5">
                  {cartItemsCount}
                </span>
              )}
            </button>

            {/* Admin trigger */}
            {currentUser?.role === 'admin' && (
              <button 
                id="desktop_nav_admin"
                onClick={() => handleNavClick('admin')}
                className={`flex items-center space-x-1.5 px-4 py-2 rounded-full text-[10px] font-semibold uppercase tracking-[0.2em] transition-all duration-300 font-accent ${
                  activePage === 'admin'
                    ? 'bg-zinc-900 text-white shadow-sm'
                    : 'text-zinc-500 hover:text-zinc-900 hover:bg-zinc-50/50'
                }`}
              >
                <Sliders className="h-3.5 w-3.5 stroke-[1.5]" />
                <span>Admin</span>
              </button>
            )}

            {/* Decorative divider */}
            <div className="h-4 w-px bg-zinc-200 mx-1"></div>

            {/* User Profile Dropdown Trigger */}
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
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-full border border-zinc-200/80 transition-all duration-300 cursor-pointer text-[10px] font-semibold uppercase tracking-[0.15em] font-accent ${
                  currentUser ? 'bg-zinc-50 hover:bg-zinc-100' : 'bg-zinc-900 text-white hover:bg-zinc-950 shadow-sm'
                }`}
              >
                {currentUser ? (
                  <>
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-amber-100 text-[8px] font-bold text-amber-900">{currentUser.name[0]}</span>
                    <span>Profile</span>
                    <ChevronDown className={`h-3 w-3 text-zinc-500 transition-transform ${showUserDropdown ? 'rotate-180' : ''}`} />
                  </>
                ) : (
                  <>
                    <User className="h-3.5 w-3.5 stroke-[1.5]" />
                    <span>Sign In</span>
                  </>
                )}
              </button>

              {/* Minimal Dropdown Panel */}
              <AnimatePresence>
                {showUserDropdown && currentUser && (
                  <motion.div 
                    id="user_dropdown" 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2.5 w-56 rounded-2xl border border-zinc-150 bg-white p-2 shadow-xl z-50 font-accent"
                  >
                    <div className="px-3.5 py-3 border-b border-zinc-100 mb-1.5">
                      <p className="text-[8px] font-semibold text-zinc-400 uppercase tracking-widest">Signed In As</p>
                      <p className="font-semibold text-xs text-zinc-900 truncate mt-0.5">{currentUser.name}</p>
                      <p className="text-[10px] text-zinc-500 truncate mt-0.5">{currentUser.email}</p>
                    </div>
                    
                    <button 
                      id="dropdown_profile"
                      onClick={() => handleNavClick('profile')}
                      className="flex w-full items-center space-x-2.5 rounded-xl px-3 py-2 text-left text-xs text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 transition-colors"
                    >
                      <User className="h-3.5 w-3.5 text-zinc-400" />
                      <span>My Profile</span>
                    </button>

                    <button 
                      id="dropdown_wishlist"
                      onClick={() => handleNavClick('wishlist')}
                      className="flex w-full items-center space-x-2.5 rounded-xl px-3 py-2 text-left text-xs text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 transition-colors"
                    >
                      <Heart className="h-3.5 w-3.5 text-zinc-400" />
                      <span>My Wishlist ({wishlist.length})</span>
                    </button>

                    <button 
                      id="dropdown_addresses"
                      onClick={() => handleNavClick('addresses')}
                      className="flex w-full items-center space-x-2.5 rounded-xl px-3 py-2 text-left text-xs text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 transition-colors"
                    >
                      <MapPin className="h-3.5 w-3.5 text-zinc-400" />
                      <span>My Addresses</span>
                    </button>

                    {currentUser.role === 'admin' && (
                      <button 
                        id="dropdown_admin"
                        onClick={() => handleNavClick('admin')}
                        className="flex w-full items-center space-x-2.5 rounded-xl px-3 py-2 text-left text-xs text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 transition-colors border-t border-zinc-50 mt-1"
                      >
                        <Sliders className="h-3.5 w-3.5 text-zinc-400" />
                        <span>Admin Panel</span>
                      </button>
                    )}

                    <div className="h-px bg-zinc-100 my-1"></div>

                    <button 
                      id="dropdown_logout"
                      onClick={() => {
                        logout();
                        setShowUserDropdown(false);
                      }}
                      className="flex w-full items-center space-x-2.5 rounded-xl px-3 py-2 text-left text-xs font-semibold text-red-600 hover:bg-red-50 transition-colors"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </nav>
        </div>
      </header>

      {/* 4. Translucent Sticky Bottom Mobile Nav (Nike/COS inspired) */}
      <nav id="mobile_bottom_nav" className="fixed bottom-0 left-0 right-0 z-40 border-t border-zinc-200/80 bg-white/95 backdrop-blur-md px-4 py-2 sm:hidden flex justify-around items-center text-zinc-900 pb-safe shadow-[0_-4px_16px_rgba(0,0,0,0.02)]">
        
        <button 
          id="mobile_nav_explore"
          onClick={() => handleNavClick('home')}
          className={`flex flex-col items-center space-y-1 py-1 px-3.5 transition-all duration-300 ${
            activePage === 'home' ? 'text-[#8C6A15] scale-105' : 'text-zinc-400 hover:text-zinc-700'
          }`}
        >
          <Compass className="h-5 w-5 stroke-[1.5]" />
          <span className="text-[9px] font-semibold tracking-wider uppercase font-accent">Explore</span>
        </button>

        <button 
          id="mobile_nav_wishlist"
          onClick={() => handleNavClick('wishlist')}
          className={`flex flex-col items-center space-y-1 py-1 px-3.5 transition-all duration-300 ${
            activePage === 'wishlist' ? 'text-[#8C6A15] scale-105' : 'text-zinc-400 hover:text-zinc-700'
          }`}
        >
          <div className="relative">
            <Heart className="h-5 w-5 stroke-[1.5]" />
            {wishlist.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#111827] text-[8px] font-bold text-white">
                {wishlist.length}
              </span>
            )}
          </div>
          <span className="text-[9px] font-semibold tracking-wider uppercase font-accent">Wishlist</span>
        </button>

        <button 
          id="mobile_nav_cart"
          onClick={() => handleNavClick('cart')}
          className={`relative flex flex-col items-center space-y-1 py-1 px-3.5 transition-all duration-300 ${
            activePage === 'cart' ? 'text-[#8C6A15] scale-105' : 'text-zinc-400 hover:text-zinc-700'
          }`}
        >
          <div className="relative">
            <ShoppingBag className="h-5 w-5 stroke-[1.5]" />
            {cartItemsCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-amber-400 text-[8px] font-bold text-zinc-950">
                {cartItemsCount}
              </span>
            )}
          </div>
          <span className="text-[9px] font-semibold tracking-wider uppercase font-accent">Bag</span>
        </button>

        {currentUser ? (
          <button 
            id="mobile_nav_profile"
            onClick={() => handleNavClick('profile')}
            className={`flex flex-col items-center space-y-1 py-1 px-3.5 transition-all duration-300 ${
              activePage === 'profile' ? 'text-[#8C6A15] scale-105' : 'text-zinc-400 hover:text-zinc-700'
            }`}
          >
            <User className="h-5 w-5 stroke-[1.5]" />
            <span className="text-[9px] font-semibold tracking-wider uppercase font-accent">Profile</span>
          </button>
        ) : (
          <button 
            id="mobile_nav_auth"
            onClick={() => handleNavClick('auth')}
            className={`flex flex-col items-center space-y-1 py-1 px-3.5 transition-all duration-300 ${
              activePage === 'auth' ? 'text-[#8C6A15] scale-105' : 'text-zinc-400 hover:text-zinc-700'
            }`}
          >
            <User className="h-5 w-5 stroke-[1.5]" />
            <span className="text-[9px] font-semibold tracking-wider uppercase font-accent">Sign In</span>
          </button>
        )}
      </nav>
    </>
  );
};
