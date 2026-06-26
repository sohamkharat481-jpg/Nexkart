import React from 'react';
import { useApp } from '../context/AppContext';
import { Trash2, ShoppingBag, ArrowLeft, Heart, Sparkles, Star } from 'lucide-react';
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
          className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-800 hover:bg-zinc-50 transition-all shadow-sm cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4 stroke-[1.5]" />
        </button>
        <div className="text-left">
          <span className="text-[9px] font-bold tracking-[0.25em] text-[#8C6A15] uppercase font-accent">My Personal Catalog</span>
          <h1 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-zinc-950 mt-1 font-accent">Wishlist</h1>
        </div>
      </div>

      {wishlist.length === 0 ? (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center py-20 text-center rounded-3xl border border-dashed border-zinc-200 bg-zinc-50/40 p-8"
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-zinc-100 text-zinc-400 mb-4 shadow-inner">
            <Heart className="h-6 w-6 stroke-[1.5]" />
          </div>
          <h2 className="text-base font-bold uppercase tracking-wider text-zinc-900 font-accent">Your Wishlist is Empty</h2>
          <p className="mt-2 text-xs text-zinc-400 max-w-md font-sans font-medium">
            Stage premium silhouettes, modern sneakers, or customized coordinate accessories in your wardrobe wishlist to lock express dispatch alternatives.
          </p>
          <button 
            onClick={() => setActivePage('home')}
            className="mt-6 inline-flex items-center space-x-2 rounded-full bg-zinc-950 hover:bg-black px-6 py-3.5 text-[9px] font-bold uppercase tracking-widest text-white hover:text-white transition-all shadow-md font-accent border border-zinc-950"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-400" />
            <span>Browse Collections</span>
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
              transition={{ type: "spring", stiffness: 300, damping: 24 }}
              className="group cursor-pointer flex flex-col justify-between relative bg-white rounded-[24px] p-4.5 border border-zinc-200/60 hover:border-amber-200 transition-all duration-300 h-[520px]"
            >
              {/* Portrait Product Image Container */}
              <div className="relative overflow-hidden rounded-[18px] bg-zinc-50 h-[330px] shrink-0 border border-zinc-100 shadow-sm">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="h-full w-full object-cover object-center transition-transform duration-750 ease-out group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Remove heart button */}
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    removeFromWishlist(product.id);
                  }}
                  className="absolute right-3.5 top-3.5 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white text-red-500 shadow-md border border-zinc-200/60 cursor-pointer transition-all hover:scale-105 active:scale-95"
                >
                  <Heart className="h-4 w-4 fill-red-500 stroke-[1.5]" />
                </button>
              </div>

              {/* Brand, Name, Category */}
              <div className="flex-1 flex flex-col justify-between mt-4">
                <div className="text-left">
                  <div className="flex items-center justify-between">
                    <p className="text-[9px] font-bold tracking-[0.25em] text-zinc-400 uppercase leading-none font-accent">{product.brand}</p>
                    <span className="text-[9px] font-bold tracking-wider uppercase bg-[#FFFDF0] border border-amber-100/50 text-[#8C6A15] px-2 py-0.5 rounded-full font-accent">
                      {product.category}
                    </span>
                  </div>
                  <h3 className="mt-2 text-sm font-extrabold tracking-wide text-zinc-950 uppercase leading-tight line-clamp-1 font-accent">
                    {product.name}
                  </h3>
                </div>

                <div>
                  {/* Price Block */}
                  <div className="mt-2 flex items-baseline gap-2 font-accent text-left">
                    <span className="text-base font-extrabold text-zinc-950">${product.price}</span>
                    {product.originalPrice && (
                      <>
                        <span className="text-xs text-zinc-400 line-through font-semibold">${product.originalPrice}</span>
                        <span className="text-[8px] font-bold bg-red-50 text-red-600 border border-red-150 px-2 py-0.5 rounded-full uppercase tracking-wider">
                          SAVE {Math.round((1 - product.price / product.originalPrice) * 100)}%
                        </span>
                      </>
                    )}
                  </div>

                  {/* Actions Block */}
                  <div className="mt-4 flex items-center gap-2 font-accent">
                    <button 
                      onClick={() => handleMoveToCart(product)}
                      className="flex-1 rounded-full bg-zinc-950 hover:bg-black text-white text-white-forced border border-zinc-950 py-3 px-4 text-[9px] font-bold tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      <span>Move to Bag</span>
                    </button>
                    <button 
                      onClick={() => removeFromWishlist(product.id)}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 text-zinc-400 hover:text-red-500 hover:border-red-200 transition-colors shrink-0 cursor-pointer"
                      title="Remove"
                    >
                      <Trash2 className="h-3.5 w-3.5 stroke-[1.8]" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};
