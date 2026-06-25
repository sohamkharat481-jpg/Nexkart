import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  User, Mail, Shield, MapPin, Heart, Clock, LogOut, ChevronRight, ShoppingBag, Truck, Calendar 
} from 'lucide-react';
import { motion } from 'motion/react';

export const Profile: React.FC = () => {
  const { currentUser, orders, wishlist, userAddresses, logout, setActivePage, setSelectedOrderId } = useApp();
  const [activeTab, setActiveTab] = useState<'orders' | 'addresses' | 'wishlist'>('orders');

  if (!currentUser) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center">
        <div className="mx-auto max-w-md bg-white border border-zinc-200 rounded-2xl p-8 shadow-sm">
          <User className="h-12 w-12 text-zinc-400 mx-auto mb-4" />
          <h2 className="text-xl font-black uppercase text-zinc-800">Sign In to View Profile</h2>
          <p className="text-zinc-500 font-sans text-xs mt-2">
            You need to be signed in to see your profile details, order history, and saved addresses.
          </p>
          <button 
            onClick={() => setActivePage('auth')}
            className="mt-6 w-full rounded-xl bg-zinc-900 py-3 text-xs font-black uppercase tracking-wider text-white hover:opacity-90 transition-all shadow-sm"
          >
            Go to Authentication
          </button>
        </div>
      </div>
    );
  }

  const defaultAddr = userAddresses.find(a => a.isDefault) || userAddresses[0];

  const formatDate = (isoString: string) => {
    return new Date(isoString).toLocaleDateString([], { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Received':
        return 'bg-blue-50 text-blue-600 border border-blue-100';
      case 'Packed':
        return 'bg-amber-50 text-amber-600 border border-amber-100';
      case 'Out for Delivery':
        return 'bg-purple-50 text-purple-600 border border-purple-100 animate-pulse';
      case 'Delivered':
        return 'bg-green-50 text-green-600 border border-green-100';
      default:
        return 'bg-zinc-50 text-zinc-600 border border-zinc-150';
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 min-h-screen">
      {/* Header Profile Dashboard banner */}
      <div className="bg-zinc-900 rounded-2xl p-6 sm:p-8 text-white relative overflow-hidden mb-8 shadow-md">
        {/* Ambient background decoration */}
        <div className="absolute right-0 top-0 h-40 w-40 bg-bento-accent/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-1/3 h-20 w-40 bg-white/5 rounded-full blur-2xl"></div>

        <div className="flex flex-col sm:flex-row items-center justify-between relative z-10 gap-6">
          <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 text-center sm:text-left">
            <div className="h-16 w-16 bg-bento-accent rounded-2xl flex items-center justify-center text-zinc-950 text-2xl font-black uppercase shadow-lg select-none">
              {currentUser.name[0]}
            </div>
            <div>
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <h1 className="text-xl font-black uppercase tracking-tight text-white sm:text-2xl italic leading-none">{currentUser.name}</h1>
                <span className="inline-flex items-center space-x-1 rounded bg-white/15 px-2.5 py-0.5 text-[8px] font-black uppercase tracking-wider text-bento-accent">
                  <Shield className="h-2.5 w-2.5" />
                  <span>{currentUser.role}</span>
                </span>
              </div>
              <p className="mt-1 font-sans text-xs text-zinc-300 flex items-center justify-center sm:justify-start space-x-1.5 font-medium">
                <Mail className="h-3.5 w-3.5 text-zinc-400" />
                <span>{currentUser.email}</span>
              </p>
            </div>
          </div>

          <button 
            onClick={() => logout()}
            className="inline-flex items-center space-x-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 px-4.5 py-2.5 text-xs font-bold uppercase tracking-wider text-red-300 transition-all shadow-sm"
          >
            <LogOut className="h-4 w-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Left Side: Bento stats / Quicklinks */}
        <div className="lg:col-span-1 space-y-6">
          
          {/* Bento metric boxes */}
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
            
            {/* Orders Metric */}
            <div 
              onClick={() => setActiveTab('orders')}
              className={`rounded-2xl border p-4 flex flex-col justify-between cursor-pointer transition-all ${
                activeTab === 'orders' ? 'border-bento-accent bg-zinc-900/5 shadow-sm' : 'border-zinc-200 bg-white hover:border-zinc-300'
              }`}
            >
              <div className="flex justify-between items-start">
                <span className="text-[9px] font-black tracking-widest text-zinc-400 uppercase">My Drops</span>
                <Clock className="h-4.5 w-4.5 text-zinc-400" />
              </div>
              <p className="mt-4 text-2xl font-black text-zinc-900 leading-none">{orders.length}</p>
              <span className="text-[9px] text-zinc-500 font-bold uppercase mt-1 font-sans">Active & Past Orders</span>
            </div>

            {/* Saved Addresses Metric */}
            <div 
              onClick={() => setActiveTab('addresses')}
              className={`rounded-2xl border p-4 flex flex-col justify-between cursor-pointer transition-all ${
                activeTab === 'addresses' ? 'border-bento-accent bg-zinc-900/5 shadow-sm' : 'border-zinc-200 bg-white hover:border-zinc-300'
              }`}
            >
              <div className="flex justify-between items-start">
                <span className="text-[9px] font-black tracking-widest text-zinc-400 uppercase">Hubs</span>
                <MapPin className="h-4.5 w-4.5 text-zinc-400" />
              </div>
              <p className="mt-4 text-2xl font-black text-zinc-900 leading-none">{userAddresses.length}</p>
              <span className="text-[9px] text-zinc-500 font-bold uppercase mt-1 font-sans">Delivery Addresses</span>
            </div>

            {/* Wishlist Metric */}
            <div 
              onClick={() => setActiveTab('wishlist')}
              className={`rounded-2xl border p-4 flex flex-col justify-between cursor-pointer transition-all ${
                activeTab === 'wishlist' ? 'border-bento-accent bg-zinc-900/5 shadow-sm' : 'border-zinc-200 bg-white hover:border-zinc-300'
              }`}
            >
              <div className="flex justify-between items-start">
                <span className="text-[9px] font-black tracking-widest text-zinc-400 uppercase">Wishlist</span>
                <Heart className="h-4.5 w-4.5 text-zinc-400" />
              </div>
              <p className="mt-4 text-2xl font-black text-zinc-900 leading-none">{wishlist.length}</p>
              <span className="text-[9px] text-zinc-500 font-bold uppercase mt-1 font-sans">Saved Styling Items</span>
            </div>

          </div>

          {/* Quick Info Box: Default Address preview */}
          {defaultAddr && (
            <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5 font-sans">
              <span className="text-[9px] font-black tracking-widest text-zinc-450 uppercase block mb-3.5">🎯 DEFAULT SHIPPING DESTINATION</span>
              <div className="flex items-start space-x-3 text-xs">
                <MapPin className="h-5 w-5 text-bento-accent shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-zinc-800">{defaultAddr.name}</p>
                  <p className="text-zinc-650 mt-1">{defaultAddr.street}</p>
                  <p className="text-zinc-650">{defaultAddr.city}, {defaultAddr.zipCode}</p>
                  <p className="text-zinc-500 font-medium mt-1.5">{defaultAddr.phone}</p>
                </div>
              </div>
              <button 
                onClick={() => setActivePage('addresses')}
                className="mt-4 w-full border border-zinc-200 rounded-xl bg-white py-2 text-[10px] font-black uppercase text-zinc-700 hover:bg-zinc-50 transition-colors flex items-center justify-center space-x-1"
              >
                <span>Edit Addresses</span>
                <ChevronRight className="h-3 w-3" />
              </button>
            </div>
          )}

        </div>

        {/* Right Side: Tab Contents */}
        <div className="lg:col-span-3">
          
          {/* Tab Selection Row */}
          <div className="flex border-b border-zinc-200 mb-6 font-sans">
            <button 
              onClick={() => setActiveTab('orders')}
              className={`py-3 px-4 font-bold text-xs uppercase tracking-wider border-b-2 transition-all ${
                activeTab === 'orders' ? 'border-zinc-900 text-zinc-900' : 'border-transparent text-zinc-500 hover:text-zinc-800'
              }`}
            >
              Order History ({orders.length})
            </button>
            <button 
              onClick={() => setActiveTab('addresses')}
              className={`py-3 px-4 font-bold text-xs uppercase tracking-wider border-b-2 transition-all ${
                activeTab === 'addresses' ? 'border-zinc-900 text-zinc-900' : 'border-transparent text-zinc-500 hover:text-zinc-800'
              }`}
            >
              Addresses ({userAddresses.length})
            </button>
            <button 
              onClick={() => setActiveTab('wishlist')}
              className={`py-3 px-4 font-bold text-xs uppercase tracking-wider border-b-2 transition-all ${
                activeTab === 'wishlist' ? 'border-zinc-900 text-zinc-900' : 'border-transparent text-zinc-500 hover:text-zinc-800'
              }`}
            >
              Wishlist ({wishlist.length})
            </button>
          </div>

          {/* Tab contents */}
          <div>
            
            {/* ORDERS TAB */}
            {activeTab === 'orders' && (
              <div className="space-y-5">
                {orders.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-16 text-center rounded-2xl border border-dashed border-zinc-200 bg-zinc-50 p-6">
                    <ShoppingBag className="h-10 w-10 text-zinc-300 mb-3" />
                    <h3 className="font-bold text-zinc-700">No Orders Placed Yet</h3>
                    <p className="text-zinc-500 text-xs mt-1 max-w-sm font-sans">When you purchase streetwear or sneakers, they will show up here as active tracked delivery drops.</p>
                    <button 
                      onClick={() => setActivePage('home')}
                      className="mt-4 rounded-xl bg-zinc-900 px-5 py-2 text-xs font-bold text-white uppercase"
                    >
                      Browse Products
                    </button>
                  </div>
                ) : (
                  orders.map((order) => (
                    <div key={order.id} className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm font-sans">
                      
                      {/* Top bar */}
                      <div className="flex flex-wrap justify-between items-center pb-4 border-b border-zinc-150 gap-4">
                        <div className="flex items-center space-x-3.5">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-100 text-zinc-800 shrink-0">
                            <Truck className="h-5 w-5" />
                          </div>
                          <div>
                            <div className="flex items-center space-x-2">
                              <span className="font-display font-black text-sm text-zinc-900 italic tracking-tight">{order.id}</span>
                              <span className={`text-[9px] font-black uppercase px-2.5 py-0.5 rounded-full ${getStatusColor(order.status)}`}>
                                {order.status}
                              </span>
                            </div>
                            <div className="text-[10px] text-zinc-400 mt-0.5 flex items-center space-x-1 font-semibold">
                              <Calendar className="h-3 w-3" />
                              <span>{formatDate(order.createdAt)}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center space-x-3">
                          <div className="text-right">
                            <span className="text-[10px] text-zinc-400 uppercase font-bold block leading-none">TOTAL PAID</span>
                            <span className="text-lg font-black text-zinc-900 mt-1 block">${order.totalAmount}</span>
                          </div>
                          {order.status !== 'Delivered' && (
                            <button 
                              onClick={() => {
                                setSelectedOrderId(order.id);
                                setActivePage('tracking');
                              }}
                              className="rounded-xl bg-bento-accent text-zinc-950 px-4 py-2.5 text-xs font-black uppercase tracking-wider hover:opacity-90 transition-all shadow-sm"
                            >
                              Track Drop
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Items */}
                      <div className="py-4 space-y-3.5">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <img 
                                src={item.product.image} 
                                alt={item.product.name} 
                                className="h-11 w-11 rounded-lg object-cover bg-zinc-50"
                                referrerPolicy="no-referrer"
                              />
                              <div>
                                <h4 className="text-xs font-bold text-zinc-800">{item.product.name}</h4>
                                <p className="text-[10px] text-zinc-500 mt-0.5">
                                  Size: <span className="text-zinc-700 font-semibold">{item.selectedSize}</span> | Color: <span className="text-zinc-700 font-semibold">{item.selectedColor}</span> | Qty: <span className="text-zinc-700 font-semibold">{item.quantity}</span>
                                </p>
                              </div>
                            </div>
                            <span className="text-xs font-bold text-zinc-800">${item.product.price * item.quantity}</span>
                          </div>
                        ))}
                      </div>

                      {/* Footer tracking ETA or method */}
                      <div className="border-t border-zinc-150 pt-3.5 flex flex-wrap justify-between text-xs text-zinc-500 font-medium">
                        <div>
                          <span>Paid via: <strong className="text-zinc-700">{order.paymentMethod}</strong></span>
                        </div>
                        <div>
                          {order.status === 'Delivered' ? (
                            <span className="text-green-600 font-bold">Successfully Delivered</span>
                          ) : (
                            <span>Estimated Delivery: <strong className="text-bento-accent-dark font-black">{order.estimatedDeliveryTime}</strong></span>
                          )}
                        </div>
                      </div>

                    </div>
                  ))
                )}
              </div>
            )}

            {/* ADDRESSES TAB */}
            {activeTab === 'addresses' && (
              <div className="space-y-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[10px] font-black tracking-widest text-zinc-400 uppercase">Saved Addresses</span>
                  <button 
                    onClick={() => setActivePage('addresses')}
                    className="text-xs font-black uppercase text-zinc-900 border-b border-zinc-900 pb-0.5 tracking-wider"
                  >
                    Manage / Add New Address
                  </button>
                </div>

                {userAddresses.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center rounded-2xl border border-dashed border-zinc-200 bg-zinc-50 p-6">
                    <MapPin className="h-8 w-8 text-zinc-300 mb-2" />
                    <p className="text-zinc-500 text-xs font-sans">No saved addresses found.</p>
                    <button 
                      onClick={() => setActivePage('addresses')}
                      className="mt-3 text-xs font-bold rounded-xl bg-zinc-900 px-4 py-2 text-white uppercase"
                    >
                      Add Address
                    </button>
                  </div>
                ) : (
                  userAddresses.map((addr) => (
                    <div 
                      key={addr.id} 
                      className={`rounded-2xl border p-4 bg-white flex items-center justify-between ${
                        addr.isDefault ? 'border-bento-accent bg-zinc-900/2 shadow-xs' : 'border-zinc-200'
                      }`}
                    >
                      <div className="flex items-start space-x-3 text-xs">
                        <MapPin className={`h-5 w-5 mt-0.5 ${addr.isDefault ? 'text-bento-accent' : 'text-zinc-400'}`} />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-zinc-850">{addr.name}</span>
                            {addr.isDefault && (
                              <span className="bg-bento-accent/15 px-1.5 py-0.5 text-[8px] font-black uppercase tracking-wider rounded text-zinc-800">Default</span>
                            )}
                          </div>
                          <p className="text-zinc-650 mt-1">{addr.street}</p>
                          <p className="text-zinc-500 mt-0.5">{addr.city}, {addr.zipCode} | {addr.phone}</p>
                        </div>
                      </div>
                      <button 
                        onClick={() => setActivePage('addresses')}
                        className="p-1.5 hover:bg-zinc-100 rounded-lg text-zinc-400 hover:text-zinc-800 transition-colors"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* WISHLIST TAB */}
            {activeTab === 'wishlist' && (
              <div className="space-y-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[10px] font-black tracking-widest text-zinc-400 uppercase font-sans">Wishlisted items</span>
                  <button 
                    onClick={() => setActivePage('wishlist')}
                    className="text-xs font-black uppercase text-zinc-900 border-b border-zinc-900 pb-0.5 tracking-wider"
                  >
                    View Full Wishlist
                  </button>
                </div>

                {wishlist.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center rounded-2xl border border-dashed border-zinc-200 bg-zinc-50 p-6 font-sans">
                    <Heart className="h-8 w-8 text-zinc-300 mb-2" />
                    <p className="text-zinc-500 text-xs">Your wishlist is currently empty.</p>
                    <button 
                      onClick={() => setActivePage('home')}
                      className="mt-3 text-xs font-bold rounded-xl bg-zinc-900 px-4 py-2 text-white uppercase"
                    >
                      Browse Catalog
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                    {wishlist.slice(0, 3).map((product) => (
                      <div 
                        key={product.id}
                        onClick={() => setActivePage('wishlist')}
                        className="rounded-xl border border-zinc-200 bg-white p-2.5 cursor-pointer shadow-sm hover:border-zinc-350 transition-all flex flex-col items-center"
                      >
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          className="h-24 w-full rounded-lg object-cover bg-zinc-50"
                          referrerPolicy="no-referrer"
                        />
                        <p className="font-display font-black text-xs text-zinc-800 mt-2 text-center truncate w-full">{product.name}</p>
                        <p className="text-xs font-bold text-zinc-500 mt-0.5">${product.price}</p>
                      </div>
                    ))}
                    {wishlist.length > 3 && (
                      <div 
                        onClick={() => setActivePage('wishlist')}
                        className="rounded-xl border border-dashed border-zinc-200 bg-zinc-50 p-2.5 cursor-pointer hover:bg-zinc-100 transition-all flex flex-col items-center justify-center text-center"
                      >
                        <span className="text-lg font-black text-zinc-800">+{wishlist.length - 3}</span>
                        <span className="text-[10px] text-zinc-500 uppercase font-black mt-1 font-sans">More Items</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
};
