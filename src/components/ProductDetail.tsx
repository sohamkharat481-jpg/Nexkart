import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ChevronLeft, Star, Zap, ShoppingBag, ShieldAlert, Sparkles, Check, X, ZoomIn, ZoomOut } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ProductDetail: React.FC = () => {
  const { products, selectedProductId, setActivePage, addToCart } = useApp();
  
  // Find product
  const product = products.find(p => p.id === selectedProductId);

  if (!product) {
    return (
      <div id="product_detail_fallback" className="mx-auto max-w-7xl px-4 py-16 text-center text-white">
        <p className="text-zinc-400">Oops! Product not found or expired.</p>
        <button 
          onClick={() => setActivePage('home')}
          className="mt-4 rounded bg-white px-4 py-2 text-xs font-bold text-black"
        >
          Return Home
        </button>
      </div>
    );
  }

  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || 'One Size');
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0] || 'Default');
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [isViewerOpen, setIsViewerOpen] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);

  const handleAddToCart = () => {
    addToCart(product, 1, selectedSize, selectedColor);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2000);
  };

  return (
    <div id="product_detail_view" className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 pb-24 text-white">
      
      {/* Back button */}
      <button 
        id="pdp_back_btn"
        onClick={() => setActivePage('home')}
        className="mb-6 flex items-center space-x-1.5 text-xs font-bold tracking-wider uppercase text-zinc-400 hover:text-white transition-colors"
      >
        <ChevronLeft className="h-4 w-4" />
        <span>Back to Collection</span>
      </button>

      {/* Primary Layout Grid */}
      <div className="grid gap-8 lg:grid-cols-12">
        
        {/* Left Side: Large Product Image Panel */}
        <div className="lg:col-span-7">
          <div className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900 aspect-square">
            <img 
              referrerPolicy="no-referrer"
              src={product.image} 
              alt={product.name}
              className="h-full w-full object-cover" 
            />
            
            {/* Quick delivery badge absolute overlay */}
            <div className="absolute top-4 left-4 flex items-center space-x-1.5 rounded bg-black/90 backdrop-blur-md px-3 py-1.5 text-[9px] font-black text-bento-accent tracking-widest uppercase border border-zinc-850">
              <Zap className="h-4 w-4 text-bento-accent fill-bento-accent animate-pulse" />
              <span>⚡ DELIVERY ETA: {product.deliveryEtaMinutes} MINS</span>
            </div>

            {product.isTrending && (
              <span className="absolute top-4 right-4 rounded bg-red-600 px-2.5 py-1 text-[9px] font-black tracking-widest uppercase text-white">
                HOT DROP
              </span>
            )}
          </div>
        </div>

        {/* Right Side: Configuration & Details */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            {/* Brand and category */}
            <div className="flex items-center space-x-2 text-[9px] font-black tracking-widest text-bento-accent uppercase">
              <span>{product.brand}</span>
              <span className="text-zinc-600">•</span>
              <span>{product.category}</span>
            </div>

            {/* Product title */}
            <h1 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl text-white uppercase leading-tight italic">
              {product.name}
            </h1>

            {/* Price & Rating Row */}
            <div className="mt-4 flex flex-wrap items-center justify-between border-b border-zinc-800 pb-5 gap-4">
              <div className="flex items-baseline space-x-3 flex-wrap gap-y-1.5">
                <span className="text-3xl font-black text-white">${product.price}</span>
                {product.originalPrice && (
                  <span className="text-base text-zinc-500 line-through font-medium">${product.originalPrice}</span>
                )}
                {product.originalPrice && (
                  <span className="rounded bg-bento-accent/10 px-2 py-1 text-[9px] font-black text-bento-accent border border-bento-accent/20">
                    SAVE {Math.round((1 - product.price / product.originalPrice) * 100)}%
                  </span>
                )}
              </div>

              {/* Rating */}
              <div className="flex items-center space-x-1 shrink-0">
                <div className="flex text-bento-accent">
                  {[...Array(5)].map((_, idx) => (
                    <Star 
                      key={idx} 
                      className={`h-4 w-4 ${idx < Math.floor(product.rating) ? 'fill-bento-accent text-bento-accent' : 'text-zinc-800'}`} 
                    />
                  ))}
                </div>
                <span className="text-xs font-bold text-zinc-300">({product.reviewsCount})</span>
              </div>
            </div>

            {/* Description */}
            <div className="mt-5">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-zinc-500 italic">Story</h3>
              <p className="mt-2 text-sm text-zinc-300 leading-relaxed font-sans font-medium">
                {product.description}
              </p>
            </div>

            {/* Size Selector */}
            <div className="mt-6">
              <div className="flex items-center justify-between">
                <h3 className="text-[10px] font-black uppercase tracking-widest text-zinc-500 italic">Select Size</h3>
                <span className="text-[10px] text-zinc-400 underline cursor-pointer">Sizing Guide</span>
              </div>
              <div className="flex flex-wrap gap-2 mt-3">
                {product.sizes.map(size => (
                  <button
                    id={`pdp_size_btn_${size}`}
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`h-11 min-w-[44px] px-4 rounded-xl text-xs font-black uppercase border transition-all cursor-pointer ${
                      selectedSize === size
                        ? 'bg-bento-accent border-bento-accent text-black font-black'
                        : 'bg-zinc-950 border-zinc-805 text-zinc-400 hover:border-zinc-500 hover:text-white'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Selector */}
            <div className="mt-6">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-zinc-500 italic">Aesthetic Color</h3>
              <div className="flex flex-wrap gap-2 mt-3">
                {product.colors.map(col => (
                  <button
                    id={`pdp_color_btn_${col}`}
                    key={col}
                    onClick={() => setSelectedColor(col)}
                    className={`px-4 py-2.5 rounded-xl text-xs font-black uppercase border transition-all cursor-pointer ${
                      selectedColor === col
                        ? 'bg-zinc-950 border-bento-accent text-bento-accent font-black'
                        : 'bg-zinc-950 border-zinc-805 text-zinc-500 hover:border-zinc-700 hover:text-zinc-300'
                    }`}
                  >
                    {col}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-zinc-800 pt-6">
            
            {/* Try & Buy eligibility promo */}
            <div className="mb-4 flex items-center space-x-3 rounded-2xl border border-zinc-800 bg-zinc-950 p-4 text-xs text-zinc-400">
              <Sparkles className="h-5 w-5 text-bento-accent shrink-0" />
              <span>This drop qualifies for our <strong className="text-bento-accent font-bold">60-minute Try & Buy</strong>. We carry adjacent sizes for risk-free delivery trials.</span>
            </div>

            {/* Action buttons */}
            <div className="flex gap-4">
              <button
                id="pdp_add_to_cart_btn"
                onClick={handleAddToCart}
                disabled={product.stock <= 0}
                className={`flex-1 flex items-center justify-center space-x-3 rounded-full px-8 py-4.5 text-xs font-black uppercase tracking-widest transition-all duration-300 cursor-pointer ${
                  product.stock <= 0 
                    ? 'bg-zinc-850 text-zinc-600 cursor-not-allowed'
                    : addedFeedback
                      ? 'bg-white text-black font-black'
                      : 'bg-bento-accent text-black font-black hover:scale-[1.02]'
                }`}
              >
                {addedFeedback ? (
                  <>
                    <Check className="h-5 w-5 text-black stroke-[3]" />
                    <span>Added to Bag!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-5 w-5" />
                    <span>{product.stock <= 0 ? 'Out of Stock' : 'Add to Shopping Bag'}</span>
                  </>
                )}
              </button>
            </div>

            {/* Stock indicator */}
            <p className="text-[10px] text-center text-zinc-500 tracking-wider mt-4.5 uppercase font-mono font-bold">
              ⚡ Only {product.stock} units left in stock at nearby micro-fulfillment warehouse.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};
