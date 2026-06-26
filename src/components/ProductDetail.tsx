import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ChevronLeft, Star, Zap, ShoppingBag, ShieldAlert, Sparkles, Check, Heart } from 'lucide-react';
import { motion } from 'motion/react';

export const ProductDetail: React.FC = () => {
  const { products, selectedProductId, setActivePage, addToCart, toggleWishlist, isInWishlist } = useApp();
  
  // Find product
  const product = products.find(p => p.id === selectedProductId);

  if (!product) {
    return (
      <div id="product_detail_fallback" className="mx-auto max-w-7xl px-4 py-20 text-center">
        <p className="text-zinc-400 font-accent text-xs uppercase tracking-widest">シルエットが見つかりません</p>
        <p className="text-zinc-500 mt-2 text-sm font-medium">Oops! Product not found or expired.</p>
        <button 
          onClick={() => setActivePage('home')}
          className="mt-6 rounded-full bg-zinc-950 text-white px-8 py-3.5 text-[10px] font-bold uppercase tracking-widest hover:bg-black transition-all cursor-pointer border border-zinc-950"
        >
          Return Home
        </button>
      </div>
    );
  }

  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || 'One Size');
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0] || 'Default');
  const [addedFeedback, setAddedFeedback] = useState(false);

  const handleAddToCart = () => {
    addToCart(product, 1, selectedSize, selectedColor);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2000);
  };

  const isFav = isInWishlist(product.id);

  return (
    <div id="product_detail_view" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 pb-32">
      
      {/* Back to Collection - Thin Minimalist Typography */}
      <button 
        id="pdp_back_btn"
        onClick={() => setActivePage('home')}
        className="mb-8 flex items-center space-x-2 text-[10px] font-bold tracking-[0.25em] uppercase text-zinc-400 hover:text-zinc-900 transition-colors cursor-pointer font-accent"
      >
        <ChevronLeft className="h-4 w-4 stroke-[2]" />
        <span>Back to Collection</span>
      </button>

      {/* Primary Layout Grid */}
      <div className="grid gap-12 lg:grid-cols-12 items-start">
        
        {/* Left Side: Gorgeous High-Fashion Product Image */}
        <div className="lg:col-span-7">
          <div className="relative overflow-hidden rounded-[2.5rem] border border-zinc-150/50 bg-zinc-50 aspect-[3/4] shadow-sm group">
            <img 
              referrerPolicy="no-referrer"
              src={product.image} 
              alt={product.name}
              className="h-full w-full object-cover transition-transform duration-[3s] group-hover:scale-[1.03]" 
            />
            
            {/* Quick delivery badge absolute overlay */}
            <div className="absolute top-6 left-6 flex items-center space-x-1.5 rounded-full bg-white/95 text-zinc-900 backdrop-blur-sm px-4 py-2.5 text-[9px] font-semibold tracking-widest uppercase border border-amber-100 shadow-md font-accent">
              <Zap className="h-3.5 w-3.5 text-[#8C6A15] fill-amber-300 animate-pulse" />
              <span>DELIVERY ETA: {product.deliveryEtaMinutes} Mins</span>
            </div>

            {product.isTrending && (
              <span className="absolute top-6 right-6 rounded-full bg-[#111827] px-4 py-2 text-[9px] font-semibold tracking-widest uppercase text-white shadow-md font-accent">
                TRENDING DROP
              </span>
            )}
          </div>
        </div>

        {/* Right Side: Configuration & Details */}
        <div className="lg:col-span-5 flex flex-col justify-between h-full lg:sticky lg:top-28">
          <div>
            {/* Brand and category info */}
            <div className="flex items-center space-x-2.5 text-[9px] font-bold tracking-[0.3em] text-[#8C6A15] uppercase font-accent">
              <span>{product.brand}</span>
              <span className="text-zinc-200 font-normal">•</span>
              <span className="text-zinc-400">{product.category}</span>
            </div>

            {/* Product Title */}
            <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-wide text-zinc-950 uppercase leading-none font-accent">
              {product.name}
            </h1>

            {/* Price & Rating Row */}
            <div className="mt-6 flex flex-wrap items-center justify-between border-b border-zinc-100 pb-6 gap-4 font-accent">
              <div className="flex items-baseline space-x-3.5 flex-wrap gap-y-1.5">
                <span className="text-3xl font-extrabold text-zinc-950">${product.price}</span>
                {product.originalPrice && (
                  <>
                    <span className="text-base text-zinc-400 line-through font-semibold">${product.originalPrice}</span>
                    <span className="rounded-full bg-red-50 px-3 py-1 text-[9px] font-bold text-red-600 border border-red-150">
                      SAVE {Math.round((1 - product.price / product.originalPrice) * 100)}%
                    </span>
                  </>
                )}
              </div>

              {/* Rating representation */}
              <div className="flex items-center space-x-2 bg-[#FFFDF0] border border-amber-150/45 px-3 py-1.5 rounded-full">
                <div className="flex text-amber-500">
                  {[...Array(5)].map((_, idx) => (
                    <Star 
                      key={idx} 
                      className={`h-3 w-3 ${idx < Math.floor(product.rating) ? 'fill-amber-500 text-amber-500' : 'text-zinc-200'}`} 
                    />
                  ))}
                </div>
                <span className="text-xs font-bold text-zinc-900">{product.rating}</span>
                <span className="text-[10px] font-semibold text-zinc-400">({product.reviewsCount})</span>
              </div>
            </div>

            {/* Description */}
            <div className="mt-6">
              <h3 className="text-[9px] font-bold uppercase tracking-[0.2em] text-zinc-400 font-accent">The Silhouette Story</h3>
              <p className="mt-2 text-sm text-zinc-500 leading-relaxed font-sans font-medium">
                {product.description}
              </p>
            </div>

            {/* Size Selector */}
            <div className="mt-8 font-accent">
              <div className="flex items-center justify-between">
                <h3 className="text-[9px] font-bold uppercase tracking-[0.2em] text-zinc-400">Select Silhouette Size</h3>
                <span className="text-[9px] text-[#8C6A15] underline hover:text-amber-950 cursor-pointer font-bold tracking-wider">Sizing Guide</span>
              </div>
              <div className="flex flex-wrap gap-2.5 mt-3">
                {product.sizes.map(size => (
                  <button
                    id={`pdp_size_btn_${size}`}
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`h-11 min-w-[44px] px-4.5 rounded-xl text-xs font-bold uppercase border transition-all cursor-pointer ${
                      selectedSize === size
                        ? 'bg-zinc-950 border-zinc-950 text-white-forced shadow-sm'
                        : 'bg-white border-zinc-200 text-zinc-600 hover:border-zinc-400'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Selector */}
            <div className="mt-8 font-accent">
              <h3 className="text-[9px] font-bold uppercase tracking-[0.2em] text-zinc-400">Aesthetic Colorway</h3>
              <div className="flex flex-wrap gap-2.5 mt-3">
                {product.colors.map(col => (
                  <button
                    id={`pdp_color_btn_${col}`}
                    key={col}
                    onClick={() => setSelectedColor(col)}
                    className={`px-4 py-2.5 rounded-xl text-xs font-bold uppercase border transition-all cursor-pointer ${
                      selectedColor === col
                        ? 'bg-zinc-950 border-zinc-950 text-white-forced shadow-sm'
                        : 'bg-white border-zinc-200 text-zinc-600 hover:border-zinc-400'
                    }`}
                  >
                    {col}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-zinc-100 pt-8">
            
            {/* Try & Buy eligibility promo */}
            <div className="mb-6 flex items-start space-x-3 rounded-2xl border border-amber-100 bg-[#FFFDF0] p-4.5 text-xs text-zinc-550 leading-relaxed font-accent">
              <Sparkles className="h-5 w-5 text-[#8C6A15] shrink-0 mt-0.5" />
              <span>This exclusive silhouette qualifies for our <strong className="text-zinc-950 uppercase font-bold">60-minute Try &amp; Buy</strong> service. Our delivery specialist will fetch adjacent sizes for try-on at your mirror. Keep only what fits.</span>
            </div>

            {/* Action buttons */}
            <div className="flex gap-4">
              {/* Add to Cart button */}
              <button
                id="pdp_add_to_cart_btn"
                onClick={handleAddToCart}
                disabled={product.stock <= 0}
                className={`flex-1 flex items-center justify-center space-x-3 rounded-full px-8 py-4.5 text-[10px] font-bold uppercase tracking-widest transition-all duration-300 cursor-pointer shadow-md font-accent border ${
                  product.stock <= 0 
                    ? 'bg-zinc-100 text-zinc-400 cursor-not-allowed border border-zinc-200 shadow-none'
                    : addedFeedback
                      ? 'bg-zinc-900 border-zinc-900 text-white'
                      : 'bg-zinc-950 hover:bg-black text-white text-white-forced border-zinc-950 hover:scale-[1.01]'
                }`}
              >
                {addedFeedback ? (
                  <>
                    <Check className="h-4.5 w-4.5 text-amber-400 stroke-[3]" />
                    <span className="text-amber-400">Added to Bag</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4.5 w-4.5 text-white" />
                    <span>{product.stock <= 0 ? 'Out of Stock' : 'Add to Shopping Bag'}</span>
                  </>
                )}
              </button>

              {/* Wishlist toggle inside PDP */}
              <button
                onClick={() => toggleWishlist(product)}
                className={`flex h-14 w-14 items-center justify-center rounded-full border transition-all cursor-pointer shadow-sm ${
                  isFav 
                    ? 'border-red-100 bg-red-50 text-red-500 animate-pulse' 
                    : 'border-zinc-200 bg-white text-zinc-400 hover:border-zinc-450 hover:text-zinc-800'
                }`}
              >
                <Heart className={`h-5 w-5 ${isFav ? 'fill-red-500 text-red-500' : ''}`} />
              </button>
            </div>

            {/* Stock indicator */}
            <p className="text-[9px] text-center text-zinc-400 tracking-widest mt-5 uppercase font-accent font-bold">
              ⚡ Only {product.stock} pieces left in nearest dark-store.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};
