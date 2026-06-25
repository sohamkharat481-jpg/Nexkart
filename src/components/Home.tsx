import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Product, CategoryType } from '../types';
import { Star, Zap, ShieldCheck, RefreshCw, Layers, Sparkles, Check, ArrowRight, Search } from 'lucide-react';
import { motion } from 'motion/react';

export const Home: React.FC = () => {
  const { products, setActivePage, setSelectedProductId, addToCart } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<CategoryType | 'All'>('All');
  const [tryOnSize, setTryOnSize] = useState<string>('M');
  const [tryOnColor, setTryOnColor] = useState<string>('Off-White');
  const [simulationActive, setSimulationActive] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Local state for tracking quick-add loading and success feedbacks
  const [addingToCartId, setAddingToCartId] = useState<string | null>(null);
  const [addedFeedbackId, setAddedFeedbackId] = useState<string | null>(null);

  // Filter products based on selected category and search query
  const filteredProducts = products.filter(p => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const categories: { name: CategoryType | 'All'; label: string; count: number }[] = [
    { name: 'All', label: 'All Drops', count: products.length },
    { name: 'Men', label: 'Men', count: products.filter(p => p.category === 'Men').length },
    { name: 'Women', label: 'Women', count: products.filter(p => p.category === 'Women').length },
    { name: 'Sneakers', label: 'Sneakers', count: products.filter(p => p.category === 'Sneakers').length },
    { name: 'Accessories', label: 'Accessories', count: products.filter(p => p.category === 'Accessories').length }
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

  return (
    <div id="home_view" className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 pb-24 text-white">
      
      {/* 1. Hero Banner: Fashion Delivered in 60 Minutes */}
      <section id="hero_section" className="relative mb-12 overflow-hidden rounded-3xl bg-zinc-900 border border-zinc-800 p-6 sm:p-12 lg:p-16">
        {/* Subtle grid background accent */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808010_1px,transparent_1px),linear-gradient(to_bottom,#80808010_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        
        {/* Glowing badge */}
        <div className="absolute top-4 right-4 sm:top-6 sm:right-6 flex items-center space-x-1.5 rounded bg-bento-accent px-3 py-1.5 text-[10px] font-black tracking-widest uppercase text-black z-20">
          <Zap className="h-3.5 w-3.5 text-black fill-black animate-pulse" />
          <span>Hyper-Delivery Active</span>
        </div>

        <div className="relative z-10 max-w-xl">
          <span className="inline-block text-[10px] font-black tracking-widest uppercase text-zinc-400 mb-4 bg-zinc-850 px-3 py-1 rounded border border-zinc-800">
            Next-Gen Fashion drop
          </span>
          <h1 className="text-4xl font-black leading-tight italic sm:text-5xl lg:text-6xl text-white uppercase">
            FASHION<br />DELIVERED IN<br /><span className="text-bento-accent">60 MINUTES.</span>
          </h1>
          <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed font-sans font-medium">
            The ultimate quick-commerce experience for Gen-Z style. Curated drops from premier design houses delivered directly to your doorstep in under an hour. Buy, try, or swap instantly.
          </p>
          
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <button 
              id="hero_cta_shop"
              onClick={() => {
                const element = document.getElementById('products_catalog');
                element?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="flex items-center justify-center space-x-2 rounded-full bg-white px-8 py-4 text-xs font-black uppercase tracking-widest text-black hover:scale-105 transition-transform cursor-pointer"
            >
              <span>Shop the Drop</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button 
              id="hero_cta_try"
              onClick={() => {
                const element = document.getElementById('try_buy_section');
                element?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="rounded-full border border-zinc-800 bg-zinc-950/60 px-8 py-4 text-xs font-black uppercase tracking-widest text-zinc-300 hover:border-bento-accent hover:text-white transition-colors cursor-pointer"
            >
              Try & Buy Perks
            </button>
          </div>
        </div>

        {/* Floating live tracking panel - Bento Style */}
        <div className="hidden lg:block absolute right-12 top-1/2 -translate-y-1/2 w-80 bg-bento-accent rounded-3xl p-6 text-black border border-bento-accent shadow-2xl">
          <div className="flex justify-between items-start mb-6">
            <h3 className="text-lg font-black uppercase italic leading-none text-black">Live<br />Tracking</h3>
            <span className="bg-black text-bento-accent text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider">Arriving in 14m</span>
          </div>
          <div className="space-y-4">
            <div className="flex items-center gap-4 bg-black/5 p-3 rounded-2xl">
              <div className="w-2 h-2 rounded-full bg-black animate-pulse"></div>
              <div>
                <p className="text-xs font-bold">Package Picked Up</p>
                <p className="text-[10px] opacity-60">Madison Square Hub</p>
              </div>
            </div>
            <div className="h-10 border-l-2 border-black/10 ml-4 flex flex-col justify-between py-1">
              <div className="w-1 h-1 rounded-full bg-black/30"></div>
              <div className="w-1 h-1 rounded-full bg-black/30"></div>
            </div>
            <div className="flex items-center gap-4 opacity-45">
              <div className="w-2 h-2 rounded-full bg-black/40"></div>
              <p className="text-xs font-bold">Out for Delivery</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Search & Categories chips */}
      <section id="categories_section" className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl font-bold tracking-tight uppercase sm:text-2xl italic">
              Filter by Category
            </h2>
            <p className="text-xs text-zinc-500 mt-0.5">Explore rapid-dispatch premium drops</p>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            {/* High-end glassmorphism search input */}
            <div className="relative w-full md:w-72">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
              <input 
                id="home_search_input"
                type="text"
                placeholder="Search drops, brands, aesthetics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-full border border-zinc-850 bg-zinc-950/70 pl-10 pr-12 py-2.5 text-xs text-white placeholder-zinc-500 focus:border-bento-accent focus:outline-none transition-colors"
              />
              {searchQuery && (
                <button 
                  id="clear_search_btn"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[9px] uppercase font-black text-bento-accent hover:text-white transition-colors cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>

            <span className="hidden sm:inline-block text-xs text-bento-accent bg-zinc-900/50 px-3.5 py-2 rounded-full border border-zinc-800 font-mono font-bold shrink-0">
              {filteredProducts.length} drops
            </span>
          </div>
        </div>
        
        <div className="flex overflow-x-auto pb-3 gap-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              id={`cat_filter_${cat.name}`}
              key={cat.name}
              onClick={() => setSelectedCategory(cat.name)}
              className={`flex items-center space-x-2 shrink-0 rounded-full px-5 py-2.5 text-xs font-black tracking-widest uppercase transition-all border ${
                (selectedCategory === cat.name)
                  ? 'bg-bento-accent border-bento-accent text-black'
                  : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'
              }`}
            >
              <span>{cat.name === 'All' ? 'ALL DROPS' : cat.name}</span>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono ${
                (selectedCategory === cat.name) ? 'bg-black text-bento-accent font-black' : 'bg-zinc-800 text-zinc-500'
              }`}>
                {cat.count}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* 3. Trending Products (Filtered Feed) */}
      <section id="products_catalog" className="mb-16 scroll-mt-20">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold tracking-tight uppercase sm:text-2xl italic">
            {selectedCategory === 'All' ? 'Trending Drops' : `${selectedCategory} Collection`}
          </h2>
        </div>        {filteredProducts.length === 0 ? (
          <div id="no_products_found" className="text-center py-16 border border-dashed border-zinc-850 rounded-3xl bg-zinc-900/30">
            <Layers className="h-10 w-10 text-zinc-650 mx-auto mb-4" />
            <p className="text-sm font-black uppercase text-white italic">No matching drops</p>
            <p className="text-xs text-zinc-500 mt-1.5 font-sans font-medium">We couldn't find any fashion items matching your selection.</p>
            <button 
              id="reset_search_cta"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="mt-5 px-6 py-2.5 rounded-full bg-zinc-950 border border-zinc-800 text-[10px] font-black uppercase tracking-widest text-bento-accent hover:border-bento-accent hover:text-white transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <div 
                id={`product_card_${product.id}`}
                key={product.id}
                onClick={() => handleProductClick(product.id)}
                className="group cursor-pointer rounded-3xl border border-zinc-800 bg-zinc-900 p-4 bento-card-hover transition-all duration-300 flex flex-col justify-between"
              >
                {/* Product Image Panel */}
                <div className="relative overflow-hidden rounded-2xl bg-zinc-950 aspect-square mb-4">
                  <img 
                    referrerPolicy="no-referrer"
                    src={product.image} 
                    alt={product.name}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  
                  {/* Speedy ETA Badge */}
                  <div className="absolute top-2 left-2 flex items-center space-x-1 rounded bg-black/90 backdrop-blur-sm px-2.5 py-1 text-[9px] font-black text-bento-accent tracking-widest border border-zinc-800/80">
                    <Zap className="h-3 w-3 text-bento-accent fill-bento-accent" />
                    <span>⚡ {product.deliveryEtaMinutes} MINS</span>
                  </div>

                  {/* Rating badge */}
                  <div className="absolute bottom-2 left-2 flex items-center space-x-0.5 rounded bg-black/90 backdrop-blur-sm px-2 py-1 text-[9px] font-black text-zinc-300 border border-zinc-800/80">
                    <Star className="h-2.5 w-2.5 text-bento-accent fill-bento-accent" />
                    <span>{product.rating}</span>
                  </div>

                  {/* Hot Tag */}
                  {product.isTrending && (
                    <span className="absolute top-2 right-2 rounded bg-red-600 px-2 py-1 text-[9px] font-black text-white tracking-widest">
                      HOT DROP
                    </span>
                  )}
                </div>

                {/* Title & Brand */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[10px] font-black tracking-widest text-zinc-500 uppercase">{product.brand}</p>
                    <h3 className="mt-1 text-sm font-black tracking-tight text-white group-hover:text-bento-accent line-clamp-1 italic">
                      {product.name}
                    </h3>
                  </div>

                  {/* Clean Pricing block with discount percentage */}
                  <div className="mt-3 flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                    <span className="text-base font-black text-white">${product.price}</span>
                    {product.originalPrice && (
                      <>
                        <span className="text-xs text-zinc-500 line-through font-medium">${product.originalPrice}</span>
                        <span className="text-[9px] font-black bg-red-600/15 text-red-400 px-1.5 py-0.5 rounded border border-red-500/10 font-sans tracking-tight">
                          -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                        </span>
                      </>
                    )}
                  </div>
                  
                  {/* Clean, Full-Width Quick Add Button with feedback states */}
                  <div className="mt-4 pt-1">
                    <button
                      id={`quick_add_btn_${product.id}`}
                      onClick={(e) => handleQuickAdd(e, product)}
                      disabled={addingToCartId === product.id}
                      className={`w-full rounded-xl py-2.5 text-[10px] font-black tracking-widest uppercase transition-all duration-300 flex items-center justify-center space-x-1.5 cursor-pointer relative ${
                        addingToCartId === product.id
                          ? 'bg-zinc-800 text-zinc-400 cursor-not-allowed'
                          : addedFeedbackId === product.id
                          ? 'bg-emerald-600 text-white'
                          : 'bg-bento-accent hover:bg-white text-black'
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
                        <span className="flex items-center space-x-1 font-extrabold text-white-forced">
                          <Check className="h-3.5 w-3.5 stroke-[3]" />
                          <span>Added!</span>
                        </span>
                      ) : (
                        <span>Quick Add</span>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 4. Featured Brands Section */}
      <section id="brands_section" className="mb-16 border-y border-zinc-800 py-10">
        <h2 className="text-center text-xs font-black uppercase tracking-widest text-zinc-500 mb-8 italic">
          Curated Design Houses & Collaborators
        </h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {brands.map((brand, idx) => (
            <div 
              id={`brand_logo_${idx}`}
              key={brand.name} 
              className="flex flex-col items-center justify-center border border-zinc-800 rounded-2xl p-6 bg-zinc-900 bento-card-hover transition-all text-center"
            >
              <span className="text-sm font-black tracking-widest text-white uppercase italic">{brand.name}</span>
              <span className="text-[10px] text-zinc-500 tracking-wider mt-1">{brand.description}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Try & Buy Section (Fully Interactive Simulation Panel) */}
      <section id="try_buy_section" className="scroll-mt-20">
        <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-12 items-center">
            
            {/* Info Copy */}
            <div className="lg:col-span-7">
              <span className="inline-flex items-center space-x-1.5 rounded bg-bento-accent/10 px-3 py-1.5 text-[10px] font-black tracking-widest uppercase text-bento-accent border border-bento-accent/20 mb-4">
                <Sparkles className="h-3.5 w-3.5" />
                <span>NEXKART Premium Perks</span>
              </span>
              <h2 className="text-2xl font-black tracking-tight sm:text-3xl text-white uppercase italic">
                Zero Risk. Pure Fit. <br />
                Introducing <span className="bg-bento-accent px-1.5 py-0.5 text-black uppercase rounded-sm inline-block rotate-[-1deg] font-extrabold">Try & Buy</span>
              </h2>
              <p className="mt-4 text-sm text-zinc-400 leading-relaxed font-sans">
                Unsure about your size? NEXKART changes the game. Add your selected apparel or footwear, check the <strong className="text-bento-accent">"Try & Buy"</strong> option at checkout, and our delivery partner will bring up to three adjacent sizes/colors to your door. Try them on in the comfort of your room while the rider waits (up to 10 minutes), keep what fits, and hand the rest back instantly. Zero returns shipping, zero delays.
              </p>

              {/* Grid lists */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex items-start space-x-3">
                  <div className="mt-0.5 flex h-5 w-5 items-center justify-center rounded bg-zinc-950 border border-zinc-800">
                    <Check className="h-3 w-3 text-bento-accent" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-tight">Tri-Size Drops</h4>
                    <p className="text-[10px] text-zinc-500 mt-1">We bring sizes above and below your choice.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="mt-0.5 flex h-5 w-5 items-center justify-center rounded bg-zinc-950 border border-zinc-800">
                    <Check className="h-3 w-3 text-bento-accent" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-tight">10-Min Trial Window</h4>
                    <p className="text-[10px] text-zinc-500 mt-1">Rider waits while you verify the mirror fit.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="mt-0.5 flex h-5 w-5 items-center justify-center rounded bg-zinc-950 border border-zinc-800">
                    <Check className="h-3 w-3 text-bento-accent" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-tight">Instant Partial Pay</h4>
                    <p className="text-[10px] text-zinc-500 mt-1">Only swipe or pay for items you decide to keep.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Live Sandbox Trial Simulator */}
            <div className="lg:col-span-5 border border-zinc-800 rounded-3xl bg-zinc-950 p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 h-24 w-24 bg-bento-accent/5 blur-xl rounded-full"></div>
              
              <div className="flex justify-between items-center mb-4">
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">Try-On Fit Simulator</span>
                <span className="text-[9px] font-black bg-bento-accent/10 text-bento-accent border border-bento-accent/20 px-2.5 py-1 rounded uppercase">
                  Interactive Sandbox
                </span>
              </div>

              {/* Graphic Simulator */}
              <div className="border border-zinc-800 rounded-2xl bg-zinc-900 p-4 text-center mb-4 min-h-[140px] flex flex-col justify-between items-center">
                {simulationActive ? (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center h-full py-4"
                  >
                    <div className="h-10 w-10 bg-bento-accent/20 border border-bento-accent rounded-full flex items-center justify-center mb-2 animate-bounce">
                      <Check className="h-5 w-5 text-bento-accent" />
                    </div>
                    <p className="text-xs font-black text-white uppercase tracking-wider italic">Fit Locked Successfully!</p>
                    <p className="text-[10px] text-zinc-500 mt-1">We queued Size {tryOnSize} in {tryOnColor} with tri-fit alternates.</p>
                  </motion.div>
                ) : (
                  <>
                    <p className="text-[11px] text-zinc-400 font-medium">Select standard size and aesthetic preference below to preview your Trial Delivery Bag:</p>
                    
                    {/* Size selectors */}
                    <div className="flex justify-center space-x-1.5 my-3">
                      {['S', 'M', 'L', 'XL'].map(s => (
                        <button 
                          id={`simulator_size_${s}`}
                          key={s}
                          onClick={() => setTryOnSize(s)}
                          className={`h-7 w-7 rounded text-[10px] font-black cursor-pointer ${
                            tryOnSize === s ? 'bg-bento-accent text-black font-black' : 'bg-zinc-950 border border-zinc-800 text-zinc-400'
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>

                    {/* Color selectors */}
                    <div className="flex justify-center space-x-1.5">
                      {['Off-White', 'Deep Charcoal', 'Acid Yellow'].map(col => (
                        <button 
                          id={`simulator_color_${col}`}
                          key={col}
                          onClick={() => setTryOnColor(col)}
                          className={`px-2.5 py-1 rounded text-[9px] font-bold border cursor-pointer ${
                            tryOnColor === col 
                              ? 'bg-zinc-950 border-bento-accent text-bento-accent font-black' 
                              : 'bg-zinc-950 border-zinc-800 text-zinc-500'
                          }`}
                        >
                          {col}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* Action */}
              <button
                id="simulator_run_action"
                onClick={() => {
                  setSimulationActive(true);
                  setTimeout(() => setSimulationActive(false), 3000);
                }}
                className="w-full flex items-center justify-center space-x-2 rounded-xl bg-bento-accent px-4 py-3 text-xs font-black uppercase tracking-widest text-black hover:bg-white transition-colors cursor-pointer"
              >
                <span>Add Custom Alternates</span>
              </button>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};
