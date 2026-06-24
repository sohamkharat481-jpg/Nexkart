import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { ShippingAddress, Order } from '../types';
import { 
  ChevronLeft, 
  MapPin, 
  CreditCard, 
  Landmark, 
  Truck, 
  Zap, 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  Lock, 
  ShieldCheck, 
  Building2, 
  QrCode, 
  AlertCircle, 
  ArrowRight,
  RefreshCw,
  PhoneCall,
  Map,
  BadgePercent,
  Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const SAVED_ADDRESSES = [
  {
    id: 'home-saved',
    label: '🏠 Home Coordinate (Saved)',
    name: 'Alex Mercer',
    phone: '+1 (555) 234-5678',
    street: '742 Evergreen Terrace',
    city: 'Springfield',
    zipCode: '97477'
  },
  {
    id: 'work-saved',
    label: '💼 Creative Studio Office (Saved)',
    name: 'Alex Mercer',
    phone: '+1 (555) 987-6543',
    street: '100 Infinite Loop, Cupertino',
    city: 'Silicon Valley',
    zipCode: '95014'
  },
  {
    id: 'custom',
    label: '📍 Register Custom Coordinates',
    name: '',
    phone: '',
    street: '',
    city: '',
    zipCode: ''
  }
];

const POPULAR_BANKS = [
  { id: 'chase', name: 'Chase Bank', logo: '🏛️' },
  { id: 'boa', name: 'Bank of America', logo: '🏦' },
  { id: 'wf', name: 'Wells Fargo', logo: '💵' },
  { id: 'citi', name: 'Citibank', logo: '💳' },
  { id: 'capone', name: 'Capital One', logo: '📈' },
];

export const Checkout: React.FC = () => {
  const { cart, tryAndBuyEnabled, createOrder, setActivePage, setSelectedOrderId } = useApp();

  // Step state: 'form' | 'gateway' | 'success' | 'confirmation'
  const [checkoutStep, setCheckoutStep] = useState<'form' | 'gateway' | 'success' | 'confirmation'>('form');
  
  // Address parameters
  const [selectedAddressId, setSelectedAddressId] = useState<string>('home-saved');
  const [address, setAddress] = useState<ShippingAddress>({
    name: 'Alex Mercer',
    phone: '+1 (555) 234-5678',
    street: '742 Evergreen Terrace',
    city: 'Springfield',
    zipCode: '97477'
  });

  // Payment selections
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'Credit Card' | 'Debit Card' | 'Net Banking' | 'Cash on Delivery'>('UPI');
  
  // Form error/validation state
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Simulated gateway parameters
  const [gatewaySubStep, setGatewaySubStep] = useState<'idle' | 'authorizing' | 'netbanking_login'>('idle');
  const [upiId, setUpiId] = useState('alex@okaxis');
  const [cardNumber, setCardNumber] = useState('4532 7812 9014 5621');
  const [cardHolder, setCardHolder] = useState('ALEX MERCER');
  const [cardExpiry, setCardExpiry] = useState('09/29');
  const [cardCvv, setCardCvv] = useState('382');
  const [cardFocusedField, setCardFocusedField] = useState<'front' | 'back'>('front');
  const [selectedBank, setSelectedBank] = useState('chase');
  const [bankUsername, setBankUsername] = useState('alex_mercer_demo');
  const [bankPassword, setBankPassword] = useState('••••••••••••');

  // Completed receipt parameters
  const [createdOrder, setCreatedOrder] = useState<Order | null>(null);
  const [transactionId, setTransactionId] = useState('');
  const [redirectCount, setRedirectCount] = useState(3);

  const subtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const deliveryFee = tryAndBuyEnabled ? 0 : 5;
  const total = subtotal + deliveryFee;

  // Sync chosen Saved Address to inputs
  const handleAddressSelect = (id: string) => {
    setSelectedAddressId(id);
    const matched = SAVED_ADDRESSES.find(sa => sa.id === id);
    if (matched) {
      setAddress({
        name: matched.name,
        phone: matched.phone,
        street: matched.street,
        city: matched.city,
        zipCode: matched.zipCode
      });
    }
    if (errorMessage) setErrorMessage(null);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setAddress(prev => ({ ...prev, [name]: value }));
    setSelectedAddressId('custom'); // revert to custom marker on manual editing
    if (errorMessage) setErrorMessage(null);
  };

  // Live card brand detection helper
  const getCardType = (num: string) => {
    const clean = num.replace(/\s+/g, '');
    if (clean.startsWith('4')) return 'Visa';
    if (clean.startsWith('5')) return 'Mastercard';
    if (clean.startsWith('3')) return 'American Express';
    return 'Credit';
  };

  // Submit main coordinates & advance to payment processor
  const handleProceedToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!address.name || !address.phone || !address.street || !address.city || !address.zipCode) {
      setErrorMessage('Please fill out all delivery coordinate fields before dispatching.');
      return;
    }
    setErrorMessage(null);

    if (paymentMethod === 'Cash on Delivery') {
      // COD bypasses interactive gateway steps as no upfront card/UPI Auth is required
      setGatewaySubStep('authorizing');
      setCheckoutStep('gateway');
      setTimeout(() => {
        const orderRes = createOrder(address, paymentMethod);
        setCreatedOrder(orderRes);
        setTransactionId(`TXN-COD-${Math.floor(100000 + Math.random() * 900000)}`);
        setGatewaySubStep('idle');
        setCheckoutStep('success');
      }, 1200);
    } else {
      // Show payment authorization gateway
      setCheckoutStep('gateway');
    }
  };

  // Simulate payment processing authorization
  const handleAuthorizePayment = () => {
    setGatewaySubStep('authorizing');
    // Simulate payment bank/network clearing latency
    setTimeout(() => {
      const orderRes = createOrder(address, paymentMethod);
      setCreatedOrder(orderRes);
      setTransactionId(`TXN-NET-${Math.floor(100000000 + Math.random() * 900000000)}`);
      setGatewaySubStep('idle');
      setCheckoutStep('success');
    }, 1800);
  };

  // Countdown timer redirect on transaction success
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (checkoutStep === 'success') {
      setRedirectCount(3);
      timer = setInterval(() => {
        setRedirectCount(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            setCheckoutStep('confirmation');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [checkoutStep]);

  // Handle immediate manual success acknowledgment
  const handleManualConfirmationProceed = () => {
    setCheckoutStep('confirmation');
  };

  const handleOpenTracker = () => {
    if (createdOrder) {
      setSelectedOrderId(createdOrder.id);
      setActivePage('tracking');
    }
  };

  if (cart.length === 0 && checkoutStep === 'form') {
    return (
      <div id="checkout_empty_view" className="mx-auto max-w-md px-4 py-16 text-center text-white pb-24">
        <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-zinc-900 border border-zinc-800 mx-auto mb-6">
          <Truck className="h-10 w-10 text-bento-accent" />
        </div>
        <h2 className="text-xl font-black uppercase tracking-tight text-white italic">Checkout Blocked</h2>
        <p className="mt-2 text-sm text-zinc-400 font-sans font-medium">
          Your shopping bag is empty. Please add some trending streetwear products before checking out.
        </p>
        <button
          onClick={() => setActivePage('home')}
          className="mt-8 w-full rounded-full bg-bento-accent px-8 py-4 text-xs font-black uppercase tracking-widest text-black hover:bg-white transition-all cursor-pointer font-bold"
        >
          Browse Collection
        </button>
      </div>
    );
  }

  return (
    <div id="checkout_view" className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 pb-24 text-white">
      
      {/* Dynamic Header & Progress Map */}
      {checkoutStep === 'form' && (
        <>
          <button 
            id="checkout_back_btn"
            onClick={() => setActivePage('cart')}
            className="mb-6 flex items-center space-x-1.5 text-[10px] font-black tracking-widest uppercase text-zinc-500 hover:text-bento-accent transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Back to Shopping Bag</span>
          </button>
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 border-b border-zinc-800 pb-5 gap-4">
            <div>
              <span className="text-[9px] font-black tracking-widest text-bento-accent uppercase">Secure Commerce Portal</span>
              <h1 className="text-2xl font-black uppercase tracking-tight text-white mt-1 italic">Order Dispatching</h1>
            </div>
            
            {/* Step Indicators */}
            <div className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-wider text-zinc-500">
              <span className="text-bento-accent">01 Address</span>
              <span>•</span>
              <span>02 Gateway Auth</span>
              <span>•</span>
              <span>03 Receipt</span>
            </div>
          </div>
        </>
      )}

      {/* STEP 1: FORM OR GATEWAY SELECTOR */}
      {checkoutStep === 'form' && (
        <form onSubmit={handleProceedToPayment} className="grid gap-8 lg:grid-cols-12">
          
          {/* Left Side: Address Selection and Form */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Address Selector Cards (SAVED vs CUSTOM) */}
            <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6 shadow-xl">
              <div className="flex items-center space-x-2.5 mb-5 border-b border-zinc-800 pb-3.5">
                <MapPin className="h-5 w-5 text-bento-accent" />
                <h2 className="font-black text-xs uppercase tracking-wider text-white italic">Address Coordinates</h2>
              </div>

              {/* Address Quick Chips */}
              <div className="grid gap-3 sm:grid-cols-3 mb-6">
                {SAVED_ADDRESSES.map((sa) => (
                  <div
                    key={sa.id}
                    id={`saved_address_btn_${sa.id}`}
                    onClick={() => handleAddressSelect(sa.id)}
                    className={`cursor-pointer rounded-2xl border p-4.5 text-left transition-all ${
                      selectedAddressId === sa.id
                        ? 'border-bento-accent bg-zinc-950 text-bento-accent'
                        : 'border-zinc-800 bg-zinc-950/45 text-zinc-400 hover:border-zinc-700 hover:bg-zinc-950'
                    }`}
                  >
                    <p className="text-[10px] font-black uppercase tracking-wider text-white truncate">{sa.label}</p>
                    {sa.street ? (
                      <div className="text-[10px] text-zinc-500 mt-2 font-sans font-medium line-clamp-2">
                        <p>{sa.name}</p>
                        <p className="truncate">{sa.street}, {sa.city}</p>
                      </div>
                    ) : (
                      <p className="text-[10px] text-zinc-500 mt-2 font-sans font-medium">Input custom shipping fields</p>
                    )}
                  </div>
                ))}
              </div>

              {/* Actual Fields (populated live) */}
              <div className="space-y-4">
                <div>
                  <label className="block text-[9px] font-black uppercase tracking-widest text-zinc-500 mb-2">Recipient Name</label>
                  <input 
                    id="checkout_input_name"
                    type="text" 
                    name="name"
                    value={address.name}
                    onChange={handleInputChange}
                    required
                    placeholder="e.g. Alex Mercer"
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3.5 text-xs text-white focus:border-bento-accent focus:outline-none transition-colors font-medium font-sans"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-[9px] font-black uppercase tracking-widest text-zinc-500 mb-2">Contact Number</label>
                    <input 
                      id="checkout_input_phone"
                      type="tel" 
                      name="phone"
                      value={address.phone}
                      onChange={handleInputChange}
                      required
                      placeholder="e.g. +1 555-0199"
                      className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3.5 text-xs text-white focus:border-bento-accent focus:outline-none transition-colors font-medium font-sans"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] font-black uppercase tracking-widest text-zinc-500 mb-2">Street Address</label>
                    <input 
                      id="checkout_input_street"
                      type="text" 
                      name="street"
                      value={address.street}
                      onChange={handleInputChange}
                      required
                      placeholder="e.g. 120 Street Lane"
                      className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3.5 text-xs text-white focus:border-bento-accent focus:outline-none transition-colors font-medium font-sans"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-[9px] font-black uppercase tracking-widest text-zinc-500 mb-2">City</label>
                    <input 
                      id="checkout_input_city"
                      type="text" 
                      name="city"
                      value={address.city}
                      onChange={handleInputChange}
                      required
                      placeholder="e.g. Los Angeles"
                      className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3.5 text-xs text-white focus:border-bento-accent focus:outline-none transition-colors font-medium font-sans"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] font-black uppercase tracking-widest text-zinc-500 mb-2">ZIP Code</label>
                    <input 
                      id="checkout_input_zip"
                      type="text" 
                      name="zipCode"
                      value={address.zipCode}
                      onChange={handleInputChange}
                      required
                      placeholder="e.g. 90210"
                      className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3.5 text-xs text-white focus:border-bento-accent focus:outline-none transition-colors font-medium font-sans"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Method Selector Grid */}
            <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6 shadow-xl">
              <div className="flex items-center space-x-2.5 mb-5 border-b border-zinc-800 pb-3.5">
                <CreditCard className="h-5 w-5 text-bento-accent" />
                <h2 className="font-black text-xs uppercase tracking-wider text-white italic">Payment Method Protocol</h2>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-5">
                {/* UPI Option */}
                <div 
                  id="payment_opt_upi"
                  onClick={() => setPaymentMethod('UPI')}
                  className={`cursor-pointer rounded-2xl border p-4 text-center transition-all flex flex-col justify-between items-center ${
                    paymentMethod === 'UPI' 
                      ? 'border-bento-accent bg-zinc-950 text-bento-accent shadow-[0_0_15px_rgba(209,255,0,0.1)]' 
                      : 'border-zinc-800 bg-zinc-950/45 text-zinc-500 hover:border-zinc-700'
                  }`}
                >
                  <Zap className={`h-5 w-5 mb-2 ${paymentMethod === 'UPI' ? 'text-bento-accent fill-bento-accent' : 'text-zinc-500'}`} />
                  <p className="text-[10px] font-black uppercase tracking-wider text-white">UPI App</p>
                  <span className="text-[8px] text-zinc-500 mt-1.5 leading-tight font-sans">Instant QR</span>
                </div>

                {/* Credit Card Option */}
                <div 
                  id="payment_opt_cc"
                  onClick={() => setPaymentMethod('Credit Card')}
                  className={`cursor-pointer rounded-2xl border p-4 text-center transition-all flex flex-col justify-between items-center ${
                    paymentMethod === 'Credit Card' 
                      ? 'border-bento-accent bg-zinc-950 text-bento-accent shadow-[0_0_15px_rgba(209,255,0,0.1)]' 
                      : 'border-zinc-800 bg-zinc-950/45 text-zinc-500 hover:border-zinc-700'
                  }`}
                >
                  <CreditCard className={`h-5 w-5 mb-2 ${paymentMethod === 'Credit Card' ? 'text-bento-accent' : 'text-zinc-500'}`} />
                  <p className="text-[10px] font-black uppercase tracking-wider text-white">Credit Card</p>
                  <span className="text-[8px] text-zinc-500 mt-1.5 leading-tight font-sans">Sleek Form</span>
                </div>

                {/* Debit Card Option */}
                <div 
                  id="payment_opt_dc"
                  onClick={() => setPaymentMethod('Debit Card')}
                  className={`cursor-pointer rounded-2xl border p-4 text-center transition-all flex flex-col justify-between items-center ${
                    paymentMethod === 'Debit Card' 
                      ? 'border-bento-accent bg-zinc-950 text-bento-accent shadow-[0_0_15px_rgba(209,255,0,0.1)]' 
                      : 'border-zinc-800 bg-zinc-950/45 text-zinc-500 hover:border-zinc-700'
                  }`}
                >
                  <CreditCard className={`h-5 w-5 mb-2 ${paymentMethod === 'Debit Card' ? 'text-bento-accent' : 'text-zinc-500'}`} />
                  <p className="text-[10px] font-black uppercase tracking-wider text-white">Debit Card</p>
                  <span className="text-[8px] text-zinc-500 mt-1.5 leading-tight font-sans">Direct Secure</span>
                </div>

                {/* Net Banking */}
                <div 
                  id="payment_opt_nb"
                  onClick={() => setPaymentMethod('Net Banking')}
                  className={`cursor-pointer rounded-2xl border p-4 text-center transition-all flex flex-col justify-between items-center ${
                    paymentMethod === 'Net Banking' 
                      ? 'border-bento-accent bg-zinc-950 text-bento-accent shadow-[0_0_15px_rgba(209,255,0,0.1)]' 
                      : 'border-zinc-800 bg-zinc-950/45 text-zinc-500 hover:border-zinc-700'
                  }`}
                >
                  <Building2 className={`h-5 w-5 mb-2 ${paymentMethod === 'Net Banking' ? 'text-bento-accent' : 'text-zinc-500'}`} />
                  <p className="text-[10px] font-black uppercase tracking-wider text-white">Net Banking</p>
                  <span className="text-[8px] text-zinc-500 mt-1.5 leading-tight font-sans">Bank Direct</span>
                </div>

                {/* Cash on Delivery */}
                <div 
                  id="payment_opt_cod"
                  onClick={() => setPaymentMethod('Cash on Delivery')}
                  className={`cursor-pointer rounded-2xl border p-4 text-center transition-all flex flex-col justify-between items-center ${
                    paymentMethod === 'Cash on Delivery' 
                      ? 'border-bento-accent bg-zinc-950 text-bento-accent shadow-[0_0_15px_rgba(209,255,0,0.1)]' 
                      : 'border-zinc-800 bg-zinc-950/45 text-zinc-500 hover:border-zinc-700'
                  }`}
                >
                  <Landmark className={`h-5 w-5 mb-2 ${paymentMethod === 'Cash on Delivery' ? 'text-bento-accent' : 'text-zinc-500'}`} />
                  <p className="text-[10px] font-black uppercase tracking-wider text-white">COD Trial</p>
                  <span className="text-[8px] text-zinc-500 mt-1.5 leading-tight font-sans">Pay On Fit</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Detailed Order Summary Card */}
          <div className="lg:col-span-4">
            <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6 shadow-xl sticky top-24">
              <h3 className="text-[9px] font-black uppercase tracking-widest text-zinc-500 mb-4 italic">Itemized Checkout Summary</h3>
              
              {/* Products Item List */}
              <div className="border-b border-zinc-800 pb-4 space-y-3">
                {cart.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center text-xs">
                    <div className="max-w-[70%]">
                      <p className="font-black text-white truncate italic uppercase">{item.product.name}</p>
                      <p className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider mt-0.5">
                        Qty: {item.quantity} • Size: {item.selectedSize} • Color: {item.selectedColor}
                      </p>
                    </div>
                    <span className="font-black text-zinc-300">${item.product.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              {/* Calculations Detail */}
              <div className="space-y-3 border-b border-zinc-800 py-4 text-xs font-sans">
                <div className="flex justify-between font-medium">
                  <span className="text-zinc-400">Cart Subtotal</span>
                  <span className="font-bold text-white">${subtotal}</span>
                </div>
                <div className="flex justify-between font-medium">
                  <span className="text-zinc-400">60-Min Rocket Delivery</span>
                  <span className="font-bold text-white">
                    {deliveryFee === 0 ? (
                      <span className="text-bento-accent font-black uppercase font-mono text-[9px] tracking-wider">WAIVED</span>
                    ) : (
                      `$${deliveryFee}`
                    )}
                  </span>
                </div>
                {tryAndBuyEnabled && (
                  <div className="flex justify-between text-bento-accent">
                    <span className="flex items-center space-x-1 font-black uppercase text-[9px] tracking-wider">
                      <Sparkles className="h-3 w-3 fill-bento-accent shrink-0" />
                      <span>Try & Buy Service Enabled</span>
                    </span>
                    <span className="font-black text-[9px] tracking-wider uppercase bg-bento-accent/10 border border-bento-accent/20 px-2 py-0.5 rounded">RIDER WAITING FOR TRIAL</span>
                  </div>
                )}
              </div>

              {/* Grand Total */}
              <div className="flex justify-between items-center py-4 mb-6">
                <span className="text-xs font-black text-white uppercase tracking-widest">Total Secure Amount</span>
                <span className="text-2xl font-black text-white">${total}</span>
              </div>

              {errorMessage && (
                <div id="checkout_error_banner" className="mb-4 rounded-xl border border-red-900/40 bg-red-950/10 p-3.5 text-xs text-red-400 font-medium font-sans">
                  ⚠️ {errorMessage}
                </div>
              )}

              {/* Proceed Action Button */}
              <button
                id="checkout_place_order_btn"
                type="submit"
                className="w-full flex items-center justify-center space-x-2 rounded-full bg-bento-accent hover:bg-white py-4.5 text-xs font-black uppercase tracking-widest text-black transition-all cursor-pointer shadow-[0_0_20px_rgba(209,255,0,0.15)]"
              >
                <Lock className="h-4 w-4 stroke-[3px]" />
                <span>
                  {paymentMethod === 'Cash on Delivery' ? 'Place COD Trial Order' : `Proceed to Secure Gateway`}
                </span>
              </button>

              {/* Safe Checkout Badge */}
              <div className="mt-4 flex items-center justify-center space-x-2 text-[9px] text-zinc-500 font-bold uppercase tracking-widest border-t border-zinc-800/60 pt-4">
                <ShieldCheck className="h-3.5 w-3.5 text-bento-accent" />
                <span>Demo Sandbox Secured 256-bit SSL</span>
              </div>

            </div>
          </div>

        </form>
      )}

      {/* STEP 2: IMMERSIVE SECURE GATEWAY SCREEN */}
      {checkoutStep === 'gateway' && (
        <div id="secure_gateway_container" className="max-w-2xl mx-auto text-white">
          
          {/* Main Terminal Header */}
          <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6 sm:p-8 shadow-2xl relative overflow-hidden mb-6">
            
            {/* Top Indicator */}
            <div className="flex items-center justify-between border-b border-zinc-900 pb-4 mb-6">
              <div className="flex items-center space-x-2">
                <div className="h-2 w-2 bg-bento-accent rounded-full animate-ping" />
                <span className="text-[9px] font-black uppercase tracking-widest text-zinc-400">🔒 SECURE SANDBOX PROTOCOL</span>
              </div>
              <span className="text-[9px] font-mono text-zinc-650 bg-zinc-900 px-3 py-1 rounded border border-zinc-800">
                MERCHANT: NEXKART INC.
              </span>
            </div>

            {/* If Simulating Clearing */}
            {gatewaySubStep === 'authorizing' ? (
              <div id="gateway_clearing_state" className="text-center py-12 flex flex-col items-center justify-center">
                <div className="relative mb-6 h-16 w-16 flex items-center justify-center">
                  <RefreshCw className="h-10 w-10 text-bento-accent animate-spin" />
                  <Lock className="absolute h-4 w-4 text-white" />
                </div>
                <h3 className="text-lg font-black uppercase tracking-tight italic">Authorizing Sandbox Transaction</h3>
                <p className="text-xs text-zinc-500 mt-2 font-sans font-medium max-w-sm">
                  Connecting to secure mock networks to process and clear your demo funds. Do not close this tab.
                </p>
                
                {/* Simulated payment progress bar */}
                <div className="w-64 bg-zinc-900 h-1 rounded-full mt-6 overflow-hidden border border-zinc-850">
                  <div className="h-full bg-bento-accent animate-pulse" style={{ width: '85%' }}></div>
                </div>
              </div>
            ) : (
              /* Gateway Form Interface */
              <div id="gateway_interface">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h2 className="text-lg font-black uppercase tracking-tight italic text-bento-accent">
                      {paymentMethod} Processing
                    </h2>
                    <p className="text-xs text-zinc-500 mt-0.5">Please approve simulated authorization below.</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[9px] text-zinc-500 uppercase tracking-widest">Amount Payable</p>
                    <p className="text-xl font-black text-white">${total}</p>
                  </div>
                </div>

                {/* 1. UPI Dynamic Content */}
                {paymentMethod === 'UPI' && (
                  <div id="upi_gateway_panel" className="space-y-6">
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-[9px] font-black uppercase tracking-widest text-zinc-500 mb-2">
                            Enter UPI Address / VPA
                          </label>
                          <input 
                            id="gateway_upi_input"
                            type="text"
                            value={upiId}
                            onChange={(e) => setUpiId(e.target.value)}
                            placeholder="e.g. buyer@okaxis"
                            className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-xs text-white focus:border-bento-accent focus:outline-none transition-colors font-medium font-sans"
                          />
                        </div>
                        <div className="bg-zinc-900/50 border border-zinc-850 rounded-2xl p-4 text-[11px] text-zinc-400 font-sans leading-relaxed">
                          <span className="font-bold text-white uppercase text-[9px] tracking-wider block mb-1">💡 Sandbox Info</span>
                          Since this is in demo mode, you can enter any dummy UPI ID or simply click Authorize to simulate direct app payment.
                        </div>
                      </div>

                      {/* QR Scan Display */}
                      <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-4 text-center flex flex-col items-center justify-center relative overflow-hidden">
                        <QrCode className="h-28 w-28 text-white stroke-[1.2px]" />
                        <div className="absolute top-0 left-0 w-full bg-bento-accent/10 h-0.5 animate-bounce"></div>
                        <p className="text-[9px] font-black uppercase tracking-widest text-zinc-500 mt-3">Scan Code to Instant Pay</p>
                        <p className="text-[8px] text-bento-accent font-bold mt-1 uppercase tracking-wider">Demo Sandbox scan</p>
                      </div>
                    </div>

                    <div className="border-t border-zinc-900 pt-5 flex justify-between items-center gap-4">
                      <button 
                        onClick={() => setCheckoutStep('form')}
                        className="text-xs text-zinc-550 hover:text-white font-bold uppercase tracking-wider cursor-pointer"
                      >
                        Change Payment Mode
                      </button>
                      <button 
                        id="gateway_pay_now_upi"
                        onClick={handleAuthorizePayment}
                        className="rounded-full bg-bento-accent hover:bg-white text-black px-8 py-3.5 text-xs font-black uppercase tracking-widest transition-all cursor-pointer shadow-[0_0_15px_rgba(209,255,0,0.2)]"
                      >
                        Authorize & Pay ${total}
                      </button>
                    </div>
                  </div>
                )}

                {/* 2. CREDIT CARD / DEBIT CARD Dynamic Content */}
                {(paymentMethod === 'Credit Card' || paymentMethod === 'Debit Card') && (
                  <div id="card_gateway_panel" className="space-y-6">
                    
                    {/* Glowing Metal Card Preview */}
                    <div className="perspective-1000 mb-6">
                      <div className="w-full max-w-sm mx-auto rounded-3xl bg-gradient-to-br from-zinc-800 via-zinc-900 to-black border border-zinc-755 p-6 shadow-2xl relative overflow-hidden aspect-[1.58/1]">
                        
                        {/* Chip & Wi-Fi */}
                        <div className="flex justify-between items-start mb-6">
                          <div className="h-9 w-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-lg shadow-inner flex items-center justify-center">
                            <div className="grid grid-cols-3 gap-0.5 w-7 h-5 border border-black/25 opacity-70"></div>
                          </div>
                          <span className="text-[10px] text-zinc-400 font-mono tracking-widest uppercase font-bold">
                            {getCardType(cardNumber)} Mode
                          </span>
                        </div>

                        {/* Card Number */}
                        <p className="text-lg sm:text-xl font-mono text-white tracking-[0.25em] text-center my-4 font-semibold">
                          {cardNumber || '•••• •••• •••• ••••'}
                        </p>

                        <div className="flex justify-between items-end mt-4">
                          <div>
                            <p className="text-[7px] text-zinc-550 uppercase tracking-widest font-sans font-bold">Cardholder Name</p>
                            <p className="text-xs font-mono text-white tracking-widest uppercase truncate max-w-[170px] font-semibold mt-1">
                              {cardHolder || 'ALEX MERCER'}
                            </p>
                          </div>
                          <div className="flex gap-4">
                            <div>
                              <p className="text-[7px] text-zinc-550 uppercase tracking-widest font-sans font-bold">Expires</p>
                              <p className="text-xs font-mono text-white tracking-widest mt-1 font-semibold">{cardExpiry || 'MM/YY'}</p>
                            </div>
                            <div>
                              <p className="text-[7px] text-zinc-550 uppercase tracking-widest font-sans font-bold">CVV</p>
                              <p className="text-xs font-mono text-white tracking-widest mt-1 font-semibold">{cardCvv || '•••'}</p>
                            </div>
                          </div>
                        </div>

                        {/* Glossy watermark logo */}
                        <div className="absolute -bottom-8 -right-8 h-24 w-24 bg-white/5 blur-xl rounded-full"></div>
                      </div>
                    </div>

                    {/* Interactive Fields */}
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-[9px] font-black uppercase tracking-widest text-zinc-500 mb-1.5">Card Number</label>
                        <input 
                          id="gateway_card_num"
                          type="text"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          placeholder="e.g. 4532 7812 9014 5621"
                          className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2.5 text-xs text-white focus:border-bento-accent focus:outline-none font-semibold font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[9px] font-black uppercase tracking-widest text-zinc-500 mb-1.5">Cardholder Name</label>
                        <input 
                          id="gateway_card_holder"
                          type="text"
                          value={cardHolder}
                          onChange={(e) => setCardHolder(e.target.value.toUpperCase())}
                          placeholder="ALEX MERCER"
                          className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2.5 text-xs text-white focus:border-bento-accent focus:outline-none font-semibold font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[9px] font-black uppercase tracking-widest text-zinc-500 mb-1.5">Expiry Date (MM/YY)</label>
                        <input 
                          id="gateway_card_expiry"
                          type="text"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          placeholder="09/29"
                          className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2.5 text-xs text-white focus:border-bento-accent focus:outline-none font-semibold font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[9px] font-black uppercase tracking-widest text-zinc-500 mb-1.5">CVV / Security Key</label>
                        <input 
                          id="gateway_card_cvv"
                          type="password"
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value)}
                          maxLength={3}
                          placeholder="382"
                          className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2.5 text-xs text-white focus:border-bento-accent focus:outline-none font-semibold font-mono"
                        />
                      </div>
                    </div>

                    <div className="border-t border-zinc-900 pt-5 flex justify-between items-center gap-4">
                      <button 
                        onClick={() => setCheckoutStep('form')}
                        className="text-xs text-zinc-550 hover:text-white font-bold uppercase tracking-wider cursor-pointer"
                      >
                        Change Payment Mode
                      </button>
                      <button 
                        id="gateway_pay_now_card"
                        onClick={handleAuthorizePayment}
                        className="rounded-full bg-bento-accent hover:bg-white text-black px-8 py-3.5 text-xs font-black uppercase tracking-widest transition-all cursor-pointer shadow-[0_0_15px_rgba(209,255,0,0.2)]"
                      >
                        Authorize Sandbox Card ${total}
                      </button>
                    </div>

                  </div>
                )}

                {/* 3. NET BANKING Dynamic Content */}
                {paymentMethod === 'Net Banking' && (
                  <div id="netbanking_gateway_panel" className="space-y-6">
                    <div>
                      <label className="block text-[9px] font-black uppercase tracking-widest text-zinc-500 mb-3">
                        Choose Bank Portal
                      </label>
                      <div className="grid gap-3 sm:grid-cols-5">
                        {POPULAR_BANKS.map(bank => (
                          <div 
                            key={bank.id}
                            id={`bank_option_${bank.id}`}
                            onClick={() => setSelectedBank(bank.id)}
                            className={`cursor-pointer rounded-2xl border p-4.5 text-center transition-all ${
                              selectedBank === bank.id
                                ? 'border-bento-accent bg-zinc-900 text-bento-accent shadow-[0_0_15px_rgba(209,255,0,0.1)]'
                                : 'border-zinc-800 bg-zinc-950/45 text-zinc-400 hover:border-zinc-700'
                            }`}
                          >
                            <span className="text-2xl block mb-2">{bank.logo}</span>
                            <span className="text-[10px] font-black uppercase tracking-wider text-white block truncate">{bank.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Integrated Login form simulator for realism */}
                    <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5 space-y-4">
                      <p className="text-[9px] font-black uppercase tracking-widest text-zinc-400 border-b border-zinc-800 pb-2 flex items-center space-x-1.5">
                        <Lock className="h-3 w-3 text-bento-accent" />
                        <span>Mock Sandbox Banking Login Portal</span>
                      </p>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className="block text-[8px] font-black uppercase tracking-widest text-zinc-550 mb-1.5">Mock Username</label>
                          <input 
                            type="text" 
                            value={bankUsername} 
                            onChange={e => setBankUsername(e.target.value)}
                            className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-white focus:outline-none" 
                          />
                        </div>
                        <div>
                          <label className="block text-[8px] font-black uppercase tracking-widest text-zinc-550 mb-1.5">Mock Access PIN</label>
                          <input 
                            type="password" 
                            value={bankPassword} 
                            onChange={e => setBankPassword(e.target.value)}
                            className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-white focus:outline-none" 
                          />
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-zinc-900 pt-5 flex justify-between items-center gap-4">
                      <button 
                        onClick={() => setCheckoutStep('form')}
                        className="text-xs text-zinc-550 hover:text-white font-bold uppercase tracking-wider cursor-pointer"
                      >
                        Change Payment Mode
                      </button>
                      <button 
                        id="gateway_pay_now_netbanking"
                        onClick={handleAuthorizePayment}
                        className="rounded-full bg-bento-accent hover:bg-white text-black px-8 py-3.5 text-xs font-black uppercase tracking-widest transition-all cursor-pointer shadow-[0_0_15px_rgba(209,255,0,0.2)]"
                      >
                        Approve Secure Transfer ${total}
                      </button>
                    </div>
                  </div>
                )}

              </div>
            )}

          </div>

          {/* Secure disclaimer footer */}
          <div className="text-center text-[10px] text-zinc-550 space-y-1 font-sans font-medium">
            <p>🔒 Security certificate valid under AES-GCM-256 bits protocol.</p>
            <p className="text-bento-accent">Mock sandbox transaction engine. No actual credit card validation or money transfer takes place.</p>
          </div>

        </div>
      )}

      {/* STEP 3: TRANSACTION SUCCESS PAGE */}
      {checkoutStep === 'success' && (
        <div id="payment_success_state" className="max-w-md mx-auto text-center py-16 text-white pb-24">
          
          {/* Success Checkmark Circle */}
          <div className="relative h-24 w-24 mx-auto mb-8 flex items-center justify-center bg-zinc-900 rounded-full border border-bento-accent/30 shadow-[0_0_35px_rgba(209,255,0,0.25)]">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            >
              <CheckCircle2 className="h-14 w-14 text-bento-accent fill-black" />
            </motion.div>
            
            {/* Ambient particles */}
            <span className="absolute top-2 left-2 h-1.5 w-1.5 bg-bento-accent rounded-full animate-ping"></span>
            <span className="absolute bottom-4 right-2 h-2 w-2 bg-bento-accent rounded-full animate-ping"></span>
          </div>

          <span className="text-[10px] font-black tracking-widest text-bento-accent uppercase bg-bento-accent/10 border border-bento-accent/20 px-3.5 py-1 rounded-full">
            Clearing Successful
          </span>

          <h2 className="text-2xl font-black uppercase tracking-tight italic text-white mt-4">
            Payment Captured
          </h2>
          <p className="text-xs text-zinc-400 mt-2 font-sans font-medium max-w-sm mx-auto">
            Your simulated funds of <strong className="text-white">${total}</strong> were successfully authorized by NEXKART Secure Sandbox API.
          </p>

          {/* Transaction Metadata Card */}
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 my-8 space-y-2.5 text-left text-xs font-sans">
            <div className="flex justify-between">
              <span className="text-zinc-500 uppercase text-[9px] font-black tracking-wider">Gateway Transaction ID</span>
              <span className="font-mono font-bold text-white uppercase">{transactionId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-500 uppercase text-[9px] font-black tracking-wider">Payment Protocol</span>
              <span className="font-bold text-bento-accent uppercase tracking-wider">{paymentMethod}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-500 uppercase text-[9px] font-black tracking-wider">Recipient Name</span>
              <span className="font-bold text-white">{address.name}</span>
            </div>
            <div className="flex justify-between border-t border-zinc-800 pt-2.5 mt-2 text-bento-accent font-bold">
              <span>Transfer Status</span>
              <span className="uppercase tracking-wider">SECURED & CLEARED</span>
            </div>
          </div>

          {/* Quick loading countdown indicator */}
          <div className="flex items-center justify-center space-x-2 text-[10px] text-zinc-500 font-bold uppercase tracking-wider mb-6">
            <RefreshCw className="h-3 w-3 animate-spin text-bento-accent" />
            <span>Redirecting to Order Invoice in {redirectCount}s...</span>
          </div>

          <button 
            id="proceed_to_invoice_btn"
            onClick={handleManualConfirmationProceed}
            className="w-full rounded-full bg-white hover:bg-zinc-200 text-black py-4 text-xs font-black uppercase tracking-widest transition-all cursor-pointer"
          >
            Show Order Invoice Now
          </button>

        </div>
      )}

      {/* STEP 4: ORDER CONFIRMATION PAGE */}
      {checkoutStep === 'confirmation' && createdOrder && (
        <div id="order_confirmation_page" className="max-w-3xl mx-auto text-white">
          
          {/* Top Success Badge */}
          <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6 sm:p-8 shadow-2xl relative overflow-hidden mb-6">
            
            {/* Sparkle Glows */}
            <div className="absolute top-0 right-0 h-24 w-24 bg-bento-accent/5 blur-2xl rounded-full"></div>

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-zinc-800 pb-5 mb-5">
              <div>
                <span className="text-[9px] font-black tracking-widest text-bento-accent uppercase">Order Dispatch Scheduled</span>
                <h2 className="text-2xl font-black uppercase tracking-tight text-white italic mt-1">Order Confirmed!</h2>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-[10px] text-zinc-500 uppercase tracking-widest">Order ID Reference</p>
                <p className="text-base font-black text-white font-mono">{createdOrder.id}</p>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 font-sans font-medium text-xs leading-relaxed text-zinc-400">
              
              {/* Delivery ETA info */}
              <div className="space-y-4">
                <div className="flex items-start space-x-3 bg-zinc-950 p-4 rounded-2xl border border-zinc-850">
                  <Clock className="h-5 w-5 text-bento-accent shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-black text-[10px] uppercase tracking-wider text-white">Estimated Rocket Arrival</h4>
                    <p className="text-xs text-zinc-350 font-bold mt-1">Expected drop in next 25 minutes</p>
                    <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest mt-0.5">ETA: {createdOrder.estimatedDeliveryTime}</p>
                  </div>
                </div>

                {/* Recipient breakdown */}
                <div>
                  <h4 className="font-black text-[10px] uppercase tracking-wider text-white border-b border-zinc-800 pb-1.5 mb-2">
                    Delivery Coordinates
                  </h4>
                  <p className="font-bold text-white">{createdOrder.address.name}</p>
                  <p>{createdOrder.address.street}</p>
                  <p>{createdOrder.address.city}, {createdOrder.address.zipCode}</p>
                  <p className="mt-1 flex items-center space-x-1">
                    <PhoneCall className="h-3 w-3 text-bento-accent" />
                    <span>{createdOrder.address.phone}</span>
                  </p>
                </div>
              </div>

              {/* Billing and Try-on confirmation info */}
              <div className="space-y-4">
                <div className="flex items-start space-x-3 bg-zinc-950 p-4 rounded-2xl border border-zinc-850">
                  <Truck className="h-5 w-5 text-bento-accent shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-black text-[10px] uppercase tracking-wider text-white">Try-On specialist protocol</h4>
                    <p className="text-xs text-zinc-350 mt-1">Our specialized trial courier carries multi-size trial packs.</p>
                  </div>
                </div>

                {/* Payment summary */}
                <div>
                  <h4 className="font-black text-[10px] uppercase tracking-wider text-white border-b border-zinc-800 pb-1.5 mb-2">
                    Payment Invoice Protocol
                  </h4>
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span>Payment Method:</span>
                      <strong className="text-bento-accent uppercase font-black tracking-widest">{createdOrder.paymentMethod}</strong>
                    </div>
                    {transactionId && (
                      <div className="flex justify-between text-[10px] text-zinc-500">
                        <span>Transaction Hash:</span>
                        <span className="font-mono uppercase font-bold">{transactionId}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-xs text-white font-bold border-t border-zinc-800 pt-1.5 mt-1.5">
                      <span>Total Invoice Captured:</span>
                      <span>${createdOrder.totalAmount}</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Core Item Summary lists */}
            <div className="border-t border-zinc-800 mt-6 pt-5">
              <h4 className="font-black text-[10px] uppercase tracking-wider text-white mb-3">Itemized Receipt</h4>
              <div className="bg-zinc-950 rounded-2xl border border-zinc-850 p-4 space-y-3">
                {createdOrder.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center text-xs">
                    <div className="flex items-center space-x-3">
                      <img 
                        src={item.product.image} 
                        className="h-10 w-10 rounded-lg object-cover border border-zinc-800" 
                        alt={item.product.name} 
                      />
                      <div>
                        <p className="font-black text-white italic uppercase">{item.product.name}</p>
                        <p className="text-[9px] text-zinc-550 font-bold uppercase tracking-wider mt-0.5">
                          Size: {item.selectedSize} • Color: {item.selectedColor} • x{item.quantity}
                        </p>
                      </div>
                    </div>
                    <span className="font-black text-zinc-300">${item.product.price * item.quantity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Actions Row */}
            <div className="border-t border-zinc-800 mt-6 pt-6 flex flex-col sm:flex-row justify-end gap-3.5">
              <button
                onClick={() => setActivePage('home')}
                className="rounded-full border border-zinc-800 bg-transparent hover:bg-zinc-900 px-6 py-3.5 text-xs font-black uppercase tracking-widest text-zinc-300 transition-all cursor-pointer text-center"
              >
                Continue Shopping
              </button>
              
              <button
                id="view_realtime_map_btn"
                onClick={handleOpenTracker}
                className="rounded-full bg-bento-accent hover:bg-white text-black px-7 py-3.5 text-xs font-black uppercase tracking-widest transition-all cursor-pointer text-center flex items-center justify-center space-x-2 shadow-[0_0_20px_rgba(209,255,0,0.2)]"
              >
                <Map className="h-4.5 w-4.5" />
                <span>Track Rider Live</span>
              </button>
            </div>

          </div>

          {/* Confirmed courier dispatch badge banner */}
          <div className="rounded-2xl border border-bento-accent/10 bg-bento-accent/5 p-4 text-center text-[10px] text-zinc-400 font-bold uppercase tracking-widest flex items-center justify-center space-x-2">
            <span className="h-2 w-2 bg-bento-accent rounded-full animate-ping"></span>
            <span>Rider is packing your bespoke trial package right now.</span>
          </div>

        </div>
      )}

    </div>
  );
};
