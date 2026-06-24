import React from 'react';
import { useApp } from '../context/AppContext';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, Zap, ShieldCheck, Sparkles, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';

export const Cart: React.FC = () => {
  const { cart, updateCartItemQty, removeFromCart, tryAndBuyEnabled, setTryAndBuyEnabled, setActivePage } = useApp();

  const subtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const deliveryFee = tryAndBuyEnabled ? 0 : 5; // Free delivery for Try & Buy premium subscribers!
  const total = subtotal + deliveryFee;

  if (cart.length === 0) {
    return (
      <div id="cart_empty_view" className="mx-auto max-w-md px-4 py-16 text-center text-white pb-24">
        <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-zinc-900 border border-zinc-800 mx-auto mb-6">
          <ShoppingBag className="h-10 w-10 text-bento-accent" />
        </div>
        <h2 className="text-xl font-black uppercase tracking-tight text-white italic">Your Bag is Empty</h2>
        <p className="mt-2 text-sm text-zinc-400">
          Looks like you haven't added any fresh streetwear to your trial bag yet. Let's fix that.
        </p>
        <button
          id="cart_empty_explore_btn"
          onClick={() => setActivePage('home')}
          className="mt-8 w-full rounded-full bg-bento-accent px-8 py-4 text-xs font-black uppercase tracking-widest text-black hover:bg-white transition-all cursor-pointer"
        >
          Explore Latest Drops
        </button>
      </div>
    );
  }

  return (
    <div id="cart_active_view" className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 pb-24 text-white">
      
      <h1 className="text-2xl font-black uppercase tracking-tight text-white mb-8 italic">
        Your Trial Bag ({cart.length} drops)
      </h1>

      <div className="grid gap-8 lg:grid-cols-12">
        
        {/* Left column: Product List */}
        <div className="lg:col-span-8 space-y-4">
          {cart.map((item, idx) => (
            <div 
              id={`cart_item_card_${idx}`}
              key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}`}
              className="flex flex-col sm:flex-row items-start sm:items-center justify-between border border-zinc-800 bg-zinc-900 p-4 rounded-2xl gap-4 hover:border-bento-accent transition-colors"
            >
              {/* Product Info Block */}
              <div className="flex items-center space-x-4">
                <img 
                  referrerPolicy="no-referrer"
                  src={item.product.image} 
                  alt={item.product.name}
                  className="h-20 w-20 rounded-xl object-cover bg-zinc-950 border border-zinc-800" 
                />
                <div>
                  <span className="text-[9px] font-black tracking-widest text-bento-accent uppercase">{item.product.brand}</span>
                  <h3 className="text-sm font-black text-white line-clamp-1 italic uppercase">{item.product.name}</h3>
                  <div className="flex flex-wrap gap-2 mt-2 text-xs text-zinc-400">
                    <span className="bg-zinc-950 px-2.5 py-1 rounded-lg border border-zinc-800 text-[9px] font-black uppercase tracking-wider text-zinc-300">
                      Size: {item.selectedSize}
                    </span>
                    <span className="bg-zinc-950 px-2.5 py-1 rounded-lg border border-zinc-800 text-[9px] font-black uppercase tracking-wider text-zinc-300">
                      Color: {item.selectedColor}
                    </span>
                  </div>
                </div>
              </div>

              {/* Adjust Quantity and Pricing Controls */}
              <div className="flex items-center justify-between w-full sm:w-auto gap-6 sm:gap-8 border-t sm:border-t-0 pt-3 sm:pt-0 border-zinc-800">
                
                {/* Quantity buttons */}
                <div className="flex items-center space-x-2 bg-zinc-950 rounded-xl p-1 border border-zinc-800">
                  <button
                    id={`cart_item_dec_${idx}`}
                    onClick={() => updateCartItemQty(item.product.id, item.selectedSize, item.selectedColor, item.quantity - 1)}
                    className="h-8 w-8 flex items-center justify-center rounded-lg hover:bg-zinc-900 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="text-sm font-black text-white w-6 text-center">{item.quantity}</span>
                  <button
                    id={`cart_item_inc_${idx}`}
                    onClick={() => updateCartItemQty(item.product.id, item.selectedSize, item.selectedColor, item.quantity + 1)}
                    className="h-8 w-8 flex items-center justify-center rounded-lg hover:bg-zinc-900 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* Subtotal of item */}
                <div className="text-right">
                  <p className="text-sm font-black text-white">${item.product.price * item.quantity}</p>
                  <p className="text-[10px] text-zinc-500 font-bold">${item.product.price} each</p>
                </div>

                {/* Delete button */}
                <button
                  id={`cart_item_del_${idx}`}
                  onClick={() => removeFromCart(item.product.id, item.selectedSize, item.selectedColor)}
                  className="text-zinc-500 hover:text-red-400 p-2 rounded-lg hover:bg-zinc-950 transition-colors cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>

              </div>

            </div>
          ))}

          {/* Quick-Commerce Prompt */}
          <div className="rounded-2xl border border-dashed border-zinc-800 bg-zinc-900 p-4 flex items-center space-x-3.5 text-xs text-zinc-400">
            <Zap className="h-6 w-6 text-bento-accent fill-bento-accent/20 shrink-0" />
            <span>
              <strong>⚡ Dark-Store Dispatch Ready</strong>: These items are already reserved in your nearest NEXKART dark-store. They will arrive packaged and fresh in under 60 minutes.
            </span>
          </div>
        </div>

        {/* Right column: Order Summary & Try & Buy Mode Toggle */}
        <div className="lg:col-span-4">
          
          {/* Try & Buy Active Card */}
          <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-5 mb-5">
            <div className="flex items-center justify-between mb-3.5">
              <div className="flex items-center space-x-2">
                <Sparkles className="h-5 w-5 text-bento-accent fill-bento-accent/20" />
                <h3 className="font-black text-sm uppercase tracking-wider text-white italic">Try & Buy Mode</h3>
              </div>
              
              {/* Toggle Switch */}
              <button
                id="cart_try_buy_toggle"
                onClick={() => setTryAndBuyEnabled(!tryAndBuyEnabled)}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  tryAndBuyEnabled ? 'bg-bento-accent' : 'bg-zinc-850'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                    tryAndBuyEnabled ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            <p className="text-xs text-zinc-400 leading-relaxed font-sans font-medium">
              Enable to have our rider bring the <strong className="text-bento-accent">sizes above and below</strong> for every item in your cart. Try them at delivery, pay only for what you keep!
            </p>

            {tryAndBuyEnabled && (
              <motion.div 
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-3.5 rounded-xl bg-bento-accent/10 border border-bento-accent/20 p-3 text-[11px] font-bold text-bento-accent"
              >
                🎉 <strong>Try & Buy promo code applied!</strong> Delivery fee waived.
              </motion.div>
            )}
          </div>

          {/* Pricing totals */}
          <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6">
            <h3 className="text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-4 italic">Pricing breakdown</h3>
            
            <div className="space-y-3.5 pb-4 border-b border-zinc-800 text-sm">
              <div className="flex justify-between">
                <span className="text-zinc-400">Bag Subtotal</span>
                <span className="font-black text-white">${subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Hyper-Delivery Dispatch</span>
                <span className="font-black text-white">
                  {deliveryFee === 0 ? (
                    <span className="text-bento-accent uppercase font-mono text-xs font-bold">FREE (Try & Buy)</span>
                  ) : (
                    `$${deliveryFee}`
                  )}
                </span>
              </div>
              {tryAndBuyEnabled && (
                <div className="flex justify-between">
                  <span className="text-zinc-400">Trial Alternates Fee</span>
                  <span className="text-bento-accent font-black uppercase font-mono text-xs">WAIVED</span>
                </div>
              )}
            </div>

            {/* Total */}
            <div className="flex justify-between items-center pt-4 mb-6">
              <span className="text-xs font-black text-white uppercase tracking-wider">Order Total</span>
              <span className="text-2xl font-black text-white">${total}</span>
            </div>

            {/* Checkout CTA */}
            <button
              id="cart_checkout_btn"
              onClick={() => setActivePage('checkout')}
              className="w-full flex items-center justify-center space-x-2.5 rounded-full bg-bento-accent px-8 py-4 text-xs font-black uppercase tracking-widest text-black hover:bg-white transition-all cursor-pointer"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            {/* Guarantees */}
            <div className="mt-5 space-y-3 pt-4 border-t border-zinc-800 text-[10px] text-zinc-500 font-bold">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="h-4 w-4 text-zinc-400" />
                <span>Next-Gen SSL checkout encryption</span>
              </div>
              <div className="flex items-center space-x-2">
                <HelpCircle className="h-4 w-4 text-zinc-400" />
                <span>Questions? Call dispatch (1-800-NEXKART)</span>
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
