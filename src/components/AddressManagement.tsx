import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ArrowLeft, MapPin, Plus, Edit2, Trash2, Check, Sparkles, X } from 'lucide-react';
import { SavedAddress } from '../types';
import { motion, AnimatePresence } from 'motion/react';

export const AddressManagement: React.FC = () => {
  const { userAddresses, addUserAddress, updateUserAddress, deleteUserAddress, setDefaultAddress, setActivePage } = useApp();
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);

  // Form states
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [isDefault, setIsDefault] = useState(false);

  const resetForm = () => {
    setName('');
    setPhone('');
    setStreet('');
    setCity('');
    setZipCode('');
    setIsDefault(false);
    setIsEditing(false);
    setEditId(null);
  };

  const handleEditClick = (address: SavedAddress) => {
    setName(address.name);
    setPhone(address.phone);
    setStreet(address.street);
    setCity(address.city);
    setZipCode(address.zipCode);
    setIsDefault(address.isDefault || false);
    setEditId(address.id);
    setIsEditing(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !street || !city || !zipCode) return;

    const addressData = {
      name,
      phone,
      street,
      city,
      zipCode,
      isDefault
    };

    if (editId) {
      updateUserAddress(editId, addressData);
    } else {
      addUserAddress(addressData);
    }
    resetForm();
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4 border-b border-zinc-200 pb-5">
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => setActivePage('profile')}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-800 hover:bg-zinc-50 transition-all shadow-sm"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div>
            <span className="text-[10px] font-black tracking-widest text-bento-accent uppercase">Dispatch Locations</span>
            <h1 className="text-2xl font-black uppercase tracking-tight text-zinc-900 mt-0.5 italic">My Addresses</h1>
          </div>
        </div>

        {!isEditing && (
          <button 
            onClick={() => {
              resetForm();
              setIsEditing(true);
            }}
            className="inline-flex items-center space-x-2 rounded-full bg-zinc-900 px-5 py-2 text-xs font-black uppercase tracking-wider text-white hover:opacity-90 transition-all shadow-md"
          >
            <Plus className="h-4 w-4 text-bento-accent" />
            <span>Add New Address</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Address Form (Slide in or show when active) */}
        <div className={`lg:col-span-1 ${isEditing ? 'block' : 'hidden lg:block'}`}>
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sticky top-24">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-black uppercase text-zinc-850 flex items-center space-x-2">
                <MapPin className="h-5 w-5 text-bento-accent" />
                <span>{editId ? 'Edit Address' : 'New Address'}</span>
              </h2>
              {isEditing && (
                <button 
                  onClick={resetForm}
                  className="p-1 rounded-full text-zinc-400 hover:bg-zinc-100 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              )}
            </div>

            {(!isEditing && !editId) ? (
              <div className="text-center py-12 text-zinc-400">
                <p className="text-xs font-sans font-medium">Click "Add New Address" or edit an existing one to update your delivery locations.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 font-sans">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1.5">Recipient Name</label>
                  <input 
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Alex Mercer"
                    className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-xs text-zinc-800 focus:border-bento-accent focus:bg-white focus:outline-none transition-all font-medium"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1.5">Phone Number</label>
                  <input 
                    type="text"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. +1 (555) 234-5678"
                    className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-xs text-zinc-800 focus:border-bento-accent focus:bg-white focus:outline-none transition-all font-medium"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1.5">Street Address</label>
                  <input 
                    type="text"
                    required
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                    placeholder="e.g. 742 Evergreen Terrace"
                    className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-xs text-zinc-800 focus:border-bento-accent focus:bg-white focus:outline-none transition-all font-medium"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1.5">City</label>
                    <input 
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g. Springfield"
                      className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-xs text-zinc-800 focus:border-bento-accent focus:bg-white focus:outline-none transition-all font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1.5">Zip Code</label>
                    <input 
                      type="text"
                      required
                      value={zipCode}
                      onChange={(e) => setZipCode(e.target.value)}
                      placeholder="e.g. 97477"
                      className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-xs text-zinc-800 focus:border-bento-accent focus:bg-white focus:outline-none transition-all font-medium"
                    />
                  </div>
                </div>

                <div className="flex items-center space-x-3.5 pt-2">
                  <input 
                    id="isDefaultCheckbox"
                    type="checkbox"
                    checked={isDefault}
                    onChange={(e) => setIsDefault(e.target.checked)}
                    className="h-4.5 w-4.5 rounded border-zinc-200 text-bento-accent focus:ring-bento-accent"
                  />
                  <label htmlFor="isDefaultCheckbox" className="text-xs text-zinc-600 font-bold select-none cursor-pointer">
                    Set as Default Delivery Address
                  </label>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-4">
                  <button 
                    type="submit"
                    className="w-full inline-flex items-center justify-center space-x-2 rounded-xl bg-zinc-900 py-3 text-xs font-black uppercase tracking-wider text-white hover:opacity-90 transition-all shadow-md"
                  >
                    <Sparkles className="h-4 w-4 text-bento-accent" />
                    <span>Save</span>
                  </button>
                  <button 
                    type="button"
                    onClick={resetForm}
                    className="w-full border border-zinc-200 rounded-xl py-3 text-xs font-bold text-zinc-600 hover:bg-zinc-50 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Addresses List */}
        <div className="lg:col-span-2">
          {userAddresses.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center rounded-2xl border border-dashed border-zinc-200 bg-zinc-50 p-8">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-zinc-100 text-zinc-400 mb-4">
                <MapPin className="h-8 w-8 stroke-[1.5]" />
              </div>
              <h2 className="text-lg font-black uppercase text-zinc-850">No Addresses Registered</h2>
              <p className="mt-2 text-sm text-zinc-500 max-w-sm font-sans">
                You haven't saved any shipping addresses yet. Add one to enable rapid 60-minute direct checkout.
              </p>
              <button 
                onClick={() => setIsEditing(true)}
                className="mt-6 inline-flex items-center space-x-2 rounded-full bg-zinc-900 px-6 py-2.5 text-xs font-black uppercase tracking-wider text-white hover:opacity-90 transition-all shadow-md"
              >
                <Plus className="h-4 w-4 text-bento-accent" />
                <span>Add Your First Address</span>
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <AnimatePresence>
                {userAddresses.map((address) => (
                  <motion.div 
                    key={address.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className={`rounded-2xl border p-5 bg-white transition-all shadow-sm ${
                      address.isDefault 
                        ? 'border-bento-accent shadow-[0_0_15px_rgba(249,226,126,0.1)]' 
                        : 'border-zinc-200 hover:border-zinc-350'
                    }`}
                  >
                    <div className="flex justify-between items-start gap-4">
                      <div className="flex items-start space-x-3.5">
                        <div className={`mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                          address.isDefault ? 'bg-bento-accent text-zinc-900' : 'bg-zinc-100 text-zinc-500'
                        }`}>
                          <MapPin className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-sans text-sm font-bold text-zinc-800">{address.name}</span>
                            {address.isDefault && (
                              <span className="inline-flex items-center space-x-1 rounded bg-bento-accent/10 border border-bento-accent/20 px-2 py-0.5 text-[8px] font-black uppercase tracking-wider text-bento-accent-dark font-sans">
                                <Check className="h-2.5 w-2.5" />
                                <span>Default Address</span>
                              </span>
                            )}
                          </div>
                          
                          <p className="mt-1.5 font-sans text-xs text-zinc-650 font-medium">{address.street}</p>
                          <p className="font-sans text-xs text-zinc-650 font-medium">{address.city}, {address.zipCode}</p>
                          <p className="mt-2 font-sans text-xs text-zinc-500 font-semibold">{address.phone}</p>
                        </div>
                      </div>

                      {/* Controls */}
                      <div className="flex items-center space-x-1.5 shrink-0">
                        {!address.isDefault && (
                          <button 
                            onClick={() => setDefaultAddress(address.id)}
                            className="hidden sm:inline-flex items-center space-x-1 border border-zinc-200 rounded-full px-3 py-1 text-[10px] font-black uppercase text-zinc-600 hover:bg-zinc-50 transition-colors"
                          >
                            Set Default
                          </button>
                        )}
                        <button 
                          onClick={() => handleEditClick(address)}
                          className="p-2 border border-zinc-150 rounded-xl text-zinc-500 hover:text-zinc-800 hover:bg-zinc-50 transition-all"
                          title="Edit Address"
                        >
                          <Edit2 className="h-4 w-4" />
                        </button>
                        <button 
                          onClick={() => deleteUserAddress(address.id)}
                          className="p-2 border border-zinc-150 rounded-xl text-zinc-400 hover:text-red-500 hover:border-red-100 hover:bg-red-50 transition-all"
                          title="Delete Address"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
