import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { OrderStatus } from '../types';
import { Check, Zap, MapPin, Truck, ChevronRight, Play, ShoppingBag } from 'lucide-react';
import { motion } from 'motion/react';

export const OrderTracking: React.FC = () => {
  const { orders, selectedOrderId, updateOrderStatus, setActivePage } = useApp();

  // Find order
  const order = orders.find(o => o.id === selectedOrderId) || orders[0];

  const [minsLeft, setMinsLeft] = useState(25);

  // Countdown simulation
  useEffect(() => {
    if (!order) return;
    const interval = setInterval(() => {
      setMinsLeft(prev => (prev > 1 ? prev - 1 : 1));
    }, 45000); // subtract a minute every 45s for realism
    return () => clearInterval(interval);
  }, [order]);

  if (!order) {
    return (
      <div id="tracking_empty_view" className="mx-auto max-w-md px-4 py-16 text-center text-white pb-24">
        <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-zinc-900 border border-zinc-800 mx-auto mb-6">
          <Truck className="h-10 w-10 text-bento-accent" />
        </div>
        <h2 className="text-xl font-black uppercase tracking-tight text-white italic">No Active Orders</h2>
        <p className="mt-2 text-sm text-zinc-400">
          You don't have any fashion drops on the way right now. Shop something beautiful first!
        </p>
        <button
          onClick={() => setActivePage('home')}
          className="mt-8 w-full rounded-full bg-bento-accent px-8 py-4 text-xs font-black uppercase tracking-widest text-black hover:bg-white transition-all cursor-pointer"
        >
          Explore Latest Drops
        </button>
      </div>
    );
  }

  // Active status step calculation
  const statusSteps: { key: OrderStatus; label: string; desc: string }[] = [
    { key: 'Received', label: 'Order Confirmed', desc: 'Securely received at local hub' },
    { key: 'Packed', label: 'Packed & Sealed', desc: 'Rider is picking up trial bag' },
    { key: 'Out for Delivery', label: 'Out for Delivery', desc: '⚡ Delivery partner is speeding over' },
    { key: 'Delivered', label: 'Handover Completed', desc: 'Items accepted and tried' }
  ];

  const getStatusIndex = (currentStatus: OrderStatus) => {
    return statusSteps.findIndex(s => s.key === currentStatus);
  };

  const activeIdx = getStatusIndex(order.status);

  // Manual simulation helper for immediate feedback
  const handleFastForward = (nextStatus: OrderStatus) => {
    updateOrderStatus(order.id, nextStatus);
  };

  return (
    <div id="tracking_view" className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:px-8 pb-24 text-white">
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 border-b border-zinc-800 pb-5 gap-4">
        <div>
          <span className="text-[10px] font-black tracking-widest text-bento-accent uppercase">Speed delivery in progress</span>
          <h1 className="text-2xl font-black uppercase tracking-tight text-white mt-1 italic">
            Track Drop <span className="text-zinc-500">#{order.id}</span>
          </h1>
        </div>

        {/* Big countdown ETA */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-3 flex items-center space-x-3 w-full sm:w-auto">
          <Zap className="h-6 w-6 text-bento-accent fill-bento-accent/20 animate-pulse" />
          <div>
            <p className="text-[9px] font-black text-zinc-500 uppercase tracking-widest">Guaranteed ETA</p>
            <p className="text-sm font-black text-white">{minsLeft} Mins Left • <span className="text-bento-accent">{order.estimatedDeliveryTime}</span></p>
          </div>
        </div>
      </div>

      {/* Interactive simulation panel (Extremely useful for demos!) */}
      <div id="tracking_simulator_hub" className="mb-8 rounded-2xl border border-dashed border-zinc-800 bg-zinc-900/50 p-4">
        <div className="flex items-center space-x-2 mb-3">
          <Play className="h-4 w-4 text-bento-accent fill-bento-accent/20" />
          <h3 className="text-xs font-black uppercase tracking-wider text-white">Quick-Commerce Demo Controller</h3>
        </div>
        <p className="text-[11px] text-zinc-400 mb-3.5 font-sans font-medium">
          Ordinarily, our rider advances in real-time. Use these triggers to manually test the tracking progression instantly:
        </p>
        <div className="flex flex-wrap gap-2.5">
          <button
            id="sim_btn_received"
            onClick={() => handleFastForward('Received')}
            className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider border transition-all cursor-pointer ${
              order.status === 'Received' ? 'bg-bento-accent text-black border-bento-accent' : 'bg-zinc-950 border-zinc-800 text-zinc-455 hover:border-zinc-750'
            }`}
          >
            1. Received
          </button>
          <button
            id="sim_btn_packed"
            onClick={() => handleFastForward('Packed')}
            className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider border transition-all cursor-pointer ${
              order.status === 'Packed' ? 'bg-bento-accent text-black border-bento-accent' : 'bg-zinc-950 border-zinc-800 text-zinc-455 hover:border-zinc-750'
            }`}
          >
            2. Pack Box
          </button>
          <button
            id="sim_btn_out"
            onClick={() => handleFastForward('Out for Delivery')}
            className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider border transition-all cursor-pointer ${
              order.status === 'Out for Delivery' ? 'bg-bento-accent text-black border-bento-accent' : 'bg-zinc-950 border-zinc-800 text-zinc-455 hover:border-zinc-750'
            }`}
          >
            3. Out for Delivery
          </button>
          <button
            id="sim_btn_delivered"
            onClick={() => handleFastForward('Delivered')}
            className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider border transition-all cursor-pointer ${
              order.status === 'Delivered' ? 'bg-bento-accent text-black border-bento-accent' : 'bg-zinc-950 border-zinc-800 text-zinc-455 hover:border-zinc-750'
            }`}
          >
            4. Handover Done
          </button>
        </div>
      </div>

      {/* Main timeline visual card */}
      <div className="grid gap-6 md:grid-cols-12 mb-10">
        
        {/* Left 7 cols: Timeline */}
        <div className="md:col-span-8 rounded-3xl border border-zinc-800 bg-zinc-900 p-6 flex flex-col justify-between">
          <div className="space-y-8 relative before:absolute before:left-3.5 before:top-4 before:bottom-4 before:w-0.5 before:bg-zinc-800">
            {statusSteps.map((step, idx) => {
              const isPast = activeIdx >= idx;
              const isCurrent = activeIdx === idx;
              return (
                <div key={step.key} className="flex items-start space-x-4 relative">
                  {/* Step circle index indicator */}
                  <div className={`h-8.5 w-8.5 flex items-center justify-center rounded-xl border text-xs font-black z-10 transition-colors ${
                    isCurrent
                      ? 'bg-bento-accent text-black border-bento-accent shadow-[0_0_15px_rgba(209,255,0,0.3)]'
                      : isPast 
                        ? 'bg-white text-black border-white' 
                        : 'bg-zinc-950 text-zinc-650 border-zinc-800'
                  }`}>
                    {isPast && !isCurrent ? (
                      <Check className="h-4 w-4 stroke-[3px]" />
                    ) : (
                      idx + 1
                    )}
                  </div>

                  {/* Step info copy */}
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <h3 className={`text-sm font-black uppercase tracking-wide italic ${isCurrent ? 'text-bento-accent' : isPast ? 'text-zinc-300' : 'text-zinc-600'}`}>
                        {step.label}
                      </h3>
                      {isCurrent && (
                        <span className="h-2 w-2 rounded-full bg-bento-accent animate-ping"></span>
                      )}
                    </div>
                    <p className={`text-xs mt-1 font-sans font-medium ${isCurrent ? 'text-zinc-300' : isPast ? 'text-zinc-400' : 'text-zinc-650'}`}>
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick-commerce warning */}
          <div className="mt-8 border-t border-zinc-800 pt-5 flex items-center space-x-3 text-[11px] text-zinc-500 font-bold">
            <Zap className="h-4 w-4 text-bento-accent fill-bento-accent/20" />
            <span>NEXKART quick-courier returns automatically on spot if trial sizes fit fails.</span>
          </div>
        </div>

        {/* Right 4 cols: Courier / Ride Meta info */}
        <div className="md:col-span-4 space-y-4">
          
          {/* Rider Profile mock card */}
          <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-5 text-center">
            <p className="text-[9px] font-black text-zinc-500 uppercase tracking-widest">Assigned Courier</p>
            <div className="h-16 w-16 rounded-2xl bg-zinc-950 border border-zinc-800 flex items-center justify-center mx-auto my-3">
              <span className="font-black text-lg text-bento-accent">DM</span>
            </div>
            <h4 className="text-sm font-black text-white italic uppercase">Dillon Miller</h4>
            <p className="text-xs text-zinc-400 mt-0.5 font-bold">⚡ Quick Dispatch Agent</p>
            
            <div className="border-t border-zinc-800 mt-4 pt-3.5 flex justify-center space-x-4">
              <div className="text-center">
                <p className="text-[10px] text-zinc-500 uppercase font-black">Rating</p>
                <p className="text-xs font-black text-white mt-0.5">⭐ 4.98</p>
              </div>
              <div className="text-center border-l border-zinc-800 pl-4">
                <p className="text-[10px] text-zinc-500 uppercase font-black">Trips</p>
                <p className="text-xs font-black text-white mt-0.5">1.2K drops</p>
              </div>
            </div>
          </div>

          {/* Map mock graphic (minimalist vector representation) */}
          <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-5 h-44 relative overflow-hidden flex flex-col justify-between">
            <div className="absolute inset-0 bg-zinc-950">
              {/* Simple grid lines representing streets */}
              <div className="absolute h-0.5 w-full bg-zinc-900/60 top-1/3"></div>
              <div className="absolute h-0.5 w-full bg-zinc-900/60 top-2/3"></div>
              <div className="absolute w-0.5 h-full bg-zinc-900/60 left-1/3"></div>
              <div className="absolute w-0.5 h-full bg-zinc-900/60 left-2/3"></div>
              
              {/* Dynamic blinking courier dot */}
              <motion.div 
                animate={{ 
                  x: [40, 120, 200, 160], 
                  y: [30, 80, 110, 60] 
                }}
                transition={{ repeat: Infinity, duration: 18 }}
                className="absolute h-3.5 w-3.5 rounded-full bg-bento-accent border-2 border-black shadow-[0_0_10px_rgba(209,255,0,0.5)] z-20"
              />

              {/* Destination Point */}
              <div className="absolute right-8 top-12 flex flex-col items-center">
                <MapPin className="h-5 w-5 text-red-500 fill-red-500/20" />
                <span className="text-[8px] bg-red-950 text-red-400 font-extrabold px-1 rounded border border-red-900 uppercase">FIT TRIAL</span>
              </div>

              {/* Micro warehouse source */}
              <div className="absolute left-6 bottom-6 flex flex-col items-center">
                <div className="h-4 w-4 rounded-sm bg-bento-accent flex items-center justify-center">
                  <Zap className="h-2.5 w-2.5 text-black fill-black" />
                </div>
                <span className="text-[8px] text-bento-accent mt-0.5 font-black uppercase tracking-wider">NEXKART HUB</span>
              </div>
            </div>

            <p className="relative z-10 text-[9px] font-black bg-black/85 backdrop-blur-sm p-1.5 rounded-xl border border-zinc-800 text-center text-zinc-300 uppercase tracking-widest font-mono">
              G-GPS Radar Feed Live
            </p>
          </div>

        </div>

      </div>

      {/* Accordion / Full Order Details breakdown */}
      <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6">
        <h3 className="font-black text-xs uppercase tracking-wider text-white mb-4 border-b border-zinc-800 pb-3 italic">
          Drop Metadata
        </h3>
        
        <div className="grid gap-6 sm:grid-cols-3 text-xs mb-6">
          <div>
            <p className="text-zinc-500 font-black uppercase text-[9px] tracking-wider">Shipping Destination</p>
            <p className="font-black text-white mt-1 uppercase italic">{order.address.name}</p>
            <p className="text-zinc-450 mt-1 font-medium">{order.address.street}</p>
            <p className="text-zinc-450 mt-0.5 font-medium">{order.address.city}, {order.address.zipCode}</p>
          </div>

          <div>
            <p className="text-zinc-500 font-black uppercase text-[9px] tracking-wider">Dispatch Coordinates</p>
            <p className="font-black text-white mt-1 italic uppercase">NEXKART Darkstore #09</p>
            <p className="text-zinc-450 mt-1 font-medium">High-Speed Dispatch protocol</p>
            <p className="text-bento-accent font-black uppercase mt-1 text-[10px]">60-Minute Guarantee</p>
          </div>

          <div>
            <p className="text-zinc-500 font-black uppercase text-[9px] tracking-wider">Checkout Info</p>
            <p className="font-black text-white mt-1">Paid: ${order.totalAmount}</p>
            <p className="text-zinc-450 mt-1 font-medium">Payment: {order.paymentMethod}</p>
            <p className="text-zinc-500 mt-1 font-bold">Received: {new Date(order.createdAt).toLocaleTimeString()}</p>
          </div>
        </div>

        {/* Ordered items listing */}
        <div className="border-t border-zinc-800 pt-4">
          <p className="text-zinc-500 font-black uppercase text-[9px] tracking-wider mb-3">Items in trial bag</p>
          <div className="space-y-2.5">
            {order.items.map((item, idx) => (
              <div key={idx} className="flex justify-between items-center text-xs">
                <span className="text-white font-black uppercase italic">{item.product.name} (Qty {item.quantity})</span>
                <span className="text-zinc-400 font-mono font-bold text-[10px] bg-zinc-950 border border-zinc-850 px-2 py-0.5 rounded-md">Size {item.selectedSize} | Color {item.selectedColor}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Continue Shopping button */}
        <div className="mt-8 border-t border-zinc-800 pt-5 text-center">
          <button
            onClick={() => setActivePage('home')}
            className="rounded-full bg-zinc-950 border border-zinc-800 hover:border-bento-accent hover:text-white text-[10px] font-black uppercase tracking-widest text-zinc-400 px-8 py-3.5 transition-all cursor-pointer"
          >
            Continue Exploring Drops
          </button>
        </div>

      </div>

    </div>
  );
};
