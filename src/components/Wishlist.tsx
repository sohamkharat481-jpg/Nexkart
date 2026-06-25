import React from 'react';
import { useApp } from '../context/AppContext';
import { Trash2, ShoppingBag, ArrowLeft, Heart, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export const Wishlist: React.FC = () => {
  const { wishlist, removeFromWishlist, addToCart, setActivePage } = useApp();

  const handleMoveToCart = (product: any) => {
    // Add default size and color for the product
    const size = product.sizes && product.sizes.length > 0 ? product.sizes[0] : 'M';
    const color = product.colors && product.colors.length > 0 ? product.colors[0] : 'Black';
    addToCart(product, 1, size, color);
    removeFromWishlist(product.id);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 min-h-screen">
      {/* Header */}
      <div className="flex items-center space-x-4 mb-8">
        <button 
          onClick={() => setActivePage('home')}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-800 hover:bg-zinc-50 transition-all shadow-sm"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <div>
          <span className="text-[10px] font-black tracking-widest text-bento-accent uppercase">Your Collection</span>
          <h1 className="text-2xl font-black uppercase tracking-tight text-zinc-900 mt-0.5 italic">My Wishlist</h1>
        </div>
      </div>

      {wishlist.length === 0 ? (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center py-20 text-center rounded-2xl border border-dashed border-zinc-200 bg-zinc-50 p-8"
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-zinc-100 text-zinc-400 mb-4">
            <Heart className="h-8 w-8 stroke-[1.5]" />
          </div>
          <h2 className="text-lg font-black uppercase text-zinc-850">Your Wishlist is Empty</h2>
          <p className="mt-2 text-sm text-zinc-500 max-w-md font-sans">
            Explore our curated catalog of modern streetwear, premium apparel, and sneakers to build your personal collection.
          </p>
          <button 
            onClick={() => setActivePage('home')}
            className="mt-6 inline-flex items-center space-x-2 rounded-full bg-zinc-900 px-6 py-2.5 text-xs font-black uppercase tracking-wider text-white hover:opacity-90 transition-all shadow-md"
          >
            <Sparkles className="h-4 w-4 text-bento-accent" />
            <span>Browse Products</span>
          </button>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {wishlist.map((product) => (
            <motion.div 
              key={product.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white p-3 shadow-sm transition-all hover:border-bento-accent/80 hover:shadow-md"
            >
              {/* Product Image */}
              <div className="relative aspect-square overflow-hidden rounded-xl bg-zinc-100">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="h-full w-full object-cover object-center transition-all duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Remove heart button */}
                <button 
                  onClick={() => removeFromWishlist(product.id)}
                  className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-red-500 shadow-md backdrop-blur-sm transition-all hover:scale-110"
                >
                  <Heart className="h-4.5 w-4.5 fill-red-500 stroke-[1.5]" />
                </button>
                
                {/* Brand label */}
                <div className="absolute bottom-3 left-3 rounded-md bg-zinc-900/90 px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-white backdrop-blur-sm">
                  {product.brand}
                </div>
              </div>

              {/* Info */}
              <div className="mt-4 flex flex-1 flex-col">
                <div className="flex-1">
                  <h3 className="font-sans text-xs font-bold uppercase text-zinc-500 tracking-wider">
                    {product.category}
                  </h3>
                  <h2 className="mt-1 font-display text-base font-black text-zinc-850 tracking-tight leading-snug line-clamp-1">
                    {product.name}
                  </h2>
                  
                  {/* Price */}
                  <div className="mt-2 flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                    <span className="text-lg font-black text-zinc-900">${product.price}</span>
                    {product.originalPrice && (
                      <>
                        <span className="text-xs text-zinc-400 line-through font-bold">${product.originalPrice}</span>
                        <span className="text-[9px] font-black bg-red-50 text-red-600 px-1.5 py-0.5 rounded border border-red-100 font-sans tracking-tight">
                          -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                        </span>
                      </>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-4 grid grid-cols-5 gap-2">
                  <button 
                    onClick={() => handleMoveToCart(product)}
                    className="col-span-4 flex items-center justify-center space-x-2 rounded-xl bg-zinc-900 py-2.5 text-xs font-bold text-white transition-colors hover:bg-zinc-800"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                    <span>Move to Bag</span>
                  </button>
                  <button 
                    onClick={() => removeFromWishlist(product.id)}
                    className="flex items-center justify-center rounded-xl border border-zinc-200 text-zinc-500 transition-colors hover:bg-red-50 hover:text-red-500 hover:border-red-100"
                  >
                    <Trash2 className="h-4.5 w-4.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};
