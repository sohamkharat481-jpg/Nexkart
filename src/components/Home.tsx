import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { Product, CategoryItem } from '../types';
import { 
  Sparkles, Star, X, Check, ShoppingBag, Zap, Heart, Eye, ArrowRight, 
  Clock, ChevronRight, Sliders, ShieldCheck, Compass, HelpCircle, Flame, ArrowUpRight,
  Search
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Home: React.FC = () => {
  const { 
    products, 
    selectedProductId, 
    setSelectedProductId, 
    activePage, 
    setActivePage, 
    addToCart, 
    toggleWishlist, 
    isInWishlist,
    searchQuery,
    setSearchQuery
  } = useApp();

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('nexkart_recent_searches');
      return saved ? JSON.parse(saved) : ['Summer Linen', 'Retro Sneakers', 'Oversized Blazer'];
    } catch (e) {
      return ['Summer Linen', 'Retro Sneakers', 'Oversized Blazer'];
    }
  });

  const [searchDropdownOpen, setSearchDropdownOpen] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  // Manage click outside for search dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setSearchDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Manage recent searches
  const addRecentSearch = (term: string) => {
    const trimmed = term.trim();
    if (!trimmed) return;
    setRecentSearches(prev => {
      const filtered = prev.filter(item => item.toLowerCase() !== trimmed.toLowerCase());
      const updated = [trimmed, ...filtered].slice(0, 5);
      try {
        localStorage.setItem('nexkart_recent_searches', JSON.stringify(updated));
      } catch (err) {
        console.error('Error saving recent searches:', err);
      }
      return updated;
    });
  };

  const removeRecentSearch = (term: string) => {
    setRecentSearches(prev => {
      const updated = prev.filter(item => item !== term);
      try {
        localStorage.setItem('nexkart_recent_searches', JSON.stringify(updated));
      } catch (err) {
        console.error('Error removing recent search:', err);
      }
      return updated;
    });
  };

  const clearAllRecentSearches = () => {
    setRecentSearches([]);
    try {
      localStorage.removeItem('nexkart_recent_searches');
    } catch (err) {
      console.error('Error clearing recent searches:', err);
    }
  };

  // Local state for tracking quick-add loading and success feedbacks
  const [addingToCartId, setAddingToCartId] = useState<string | null>(null);
  const [addedFeedbackId, setAddedFeedbackId] = useState<string | null>(null);

  // Quick View states
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [quickViewSize, setQuickViewSize] = useState<string>('M');
  const [quickViewColor, setQuickViewColor] = useState<string>('Default');

  // Try & Buy Sandbox states
  const [tryOnSize, setTryOnSize] = useState('M');
  const [tryOnColor, setTryOnColor] = useState('Off-White');
  const [simulationActive, setSimulationActive] = useState(false);

  // Filter products based on selected category and search query
  const filteredProducts = products.filter(p => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const categories: CategoryItem[] = [
    { 
      name: 'All', 
      label: 'All Drops', 
      count: products.length,
      image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=300&auto=format&fit=crop'
    },
    { 
      name: 'Men', 
      label: 'Men', 
      count: products.filter(p => p.category === 'Men').length,
      image: 'https://images.unsplash.com/photo-1488161628813-04466f872be2?q=80&w=300&auto=format&fit=crop'
    },
    { 
      name: 'Women', 
      label: 'Women', 
      count: products.filter(p => p.category === 'Women').length,
      image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=300&auto=format&fit=crop'
    },
    { 
      name: 'Sneakers', 
      label: 'Sneakers', 
      count: products.filter(p => p.category === 'Sneakers').length,
      image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=300&auto=format&fit=crop'
    },
    { 
      name: 'Accessories', 
      label: 'Accessories', 
      count: products.filter(p => p.category === 'Accessories').length,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=300&auto=format&fit=crop'
    }
  ];

  const brands = [
    { name: 'AeroStride', description: 'Tech Athleticism' },
    { name: 'Lumiere', description: 'Sartorial Fluidity' },
    { name: 'Blank', description: 'Essential Organics' },
    { name: 'X-Volt', description: 'Cyber Streetwear' },
    { name: 'Apex', description: 'Architectural Horology' },
    { name: 'Out-Bound', description: 'Tactical Utility' }
  ];

  const handleProductClick = (productId: string) => {
    setSelectedProductId(productId);
    setActivePage('product');
  };

  const handleQuickAdd = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    if (addingToCartId || addedFeedbackId) return;

    setAddingToCartId(product.id);

    // Simulate high-speed dark-store checkout latency (e.g. 500ms)
    setTimeout(() => {
      const defaultSize = product.sizes[0] || 'M';
      const defaultColor = product.colors[0] || 'Default';
      addToCart(product, 1, defaultSize, defaultColor);
      setAddingToCartId(null);
      setAddedFeedbackId(product.id);

      setTimeout(() => {
        setAddedFeedbackId(null);
      }, 1500);
    }, 500);
  };

  const handleWishlistToggle = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <div id="home_view" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 pb-32">
      
      {/* 1. NEW EDITORIAL SPLIT HERO SECTION (COS / ZARA / NIKE inspired) */}
      <section id="hero_section" className="relative mb-20 overflow-hidden rounded-[32px] bg-[#FFFDF0] border border-amber-100 p-6 sm:p-12 lg:p-16 min-h-[560px] flex items-center shadow-[0_4px_30px_rgba(229,184,66,0.03)]">
        {/* Abstract structural grid line design */}
        <div className="absolute inset-0 bg-[radial-gradient(#e5b84212_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none z-0"></div>
        <div className="absolute top-0 right-0 h-96 w-96 bg-[radial-gradient(#e5b8421c_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none rounded-full blur-3xl z-0"></div>
        
        <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Block: Luxury Typography & Action Desk */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            <div className="flex flex-wrap items-center gap-2.5 mb-6">
              <span className="inline-flex items-center space-x-1.5 text-[9px] font-semibold uppercase tracking-[0.3em] text-[#8C6A15] bg-[#FFF4CC] border border-amber-200/50 px-3.5 py-1.5 rounded-full">
                <Sparkles className="h-3 w-3 text-[#8C6A15] stroke-[2]" />
                <span>NEXKART LUXURY COLLECTION</span>
              </span>
              <span className="inline-flex items-center space-x-1.5 text-[9px] font-semibold uppercase tracking-[0.15em] text-[#8C6A15] border border-amber-200 bg-[#FFFDF0] px-3.5 py-1.5 rounded-full">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse"></span>
                <span>TRY-ON PACKETS INCLUDED</span>
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extralight tracking-tight text-zinc-900 leading-[1.05] font-display">
              The <span className="italic font-normal text-amber-800">Summer</span> <br />
              <span className="font-semibold tracking-[0.05em] uppercase text-zinc-950">Curation</span>
            </h1>

            <p className="mt-6 text-sm sm:text-base text-zinc-500 leading-relaxed font-sans max-w-lg font-medium">
              Sartorial precision meets metropolis velocity. Curated design house collections delivered to your coordinate in under 60 minutes. Order multiple sizes, sample instantly at your mirror, keep only your perfect fit.
            </p>
            
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <button 
                id="hero_cta_shop"
                onClick={() => {
                  const element = document.getElementById('products_catalog');
                  element?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group flex h-14 items-center justify-center space-x-3 rounded-full bg-zinc-900 text-white-forced px-8 py-4 text-xs font-semibold uppercase tracking-widest hover:bg-black transition-all shadow-md cursor-pointer border border-zinc-900"
              >
                <span>Shop the drop</span>
                <ArrowRight className="h-4 w-4 stroke-[2] transition-transform group-hover:translate-x-1" />
              </button>
              <button 
                id="hero_cta_try"
                onClick={() => {
                  const element = document.getElementById('try_buy_section');
                  element?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="flex h-14 items-center justify-center rounded-full border border-zinc-200 bg-white hover:bg-zinc-50 px-8 py-4 text-xs font-semibold uppercase tracking-widest text-zinc-900 transition-all cursor-pointer shadow-sm"
              >
                Explore Try &amp; Buy
              </button>
            </div>
          </div>

          {/* Right Block: Asymmetric Editorial Collage with Transit Simulation Overlay */}
          <div className="lg:col-span-5 relative h-full min-h-[380px] lg:min-h-[480px] rounded-[2rem] overflow-hidden border border-amber-100 bg-zinc-50 flex items-center justify-center group shadow-lg">
            {/* High-fashion image background */}
            <img 
              src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=1200&auto=format&fit=crop" 
              alt="Luxury fashion drop" 
              className="absolute inset-0 w-full h-full object-cover object-center scale-100 group-hover:scale-[1.03] transition-transform duration-[4s] ease-out pointer-events-none"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/60 via-zinc-900/10 to-transparent"></div>

            {/* Float badge */}
            <div className="absolute top-5 right-5 flex items-center space-x-2 rounded-full bg-white/95 backdrop-blur-sm text-zinc-900 px-4 py-2 text-[9px] font-semibold uppercase tracking-widest border border-amber-100 shadow-md">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping"></span>
              <span className="h-2 w-2 rounded-full bg-emerald-500 absolute left-4"></span>
              <span className="text-zinc-800 font-accent">⚡ DISPATCH HUB ACTIVE</span>
            </div>

            {/* Redesigned interactive simulated delivery map panel */}
            <div className="absolute bottom-5 inset-x-5 bg-white/95 backdrop-blur-md rounded-2xl p-4.5 border border-zinc-150/40 shadow-xl z-20 font-accent">
              <div className="flex justify-between items-center mb-3">
                <div>
                  <span className="text-[8px] font-bold uppercase tracking-widest text-zinc-400">RAPID LOGISTICS ENGINE</span>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-950 mt-0.5">Metropolitan Courier</h3>
                </div>
                <span className="bg-amber-100 border border-amber-200 text-amber-900 text-[8px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-widest">
                  Arriving in 14m
                </span>
              </div>
              
              <div className="flex items-center gap-3 bg-zinc-50 p-2.5 rounded-xl border border-zinc-100">
                <div className="relative flex h-3 w-3 items-center justify-center">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
                </div>
                <div className="text-left flex-1">
                  <p className="text-[10px] font-bold text-zinc-900 leading-none">Rider at Square Central</p>
                  <p className="text-[8px] text-zinc-400 mt-1">Carrying adjacent size duplicates</p>
                </div>
                <span className="text-[9px] font-mono text-zinc-500">1.8 miles away</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. REBUILT CATEGORIES SECTION - Horizontal Circles layout (Apple / Nike styled) */}
      <section id="categories_section" className="mb-20">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 border-b border-zinc-100 pb-6">
          <div>
            <span className="inline-flex items-center text-[9px] font-semibold uppercase tracking-[0.25em] text-[#8C6A15] bg-[#FFF4CC] px-2.5 py-1 rounded-md border border-amber-150/30 mb-2 font-accent">
              The Wardrobe Indices
            </span>
            <h2 className="text-3xl sm:text-4xl font-light tracking-wide text-zinc-950 font-display">
              Filter by <span className="italic font-normal text-amber-800 font-display">Silhouette</span>
            </h2>
            <p className="text-xs text-zinc-400 mt-1 font-sans font-medium">Select a category below to curate your metropolitan trial packet</p>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            {/* Elegant Search Desk */}
            <div ref={searchContainerRef} className="relative w-full md:w-96 group font-accent">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-400 group-focus-within:text-[#8C6A15] transition-colors" />
              <input 
                id="home_search_input"
                type="text"
                placeholder="Search premium apparel, collections..."
                value={searchQuery}
                onFocus={() => setSearchDropdownOpen(true)}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    addRecentSearch(searchQuery);
                    setSearchDropdownOpen(false);
                    (e.target as HTMLInputElement).blur();
                  }
                }}
                className="w-full rounded-full border border-zinc-200/80 bg-white hover:border-zinc-300 focus:border-amber-400 pl-10 pr-12 py-3 text-xs text-zinc-900 placeholder-zinc-450 focus:outline-none transition-all shadow-sm font-medium"
              />
              {searchQuery && (
                <button 
                  id="clear_search_btn"
                  onClick={() => {
                    setSearchQuery('');
                    setSearchDropdownOpen(false);
                  }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[9px] uppercase font-bold text-zinc-900 hover:text-amber-800 transition-colors cursor-pointer tracking-widest"
                >
                  Clear
                </button>
              )}

              {/* Recent searches dropdown menu */}
              {searchDropdownOpen && (
                <motion.div
                  id="search_dropdown_menu"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute right-0 top-full mt-2.5 w-full sm:w-[420px] bg-white border border-zinc-200 rounded-3xl shadow-2xl z-50 p-5 text-left flex flex-col gap-4 max-w-[calc(100vw-2rem)]"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2.5 border-b border-zinc-50 pb-2">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-zinc-400" /> Recent Inquiries
                      </span>
                      {recentSearches.length > 0 && (
                        <button 
                          id="clear_all_searches"
                          onClick={clearAllRecentSearches}
                          className="text-[9px] uppercase font-bold text-zinc-400 hover:text-zinc-950 tracking-wider"
                        >
                          Clear All
                        </button>
                      )}
                    </div>

                    {recentSearches.length === 0 ? (
                      <p className="text-[11px] text-zinc-400 font-sans italic py-1">No recent searches</p>
                    ) : (
                      <div className="flex flex-wrap gap-2">
                        {recentSearches.map((term, idx) => (
                          <div 
                            key={idx} 
                            className="inline-flex items-center rounded-full bg-zinc-50 border border-zinc-100 hover:border-zinc-300 py-1 pl-3 pr-1.5 text-xs text-zinc-800 transition-all font-medium"
                          >
                            <span 
                              className="cursor-pointer"
                              onClick={() => {
                                setSearchQuery(term);
                                setSearchDropdownOpen(false);
                              }}
                            >
                              {term}
                            </span>
                            <button 
                              onClick={() => removeRecentSearch(term)}
                              className="ml-1.5 h-4.5 w-4.5 rounded-full hover:bg-zinc-200 flex items-center justify-center text-zinc-455 hover:text-zinc-950"
                            >
                              <X className="h-2.5 w-2.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="border-t border-zinc-100 pt-3">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5 mb-2.5">
                      <Flame className="h-3.5 w-3.5 text-[#8C6A15]" /> Trending Searches
                    </span>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      {['Linen Shirt', 'Oversized Blazer', 'Minimalist Watch', 'Premium Suede'].map((term) => (
                        <button
                          key={term}
                          onClick={() => {
                            setSearchQuery(term);
                            addRecentSearch(term);
                            setSearchDropdownOpen(false);
                          }}
                          className="flex items-center justify-between p-2 rounded-xl border border-zinc-50 hover:border-amber-200 hover:bg-[#FFFDF0] transition-all text-left"
                        >
                          <span className="font-medium text-zinc-850 truncate">{term}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-zinc-300 shrink-0" />
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>

        {/* Circular / Rounded category filters */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.name;
            return (
              <div 
                id={`category_card_${cat.name}`}
                key={cat.name}
                onClick={() => setSelectedCategory(cat.name)}
                className={`group cursor-pointer rounded-2xl p-4.5 border flex items-center space-x-3.5 transition-all duration-300 ${
                  isSelected 
                    ? 'bg-[#FFFDF0] border-amber-300 shadow-sm' 
                    : 'bg-white border-zinc-150/60 hover:border-zinc-300 hover:shadow-sm'
                }`}
              >
                {/* Image circle */}
                <div className="h-12 w-12 rounded-full overflow-hidden shrink-0 border border-zinc-100 relative shadow-sm">
                  <img 
                    src={cat.image} 
                    alt={cat.label} 
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  {isSelected && (
                    <div className="absolute inset-0 bg-[#8C6A15]/10 flex items-center justify-center">
                      <Check className="h-3.5 w-3.5 text-[#8C6A15] stroke-[3]" />
                    </div>
                  )}
                </div>

                <div className="text-left truncate">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-950 font-accent">{cat.label}</h4>
                  <p className="text-[10px] text-zinc-400 mt-0.5 font-semibold font-sans">{cat.count} Silhouettes</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. REBUILT PRODUCT CATALOG - COS / Zara minimalist card style */}
      <section id="products_catalog" className="mb-24 scroll-mt-24">
        
        <div className="flex items-center justify-between mb-8 border-b border-zinc-100 pb-4">
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-400 font-accent">
            Displaying {filteredProducts.length} sartorial pieces
          </span>
          {selectedCategory !== 'All' && (
            <button 
              onClick={() => setSelectedCategory('All')}
              className="text-[10px] uppercase font-bold text-amber-800 hover:text-amber-950 underline font-accent"
            >
              Reset Filters
            </button>
          )}
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-24 rounded-3xl border border-dashed border-zinc-200 bg-zinc-50/50 p-8">
            <ShoppingBag className="h-10 w-10 text-zinc-300 mx-auto mb-4" />
            <h3 className="text-base font-bold uppercase text-zinc-800 tracking-wider">No silhouettes matching requirements</h3>
            <p className="text-xs text-zinc-400 font-sans mt-2">Try adjusting your search criteria or resetting silhouette filters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => {
              const inWishlist = isInWishlist(product.id);
              return (
                <motion.div
                  layout
                  id={`product_card_${product.id}`}
                  key={product.id}
                  onClick={() => handleProductClick(product.id)}
                  className="group cursor-pointer flex flex-col justify-between relative bg-white rounded-[24px] p-4.5 border border-zinc-150/70 hover:border-amber-200 transition-all duration-300 h-[530px]"
                >
                  {/* Portrait Image Container with high rounded corners */}
                  <div className="relative overflow-hidden rounded-[18px] bg-zinc-50 h-[340px] shrink-0 border border-zinc-100 shadow-sm">
                    {/* Main cover image */}
                    <img 
                      referrerPolicy="no-referrer"
                      src={product.image} 
                      alt={product.name}
                      className="h-full w-full object-cover group-hover:scale-[1.04] transition-transform duration-700 ease-out" 
                    />
                    
                    {/* Floating elegant discount badge */}
                    {product.originalPrice && (
                      <div className="absolute top-3.5 left-3.5 z-10 flex items-center rounded-full bg-[#FFF4CC] text-[#8C6A15] font-accent px-2.5 py-1 text-[9px] font-bold tracking-widest uppercase border border-amber-200 shadow-sm">
                        -{Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
                      </div>
                    )}

                    {/* Wishlist Heart Button */}
                    <button
                      id={`wishlist_btn_${product.id}`}
                      onClick={(e) => handleWishlistToggle(e, product)}
                      className="absolute top-3.5 right-3.5 z-20 flex h-9.5 w-9.5 items-center justify-center rounded-full bg-white text-zinc-400 shadow-md hover:scale-105 active:scale-95 transition-all border border-zinc-200/50 cursor-pointer"
                    >
                      <Heart className={`h-4 w-4 transition-colors ${
                        inWishlist ? 'text-red-500 fill-red-500 stroke-[1.8]' : 'text-zinc-400 hover:text-red-500'
                      }`} />
                    </button>

                    {/* Quick View Eye Overlay */}
                    <div className="absolute inset-0 bg-zinc-950/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
                      <button
                        id={`quick_view_btn_${product.id}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          setQuickViewProduct(product);
                          setQuickViewSize(product.sizes[0] || 'M');
                          setQuickViewColor(product.colors[0] || 'Default');
                        }}
                        className="h-11 w-11 rounded-full bg-white text-zinc-950 shadow-xl flex items-center justify-center hover:bg-zinc-900 hover:text-white transition-all scale-90 group-hover:scale-100 duration-300 cursor-pointer border border-zinc-200/50"
                        title="Quick View"
                      >
                        <Eye className="h-4.5 w-4.5 stroke-[1.5]" />
                      </button>
                    </div>

                    {/* Dispatch ETA overlay */}
                    <div className="absolute bottom-3.5 left-3.5 flex items-center space-x-1.5 rounded-full bg-zinc-900/80 backdrop-blur-sm px-2.5 py-1 text-[8px] font-semibold text-white tracking-widest uppercase z-10 font-accent border border-white/10">
                      <Zap className="h-2.5 w-2.5 text-amber-400 fill-amber-400 stroke-[2]" />
                      <span>{product.deliveryEtaMinutes} MIN EXPRESS</span>
                    </div>

                    {/* Trending label */}
                    {product.isTrending && (
                      <span className="absolute bottom-3.5 right-3.5 rounded-full bg-amber-400 text-zinc-950 border border-amber-500/20 px-2.5 py-1 text-[8px] font-bold tracking-widest uppercase shadow-sm z-10 font-accent">
                        HOT DROP
                      </span>
                    )}
                  </div>

                  {/* Product Copy Block */}
                  <div className="flex-1 flex flex-col justify-between mt-4">
                    <div>
                      <div className="flex items-center justify-between">
                        <p className="text-[9px] font-bold tracking-[0.25em] text-zinc-400 uppercase leading-none font-accent">{product.brand}</p>
                        <div className="flex items-center gap-1 text-[10px] text-zinc-800 font-bold bg-[#FFFDF0] px-2 py-0.5 rounded-full border border-amber-100 font-accent">
                          <Star className="h-3 w-3 text-amber-500 fill-amber-500" />
                          <span>{product.rating.toFixed(1)}</span>
                        </div>
                      </div>
                      <h3 className="mt-2 text-sm font-extrabold tracking-wide text-zinc-900 line-clamp-1 leading-tight uppercase font-accent">
                        {product.name}
                      </h3>
                    </div>

                    <div>
                      {/* Price container */}
                      <div className="mt-2.5 flex items-baseline gap-2 font-accent">
                        <span className="text-base font-extrabold text-zinc-950">${product.price}</span>
                        {product.originalPrice && (
                          <span className="text-xs text-zinc-400 line-through font-semibold">${product.originalPrice}</span>
                        )}
                      </div>
                      
                      {/* Standard Luxury Quick Add Trigger */}
                      <div className="mt-3.5">
                        <button
                          id={`quick_add_btn_${product.id}`}
                          onClick={(e) => handleQuickAdd(e, product)}
                          disabled={addingToCartId === product.id}
                          className={`w-full rounded-full py-3 px-5 text-[9px] font-bold tracking-[0.2em] uppercase transition-all duration-300 flex items-center justify-center space-x-1.5 cursor-pointer relative shadow-sm ${
                            addingToCartId === product.id
                              ? 'bg-zinc-100 text-zinc-400 cursor-not-allowed border border-zinc-200'
                              : addedFeedbackId === product.id
                              ? 'bg-zinc-900 text-white border border-zinc-900'
                              : 'bg-zinc-950 hover:bg-black text-white text-white-forced border border-zinc-950'
                          }`}
                        >
                          {addingToCartId === product.id ? (
                            <div className="flex items-center space-x-1.5">
                              <svg className="animate-spin h-3.5 w-3.5 text-zinc-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                              </svg>
                              <span>Adding...</span>
                            </div>
                          ) : addedFeedbackId === product.id ? (
                            <motion.span 
                              initial={{ scale: 0.8, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              className="flex items-center space-x-1.5 font-bold"
                            >
                              <Check className="h-3.5 w-3.5 stroke-[3] text-amber-400" />
                              <span className="text-amber-400">Added to Bag</span>
                            </motion.span>
                          ) : (
                            <span className="flex items-center gap-1.5">
                              <ShoppingBag className="h-3.5 w-3.5" />
                              <span>Add to Bag</span>
                            </span>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </section>

      {/* 4. DESIGN HOUSES & COLLABORATORS LIST */}
      <section id="brands_section" className="mb-20 border-t border-b border-zinc-100 py-12">
        <h2 className="text-center text-[10px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-[#8C6A15] mb-10 font-accent">
          Curated Design Houses & Collaborators
        </h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {brands.map((brand, idx) => (
            <div 
              id={`brand_logo_${idx}`}
              key={brand.name} 
              className="flex flex-col items-center justify-center border border-zinc-150/60 rounded-2xl p-6 bg-zinc-50/50 hover:bg-[#FFFDF0] hover:border-amber-200 transition-all text-center group cursor-default shadow-sm"
            >
              <span className="text-xs font-bold tracking-[0.15em] text-zinc-950 uppercase group-hover:text-[#8C6A15] transition-colors">{brand.name}</span>
              <span className="text-[10px] text-zinc-400 tracking-wider mt-1.5">{brand.description}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 5. PREMIUM TRY & BUY EXPERIENTIAL BLOCK */}
      <section id="try_buy_section" className="scroll-mt-24">
        <div className="rounded-[2.5rem] border border-amber-100 bg-[#FFFDF0] p-6 sm:p-12 shadow-[0_4px_30px_rgba(229,184,66,0.02)]">
          <div className="grid gap-12 lg:grid-cols-12 items-center">
            
            {/* Left Block copy */}
            <div className="lg:col-span-7 text-left">
              <span className="inline-flex items-center space-x-1.5 rounded-full bg-[#FFF4CC] border border-amber-200 px-3.5 py-1.5 text-[9px] font-semibold tracking-widest uppercase text-[#8C6A15] mb-6 font-accent">
                <Sparkles className="h-3.5 w-3.5" />
                <span>NEXKART PLATINUM COURIER</span>
              </span>
              <h2 className="text-3xl sm:text-5xl font-light tracking-wide text-zinc-900 leading-tight font-display">
                Zero Friction. <span className="italic font-normal text-amber-800">Prismatic Fit.</span>
              </h2>
              <p className="mt-6 text-sm text-zinc-500 leading-relaxed font-sans font-medium">
                Unsure about sizing in high-end garments? NEXKART solves this completely. Add preferred designs to your shopping bag, select the <strong className="text-zinc-900 uppercase">Try &amp; Buy</strong> service at checkout, and our delivery specialist will fetch adjacent sizes of each piece directly to your door in 60 minutes. Verify the fit in your mirrors, hand back what you reject, and transact only for what you keep.
              </p>

              {/* Perks list */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 font-accent">
                <div className="flex items-start space-x-3">
                  <div className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#FFF4CC] border border-amber-200 text-amber-800 shrink-0">
                    <Check className="h-3 w-3 stroke-[2.5]" />
                  </div>
                  <div>
                    <h4 className="text-[11px] font-bold text-zinc-900 uppercase tracking-wide">Multi-Sizing Duplicates</h4>
                    <p className="text-[10px] text-zinc-400 mt-1 leading-relaxed">We load neighboring sizes automatically.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#FFF4CC] border border-amber-200 text-amber-800 shrink-0">
                    <Check className="h-3 w-3 stroke-[2.5]" />
                  </div>
                  <div>
                    <h4 className="text-[11px] font-bold text-zinc-900 uppercase tracking-wide">10-Min Trial Window</h4>
                    <p className="text-[10px] text-zinc-400 mt-1 leading-relaxed">The carrier pauses while you evaluate your mirror.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#FFF4CC] border border-amber-200 text-amber-800 shrink-0">
                    <Check className="h-3 w-3 stroke-[2.5]" />
                  </div>
                  <div>
                    <h4 className="text-[11px] font-bold text-zinc-900 uppercase tracking-wide">Instant Settlement</h4>
                    <p className="text-[10px] text-zinc-400 mt-1 leading-relaxed">Swipe or transact instantly on-the-spot for accepted pieces.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right block: Simulator */}
            <div className="lg:col-span-5 border border-amber-100 rounded-[2rem] bg-white p-6 sm:p-8 relative overflow-hidden shadow-md">
              <div className="absolute top-0 right-0 h-32 w-32 bg-amber-400/5 blur-2xl rounded-full"></div>
              
              <div className="flex justify-between items-center mb-6 font-accent">
                <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest">Fit Simulator</span>
                <span className="text-[9px] font-bold bg-[#FFF4CC] text-amber-900 border border-amber-200 px-2.5 py-1 rounded-full uppercase tracking-widest">
                  Live Sandbox
                </span>
              </div>

              <div className="border border-zinc-100 rounded-2xl bg-zinc-50 p-5 text-center mb-5 min-h-[160px] flex flex-col justify-between items-center shadow-inner font-accent">
                {simulationActive ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center h-full py-4"
                  >
                    <div className="h-10 w-10 bg-zinc-950 text-white rounded-full flex items-center justify-center mb-3 shadow-md animate-bounce">
                      <Check className="h-4.5 w-4.5 text-amber-400 stroke-[3]" />
                    </div>
                    <p className="text-xs font-bold text-zinc-900 uppercase tracking-wider">Alternates Locked!</p>
                    <p className="text-[10px] text-zinc-450 mt-1.5">Queued Size {tryOnSize} and Color {tryOnColor} with metropolitan dispatch duplicates.</p>
                  </motion.div>
                ) : (
                  <>
                    <p className="text-[11px] text-zinc-500 font-medium leading-relaxed">Choose preferred baseline size and colorway to inspect your dispatch alternate packet:</p>
                    
                    {/* Size selectors */}
                    <div className="flex justify-center space-x-2 my-4">
                      {['S', 'M', 'L', 'XL'].map(s => (
                        <button 
                          id={`simulator_size_${s}`}
                          key={s}
                          onClick={() => setTryOnSize(s)}
                          className={`h-8 w-8 rounded-lg text-[10px] font-extrabold cursor-pointer transition-all ${
                            tryOnSize === s 
                              ? 'bg-zinc-950 text-white shadow' 
                              : 'bg-white border border-zinc-200 text-zinc-500 hover:border-zinc-450'
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>

                    {/* Color selectors */}
                    <div className="flex justify-center space-x-2">
                      {['Off-White', 'Deep Charcoal', 'Acid Yellow'].map(col => (
                        <button 
                          id={`simulator_color_${col}`}
                          key={col}
                          onClick={() => setTryOnColor(col)}
                          className={`px-3 py-1.5 rounded-lg text-[10px] font-bold border cursor-pointer transition-all ${
                            tryOnColor === col 
                              ? 'bg-zinc-950 border-zinc-950 text-white shadow' 
                              : 'bg-white border-zinc-200 text-zinc-450 hover:border-zinc-400'
                          }`}
                        >
                          {col}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* Simulator Action Button */}
              <button
                id="simulator_run_action"
                onClick={() => {
                  setSimulationActive(true);
                  setTimeout(() => setSimulationActive(false), 3000);
                }}
                className="w-full flex items-center justify-center space-x-2 rounded-xl bg-zinc-950 hover:bg-black px-5 py-4 text-[10px] font-bold uppercase tracking-widest text-white hover:text-white transition-colors cursor-pointer text-white-forced shadow-md font-accent border border-zinc-950"
              >
                <span>Add Alternates to Queue</span>
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* QUICK VIEW LIGHTBOX DIALOG */}
      <AnimatePresence>
        {quickViewProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/40 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="bg-white rounded-[24px] max-w-3xl w-full overflow-hidden shadow-2xl border border-zinc-150/60 relative"
            >
              {/* Close Button */}
              <button
                onClick={() => setQuickViewProduct(null)}
                className="absolute top-4 right-4 z-10 h-8.5 w-8.5 rounded-full bg-zinc-100 hover:bg-zinc-200 text-zinc-500 hover:text-zinc-900 transition-colors flex items-center justify-center cursor-pointer"
              >
                <X className="h-4 w-4 stroke-[1.5]" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2">
                {/* Image panel */}
                <div className="relative bg-zinc-50 aspect-[3/4] md:aspect-auto md:h-[520px]">
                  <img
                    referrerPolicy="no-referrer"
                    src={quickViewProduct.image}
                    alt={quickViewProduct.name}
                    className="w-full h-full object-cover"
                  />
                  {quickViewProduct.originalPrice && (
                    <div className="absolute top-4 left-4 rounded-full bg-[#FFF4CC] border border-amber-200 text-[#8C6A15] px-2.5 py-1 text-[9px] font-bold tracking-widest uppercase shadow-sm">
                      -{Math.round((1 - quickViewProduct.price / quickViewProduct.originalPrice) * 100)}% OFF
                    </div>
                  )}
                </div>

                {/* Info side */}
                <div className="p-6 sm:p-8 flex flex-col justify-between h-full md:h-[520px] overflow-y-auto">
                  <div>
                    <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-zinc-400 block font-accent">
                      {quickViewProduct.brand}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-zinc-950 mt-1 uppercase leading-snug font-accent">
                      {quickViewProduct.name}
                    </h3>

                    {/* Rating & reviews */}
                    <div className="flex items-center gap-2 mt-2 font-accent">
                      <div className="flex items-center gap-1 text-[11px] text-zinc-800 font-bold bg-[#FFFDF0] px-2 py-0.5 rounded-full border border-amber-100">
                        <Star className="h-3 w-3 text-amber-500 fill-amber-500" />
                        <span>{quickViewProduct.rating.toFixed(1)}</span>
                      </div>
                      <span className="text-zinc-400 text-[10px] font-semibold">({quickViewProduct.reviewsCount} verified reviews)</span>
                    </div>

                    {/* Pricing */}
                    <div className="mt-4 flex items-baseline gap-2 font-accent">
                      <span className="text-2xl font-extrabold text-zinc-950">${quickViewProduct.price}</span>
                      {quickViewProduct.originalPrice && (
                        <span className="text-sm text-zinc-400 line-through font-semibold">${quickViewProduct.originalPrice}</span>
                      )}
                    </div>

                    <p className="text-xs text-zinc-500 font-sans leading-relaxed mt-4 font-medium">
                      {quickViewProduct.description}
                    </p>

                    <div className="mt-6 space-y-4 font-accent">
                      {/* Size Selector */}
                      {quickViewProduct.sizes && quickViewProduct.sizes.length > 0 && (
                        <div>
                          <span className="text-[9px] font-bold uppercase tracking-wider text-zinc-400 block mb-2">Select Size</span>
                          <div className="flex flex-wrap gap-2">
                            {quickViewProduct.sizes.map((sz) => (
                              <button
                                key={sz}
                                onClick={() => setQuickViewSize(sz)}
                                className={`h-9 min-w-9 px-3 rounded-lg text-xs font-bold cursor-pointer transition-all border ${
                                  quickViewSize === sz
                                    ? 'bg-zinc-950 border-zinc-950 text-white shadow'
                                    : 'bg-white border-zinc-200 text-zinc-700 hover:border-zinc-400'
                                }`}
                              >
                                {sz}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Color Selector */}
                      {quickViewProduct.colors && quickViewProduct.colors.length > 0 && (
                        <div>
                          <span className="text-[9px] font-bold uppercase tracking-wider text-zinc-400 block mb-2">Select Color</span>
                          <div className="flex flex-wrap gap-2">
                            {quickViewProduct.colors.map((col) => (
                              <button
                                key={col}
                                onClick={() => setQuickViewColor(col)}
                                className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-all border ${
                                  quickViewColor === col
                                    ? 'bg-zinc-950 border-zinc-950 text-white shadow'
                                    : 'bg-white border-zinc-200 text-zinc-650 hover:border-zinc-400'
                                }`}
                              >
                                {col}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Add to Cart button */}
                  <div className="mt-8">
                    <motion.button
                      whileTap={{ scale: 0.97 }}
                      onClick={() => {
                        if (!quickViewProduct) return;
                        if (addingToCartId || addedFeedbackId) return;
                        setAddingToCartId(quickViewProduct.id);
                        setTimeout(() => {
                          addToCart(quickViewProduct, 1, quickViewSize || 'M', quickViewColor || 'Default');
                          setAddingToCartId(null);
                          setAddedFeedbackId(quickViewProduct.id);
                          setTimeout(() => {
                            setAddedFeedbackId(null);
                          }, 1500);
                        }, 500);
                      }}
                      disabled={addingToCartId === quickViewProduct.id}
                      className={`w-full rounded-full py-4 px-6 text-[10px] font-bold tracking-widest uppercase transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer shadow-md ${
                        addingToCartId === quickViewProduct.id
                          ? 'bg-zinc-100 text-zinc-400 cursor-not-allowed border border-zinc-200'
                          : addedFeedbackId === quickViewProduct.id
                          ? 'bg-zinc-900 text-white border border-zinc-900'
                          : 'bg-zinc-950 hover:bg-black text-white text-white-forced border border-zinc-950'
                      }`}
                    >
                      {addingToCartId === quickViewProduct.id ? (
                        <div className="flex items-center space-x-1.5">
                          <svg className="animate-spin h-3.5 w-3.5 text-zinc-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          <span>Adding to Bag...</span>
                        </div>
                      ) : addedFeedbackId === quickViewProduct.id ? (
                        <motion.span
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          className="flex items-center space-x-1.5 font-bold"
                        >
                          <Check className="h-3.5 w-3.5 stroke-[3] text-amber-400" />
                          <span className="text-amber-400">Added to Bag</span>
                        </motion.span>
                      ) : (
                        <span className="flex items-center gap-1.5">
                          <ShoppingBag className="h-4 w-4" />
                          <span>Add to Bag</span>
                        </span>
                      )}
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
