import React from 'react';
import { useApp } from '../context/AppContext';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, Zap, ShieldCheck, Sparkles, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';

export const Cart: React.FC = () => {
  const { cart, updateCartItemQty, removeFromCart, tryAndBuyEnabled, setTryAndBuyEnabled, setActivePage } = useApp();

  const subtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const deliveryFee = tryAndBuyEnabled ? 0 : 5; // Free delivery for Try & Buy
  const total = subtotal + deliveryFee;

  if (cart.length === 0) {
    return (
      <div id="cart_empty_view" className="mx-auto max-w-md px-4 py-20 text-center pb-32">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-zinc-50 border border-zinc-150 mx-auto mb-6 shadow-sm">
          <ShoppingBag className="h-6 w-6 text-zinc-400 stroke-[1.5]" />
        </div>
        <h2 className="text-lg font-bold uppercase tracking-wider text-zinc-950 font-accent">Your Bag is Empty</h2>
        <p className="mt-2 text-xs text-zinc-400 font-medium font-sans">
          Curated high-fashion silhouettes have not been staged in your metropolitan packet yet.
        </p>
        <button
          id="cart_empty_explore_btn"
          onClick={() => setActivePage('home')}
          className="mt-8 w-full rounded-full bg-zinc-950 hover:bg-black text-white px-8 py-4 text-[10px] font-bold uppercase tracking-widest transition-all cursor-pointer shadow-md border border-zinc-950"
        >
          Explore Latest Drops
        </button>
      </div>
    );
  }

  return (
    <div id="cart_active_view" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 pb-32">
      
      <div className="border-b border-zinc-100 pb-5 mb-8">
        <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-zinc-400 font-accent">Checkout Stage 1</span>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-950 mt-1 uppercase font-accent">
          Shopping Bag ({cart.length} Silhouette{cart.length > 1 ? 's' : ''})
        </h1>
      </div>

      <div className="grid gap-10 lg:grid-cols-12 items-start">
        
        {/* Left column: Staged Products List */}
        <div className="lg:col-span-8 space-y-4">
          {cart.map((item, idx) => (
            <div 
              id={`cart_item_card_${idx}`}
              key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}`}
              className="flex flex-col sm:flex-row items-start sm:items-center justify-between border border-zinc-150 bg-white p-4.5 rounded-2xl gap-4 shadow-sm hover:border-zinc-300 transition-all duration-200"
            >
              {/* Product Info Block */}
              <div className="flex items-center space-x-4">
                <img 
                  referrerPolicy="no-referrer"
                  src={item.product.image} 
                  alt={item.product.name}
                  className="h-18 w-18 rounded-xl object-cover bg-zinc-50 border border-zinc-100 shadow-inner" 
                />
                <div className="text-left">
                  <span className="text-[9px] font-bold tracking-[0.2em] text-[#8C6A15] uppercase font-accent">{item.product.brand}</span>
                  <h3 className="text-xs font-bold text-zinc-950 uppercase tracking-wide mt-0.5 font-accent">{item.product.name}</h3>
                  <div className="flex flex-wrap gap-2 mt-2 text-xs font-accent">
                    <span className="bg-zinc-50 px-2.5 py-0.5 rounded-md border border-zinc-150 text-[9px] font-bold uppercase text-zinc-500">
                      Size: {item.selectedSize}
                    </span>
                    <span className="bg-zinc-50 px-2.5 py-0.5 rounded-md border border-zinc-150 text-[9px] font-bold uppercase text-zinc-500">
                      Color: {item.selectedColor}
                    </span>
                  </div>
                </div>
              </div>

              {/* Adjust Quantity and Pricing Controls */}
              <div className="flex items-center justify-between w-full sm:w-auto gap-6 sm:gap-8 border-t sm:border-t-0 pt-3.5 sm:pt-0 border-zinc-100 font-accent">
                
                {/* Quantity adjusters */}
                <div className="flex items-center space-x-1 bg-zinc-50 rounded-xl p-0.5 border border-zinc-150">
                  <button
                    id={`cart_item_dec_${idx}`}
                    onClick={() => updateCartItemQty(item.product.id, item.selectedSize, item.selectedColor, item.quantity - 1)}
                    className="h-8 w-8 flex items-center justify-center rounded-lg hover:bg-zinc-200 text-zinc-400 hover:text-zinc-900 transition-colors cursor-pointer"
                  >
                    <Minus className="h-3 w-3 stroke-[2.5]" />
                  </button>
                  <span className="text-xs font-bold text-zinc-900 w-5 text-center">{item.quantity}</span>
                  <button
                    id={`cart_item_inc_${idx}`}
                    onClick={() => updateCartItemQty(item.product.id, item.selectedSize, item.selectedColor, item.quantity + 1)}
                    className="h-8 w-8 flex items-center justify-center rounded-lg hover:bg-zinc-200 text-zinc-400 hover:text-zinc-900 transition-colors cursor-pointer"
                  >
                    <Plus className="h-3 w-3 stroke-[2.5]" />
                  </button>
                </div>

                {/* Pricing layout */}
                <div className="text-right min-w-[70px]">
                  <p className="text-xs font-bold text-zinc-950">${item.product.price * item.quantity}</p>
                  <p className="text-[9px] text-zinc-400 font-medium">${item.product.price} each</p>
                </div>

                {/* Trash delete action */}
                <button
                  id={`cart_item_del_${idx}`}
                  onClick={() => removeFromCart(item.product.id, item.selectedSize, item.selectedColor)}
                  className="text-zinc-300 hover:text-red-500 p-2 rounded-lg hover:bg-zinc-50 transition-colors cursor-pointer"
                >
                  <Trash2 className="h-4 w-4 stroke-[1.8]" />
                </button>

              </div>

            </div>
          ))}

          {/* Quick-Commerce Dispatch Lock Advice */}
          <div className="rounded-2xl border border-dashed border-zinc-200 bg-zinc-50/50 p-4.5 flex items-start space-x-3 text-xs text-zinc-450 leading-relaxed font-accent">
            <Zap className="h-4.5 w-4.5 text-[#8C6A15] shrink-0 mt-0.5" />
            <span>
              <strong className="text-zinc-950 font-bold uppercase">⚡ Regional Stage Locked</strong>: These selected drops are reserved at our closest metro coordinate. Staging reserves them for immediate courier allocation within your 60-minute trial packet window.
            </span>
          </div>
        </div>

        {/* Right column: Try & Buy Mode, Price Summary */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Try & Buy Active Card */}
          <div className="rounded-3xl border border-amber-100 bg-[#FFFDF0] p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4 font-accent">
              <div className="flex items-center space-x-2">
                <Sparkles className="h-4 w-4 text-[#8C6A15]" />
                <h3 className="font-bold text-xs uppercase tracking-wider text-zinc-950">Try &amp; Buy Service</h3>
              </div>
              
              {/* Toggle slider */}
              <button
                id="cart_try_buy_toggle"
                onClick={() => setTryAndBuyEnabled(!tryAndBuyEnabled)}
                className={`relative inline-flex h-5 w-10 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  tryAndBuyEnabled ? 'bg-zinc-900' : 'bg-zinc-200'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                    tryAndBuyEnabled ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            <p className="text-xs text-zinc-500 leading-relaxed font-sans font-medium text-left">
              Activate this option to have our courier fetch duplicate <strong className="text-zinc-900">adjacent sizes</strong> of each staged silhouette to your mirror. Zero alternate fitting fees. Keep what fits.
            </p>

            {tryAndBuyEnabled && (
              <div className="mt-4 rounded-xl bg-zinc-900 text-white p-3 text-[10px] font-bold shadow-sm font-accent text-center uppercase tracking-wider">
                🎉 Try &amp; Buy active: Alternate fee waived.
              </div>
            )}
          </div>

          {/* Pricing totals */}
          <div className="rounded-3xl border border-zinc-150 bg-white p-6 shadow-sm">
            <h3 className="text-[9px] font-bold uppercase tracking-widest text-zinc-400 mb-5 font-accent text-left">Pricing Summary</h3>
            
            <div className="space-y-4 pb-4 border-b border-zinc-100 text-xs font-accent text-left">
              <div className="flex justify-between">
                <span className="text-zinc-500 font-semibold">Subtotal</span>
                <span className="font-bold text-zinc-900">${subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500 font-semibold">Express Transit</span>
                <span>
                  {deliveryFee === 0 ? (
                    <span className="text-[#8C6A15] font-bold uppercase text-[10px] tracking-wider">FREE</span>
                  ) : (
                    <span className="font-bold text-zinc-900">${deliveryFee}</span>
                  )}
                </span>
              </div>
              {tryAndBuyEnabled && (
                <div className="flex justify-between">
                  <span className="text-zinc-500 font-semibold">Duplicated alternates fee</span>
                  <span className="text-[#8C6A15] font-bold uppercase text-[10px] tracking-wider">WAIVED</span>
                </div>
              )}
            </div>

            {/* Total */}
            <div className="flex justify-between items-center pt-4 mb-6 font-accent">
              <span className="text-[10px] font-bold text-zinc-950 uppercase tracking-widest">Total Charge</span>
              <span className="text-xl font-bold text-zinc-950">${total}</span>
            </div>

            {/* Checkout Trigger */}
            <button
              id="cart_checkout_btn"
              onClick={() => setActivePage('checkout')}
              className="w-full flex items-center justify-center space-x-2 rounded-full bg-zinc-950 hover:bg-black text-white px-8 py-4 text-[10px] font-bold uppercase tracking-widest transition-all cursor-pointer shadow-md font-accent border border-zinc-950"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="h-4 w-4 stroke-[2]" />
            </button>

            {/* Guarantees desk */}
            <div className="mt-5 space-y-3 pt-4 border-t border-zinc-100 text-[9px] text-zinc-400 font-bold font-accent text-left">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="h-4 w-4 text-zinc-400" />
                <span>Next-Generation PCI SSL checkout encryption</span>
              </div>
              <div className="flex items-center space-x-2">
                <HelpCircle className="h-4 w-4 text-zinc-400" />
                <span>Need support? Contact micro-hub (1-800-NEXKART)</span>
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
