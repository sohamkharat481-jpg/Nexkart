import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Lock, Building2, Landmark, Map, Truck, MapPin, CreditCard, ChevronLeft, 
  Star, Zap, ShieldCheck, HelpCircle, RefreshCw, Compass, Check, ArrowRight,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const SAVED_ADDRESSES = [
  { id: 'home', label: '🏡 Primary Residence', name: 'Soham Kharat', street: '456 Fashion Blvd, Suite A', city: 'Metropolis', zipCode: '10001', phone: '+1 555-0199' },
  { id: 'office', label: '🏢 Creative Studio', name: 'Soham Kharat', street: '789 Editorial Way, Floor 4', city: 'Metropolis', zipCode: '10002', phone: '+1 555-0288' },
  { id: 'custom', label: '✨ Custom Coordinate', name: '', street: '', city: '', zipCode: '', phone: '' }
];

export const Checkout: React.FC = () => {
  const { 
    cart, 
    createOrder, 
    setSelectedOrderId, 
    setActivePage, 
    tryAndBuyEnabled 
  } = useApp();

  const [selectedAddressId, setSelectedAddressId] = useState<string>('home');
  const [address, setAddress] = useState({
    name: SAVED_ADDRESSES[0].name,
    phone: SAVED_ADDRESSES[0].phone,
    street: SAVED_ADDRESSES[0].street,
    city: SAVED_ADDRESSES[0].city,
    zipCode: SAVED_ADDRESSES[0].zipCode
  });

  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'Credit Card' | 'Debit Card' | 'Net Banking' | 'Cash on Delivery'>('UPI');
  
  // UPI State
  const [upiId, setUpiId] = useState('');
  // Card States
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  // Net banking State
  const [selectedBank, setSelectedBank] = useState('Global Apex Bank');

  const [checkoutStep, setCheckoutStep] = useState<'form' | 'gateway' | 'success' | 'confirmation'>('form');
  const [gatewaySubStep, setGatewaySubStep] = useState<'idle' | 'authorizing'>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [createdOrder, setCreatedOrder] = useState<any>(null);
  const [transactionId, setTransactionId] = useState('');
  const [redirectCount, setRedirectCount] = useState(3);

  const subtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const deliveryFee = tryAndBuyEnabled ? 0 : 5;
  const total = subtotal + deliveryFee;

  const handleAddressSelect = (id: string) => {
    setSelectedAddressId(id);
    const selected = SAVED_ADDRESSES.find(sa => sa.id === id);
    if (selected) {
      setAddress({
        name: selected.name,
        phone: selected.phone,
        street: selected.street,
        city: selected.city,
        zipCode: selected.zipCode
      });
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setAddress(prev => ({ ...prev, [name]: value }));
  };

  const handleProceedToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    // Basic validation
    if (!address.name.trim() || !address.phone.trim() || !address.street.trim() || !address.city.trim() || !address.zipCode.trim()) {
      setErrorMessage('Please fill out all address coordinate fields.');
      return;
    }

    if (paymentMethod === 'Cash on Delivery') {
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
      setCheckoutStep('gateway');
    }
  };

  const handleAuthorizePayment = () => {
    setGatewaySubStep('authorizing');
    setTimeout(() => {
      const orderRes = createOrder(address, paymentMethod);
      setCreatedOrder(orderRes);
      setTransactionId(`TXN-NET-${Math.floor(100000000 + Math.random() * 900000000)}`);
      setGatewaySubStep('idle');
      setCheckoutStep('success');
    }, 1800);
  };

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

  const handleOpenTracker = () => {
    if (createdOrder) {
      setSelectedOrderId(createdOrder.id);
      setActivePage('tracking');
    }
  };

  if (cart.length === 0 && checkoutStep === 'form') {
    return (
      <div id="checkout_empty_view" className="mx-auto max-w-md px-4 py-20 text-center pb-32">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-zinc-50 border border-zinc-150 mx-auto mb-6 shadow-sm">
          <Truck className="h-6 w-6 text-zinc-400 stroke-[1.5]" />
        </div>
        <h2 className="text-lg font-bold uppercase tracking-wider text-zinc-950 font-accent">Checkout Stalled</h2>
        <p className="mt-2 text-xs text-zinc-400 font-medium font-sans">
          No silhouettes staged in your shopping bag. Let's discover some premium fashion garments first.
        </p>
        <button
          onClick={() => setActivePage('home')}
          className="mt-8 w-full rounded-full bg-zinc-950 hover:bg-black text-white px-8 py-4 text-[10px] font-bold uppercase tracking-widest transition-all cursor-pointer shadow-md border border-zinc-950"
        >
          Explore drops
        </button>
      </div>
    );
  }

  return (
    <div id="checkout_view" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 pb-32">
      
      {/* 1. Header & Step Bar */}
      {checkoutStep === 'form' && (
        <>
          <button 
            id="checkout_back_btn"
            onClick={() => setActivePage('cart')}
            className="mb-8 flex items-center space-x-2 text-[10px] font-bold tracking-[0.25em] uppercase text-zinc-400 hover:text-zinc-900 transition-colors cursor-pointer font-accent"
          >
            <ChevronLeft className="h-4 w-4 stroke-[2]" />
            <span>Back to Bag</span>
          </button>
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 border-b border-zinc-100 pb-5 gap-4">
            <div className="text-left">
              <span className="text-[9px] font-bold tracking-[0.25em] text-[#8C6A15] uppercase font-accent">Secure Checkout Portal</span>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-950 mt-1 uppercase font-accent">Order Dispatching</h1>
            </div>
            
            {/* Steps indicator */}
            <div className="flex items-center space-x-2.5 text-[9px] font-bold uppercase tracking-widest text-zinc-400 font-accent">
              <span className="text-zinc-950">01 Coordinates</span>
              <span>•</span>
              <span>02 Gateway Auth</span>
              <span>•</span>
              <span>03 Receipt</span>
            </div>
          </div>
        </>
      )}

      {/* STEP 1: BILLING FORM & CARD SELECTOR */}
      {checkoutStep === 'form' && (
        <form onSubmit={handleProceedToPayment} className="grid gap-8 lg:grid-cols-12">
          
          {/* Left Block: Addresses and Payment Choices */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Address coordinate card */}
            <div className="rounded-[2rem] border border-zinc-150 bg-white p-6 sm:p-8 shadow-sm">
              <div className="flex items-center space-x-3 mb-6 border-b border-zinc-100 pb-4">
                <MapPin className="h-5 w-5 text-[#8C6A15]" />
                <h2 className="font-bold text-xs uppercase tracking-wider text-zinc-950 font-accent">Dispatch Coordinates</h2>
              </div>

              {/* Address Quick Chips */}
              <div className="grid gap-3 sm:grid-cols-3 mb-6">
                {SAVED_ADDRESSES.map((sa) => (
                  <div
                    key={sa.id}
                    id={`saved_address_btn_${sa.id}`}
                    onClick={() => handleAddressSelect(sa.id)}
                    className={`cursor-pointer rounded-2xl border p-4 text-left transition-all flex flex-col justify-between ${
                      selectedAddressId === sa.id
                        ? 'border-amber-300 bg-[#FFFDF0]'
                        : 'border-zinc-200 bg-white hover:border-zinc-350 hover:bg-zinc-50/50'
                    }`}
                  >
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-950 font-accent">{sa.label}</p>
                      {sa.street ? (
                        <div className="text-[10px] text-zinc-400 mt-2 font-sans font-semibold space-y-0.5 leading-relaxed">
                          <p className="text-zinc-700 font-bold">{sa.name}</p>
                          <p className="truncate">{sa.street}</p>
                          <p>{sa.city}</p>
                        </div>
                      ) : (
                        <p className="text-[10px] text-zinc-400 mt-2 font-sans font-medium">Input custom destination</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Form Input Fields */}
              <div className="space-y-4">
                <div>
                  <label className="block text-[9px] font-bold uppercase tracking-widest text-zinc-400 mb-2 font-accent text-left">Recipient Name</label>
                  <input 
                    id="checkout_input_name"
                    type="text" 
                    name="name"
                    value={address.name}
                    onChange={handleInputChange}
                    required
                    placeholder="Alex Mercer"
                    className="w-full rounded-xl border border-zinc-200 bg-white hover:border-zinc-300 focus:border-amber-400 px-4 py-3 text-xs text-zinc-900 placeholder-zinc-400 focus:outline-none transition-colors font-semibold font-sans"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-[9px] font-bold uppercase tracking-widest text-zinc-400 mb-2 font-accent text-left">Contact Number</label>
                    <input 
                      id="checkout_input_phone"
                      type="tel" 
                      name="phone"
                      value={address.phone}
                      onChange={handleInputChange}
                      required
                      placeholder="+1 555-0199"
                      className="w-full rounded-xl border border-zinc-200 bg-white hover:border-zinc-300 focus:border-amber-400 px-4 py-3 text-xs text-zinc-900 placeholder-zinc-400 focus:outline-none transition-colors font-semibold font-sans"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] font-bold uppercase tracking-widest text-zinc-400 mb-2 font-accent text-left">Street Address</label>
                    <input 
                      id="checkout_input_street"
                      type="text" 
                      name="street"
                      value={address.street}
                      onChange={handleInputChange}
                      required
                      placeholder="120 Fashion Blvd"
                      className="w-full rounded-xl border border-zinc-200 bg-white hover:border-zinc-300 focus:border-amber-400 px-4 py-3 text-xs text-zinc-900 placeholder-zinc-400 focus:outline-none transition-colors font-semibold font-sans"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-[9px] font-bold uppercase tracking-widest text-zinc-400 mb-2 font-accent text-left">City</label>
                    <input 
                      id="checkout_input_city"
                      type="text" 
                      name="city"
                      value={address.city}
                      onChange={handleInputChange}
                      required
                      placeholder="Los Angeles"
                      className="w-full rounded-xl border border-zinc-200 bg-white hover:border-zinc-300 focus:border-amber-400 px-4 py-3 text-xs text-zinc-900 placeholder-zinc-400 focus:outline-none transition-colors font-semibold font-sans"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] font-bold uppercase tracking-widest text-zinc-400 mb-2 font-accent text-left">ZIP Code</label>
                    <input 
                      id="checkout_input_zip"
                      type="text" 
                      name="zipCode"
                      value={address.zipCode}
                      onChange={handleInputChange}
                      required
                      placeholder="90210"
                      className="w-full rounded-xl border border-zinc-200 bg-white hover:border-zinc-300 focus:border-amber-400 px-4 py-3 text-xs text-zinc-900 placeholder-zinc-400 focus:outline-none transition-colors font-semibold font-sans"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Options Grid */}
            <div className="rounded-[2rem] border border-zinc-150 bg-white p-6 sm:p-8 shadow-sm">
              <div className="flex items-center space-x-3 mb-6 border-b border-zinc-100 pb-4">
                <CreditCard className="h-5 w-5 text-[#8C6A15]" />
                <h2 className="font-bold text-xs uppercase tracking-wider text-zinc-950 font-accent">Payment Protocol</h2>
              </div>

              <div className="grid gap-3.5 grid-cols-2 sm:grid-cols-5 font-accent">
                {/* UPI Option */}
                <div 
                  id="payment_opt_upi"
                  onClick={() => setPaymentMethod('UPI')}
                  className={`cursor-pointer rounded-2xl border p-4.5 text-center transition-all flex flex-col justify-between items-center ${
                    paymentMethod === 'UPI' 
                      ? 'border-amber-300 bg-[#FFFDF0] text-[#8C6A15] shadow-sm' 
                      : 'border-zinc-200 bg-white text-zinc-450 hover:border-zinc-300'
                  }`}
                >
                  <Zap className={`h-5 w-5 mb-2.5 ${paymentMethod === 'UPI' ? 'text-[#8C6A15] fill-amber-300' : 'text-zinc-400'}`} />
                  <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-900">UPI App</p>
                  <span className="text-[8px] text-zinc-400 mt-1.5 leading-tight font-sans">Instant Transfer</span>
                </div>

                {/* Credit Card Option */}
                <div 
                  id="payment_opt_cc"
                  onClick={() => setPaymentMethod('Credit Card')}
                  className={`cursor-pointer rounded-2xl border p-4.5 text-center transition-all flex flex-col justify-between items-center ${
                    paymentMethod === 'Credit Card' 
                      ? 'border-amber-300 bg-[#FFFDF0] text-[#8C6A15] shadow-sm' 
                      : 'border-zinc-200 bg-white text-zinc-455 hover:border-zinc-300'
                  }`}
                >
                  <CreditCard className={`h-5 w-5 mb-2.5 ${paymentMethod === 'Credit Card' ? 'text-[#8C6A15]' : 'text-zinc-400'}`} />
                  <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-900">Credit Card</p>
                  <span className="text-[8px] text-zinc-400 mt-1.5 leading-tight font-sans">Secure Visa</span>
                </div>

                {/* Debit Card Option */}
                <div 
                  id="payment_opt_dc"
                  onClick={() => setPaymentMethod('Debit Card')}
                  className={`cursor-pointer rounded-2xl border p-4.5 text-center transition-all flex flex-col justify-between items-center ${
                    paymentMethod === 'Debit Card' 
                      ? 'border-amber-300 bg-[#FFFDF0] text-[#8C6A15] shadow-sm' 
                      : 'border-zinc-200 bg-white text-zinc-455 hover:border-zinc-300'
                  }`}
                >
                  <CreditCard className={`h-5 w-5 mb-2.5 ${paymentMethod === 'Debit Card' ? 'text-[#8C6A15]' : 'text-zinc-400'}`} />
                  <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-900">Debit Card</p>
                  <span className="text-[8px] text-zinc-400 mt-1.5 leading-tight font-sans">Direct clearing</span>
                </div>

                {/* Net Banking */}
                <div 
                  id="payment_opt_nb"
                  onClick={() => setPaymentMethod('Net Banking')}
                  className={`cursor-pointer rounded-2xl border p-4.5 text-center transition-all flex flex-col justify-between items-center ${
                    paymentMethod === 'Net Banking' 
                      ? 'border-amber-300 bg-[#FFFDF0] text-[#8C6A15] shadow-sm' 
                      : 'border-zinc-200 bg-white text-zinc-455 hover:border-zinc-300'
                  }`}
                >
                  <Building2 className={`h-5 w-5 mb-2.5 ${paymentMethod === 'Net Banking' ? 'text-[#8C6A15]' : 'text-zinc-400'}`} />
                  <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-900">Net Banking</p>
                  <span className="text-[8px] text-zinc-400 mt-1.5 leading-tight font-sans">Online Bank</span>
                </div>

                {/* Cash on Delivery */}
                <div 
                  id="payment_opt_cod"
                  onClick={() => setPaymentMethod('Cash on Delivery')}
                  className={`cursor-pointer rounded-2xl border p-4.5 text-center transition-all flex flex-col justify-between items-center ${
                    paymentMethod === 'Cash on Delivery' 
                      ? 'border-amber-300 bg-[#FFFDF0] text-[#8C6A15] shadow-sm' 
                      : 'border-zinc-200 bg-white text-zinc-455 hover:border-zinc-300'
                  }`}
                >
                  <Landmark className={`h-5 w-5 mb-2.5 ${paymentMethod === 'Cash on Delivery' ? 'text-[#8C6A15]' : 'text-zinc-400'}`} />
                  <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-900">COD Trial</p>
                  <span className="text-[8px] text-zinc-400 mt-1.5 leading-tight font-sans">Pay On Fit</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Block: Order Total Summary Sticky Box */}
          <div className="lg:col-span-4">
            <div className="rounded-3xl border border-zinc-150 bg-white p-6 shadow-sm sticky top-28">
              <h3 className="text-[9px] font-bold uppercase tracking-widest text-zinc-400 mb-5 font-accent text-left">Staged Coordinates Summary</h3>
              
              {/* Product mini receipts */}
              <div className="border-b border-zinc-100 pb-4 space-y-3 font-accent text-left">
                {cart.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center text-xs">
                    <div className="max-w-[75%]">
                      <p className="font-bold text-zinc-950 truncate uppercase leading-tight">{item.product.name}</p>
                      <p className="text-[9px] text-zinc-400 font-semibold uppercase tracking-wider mt-0.5">
                        Qty: {item.quantity} • Size: {item.selectedSize} • Color: {item.selectedColor}
                      </p>
                    </div>
                    <span className="font-bold text-zinc-900">${item.product.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              {/* Calculations */}
              <div className="space-y-3.5 border-b border-zinc-100 py-4.5 text-xs font-accent text-left">
                <div className="flex justify-between">
                  <span className="text-zinc-500 font-semibold">Subtotal</span>
                  <span className="font-bold text-zinc-900">${subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500 font-semibold">60-Min Premium Dispatch</span>
                  <span className="font-bold text-zinc-900">
                    {deliveryFee === 0 ? (
                      <span className="text-[#8C6A15] font-bold uppercase text-[9px] tracking-wider">WAIVED</span>
                    ) : (
                      `$${deliveryFee}`
                    )}
                  </span>
                </div>
                {tryAndBuyEnabled && (
                  <div className="flex justify-between text-[#8C6A15]">
                    <span className="flex items-center space-x-1.5 font-bold uppercase text-[9px] tracking-wider">
                      <Sparkles className="h-3 w-3 fill-amber-300 shrink-0" />
                      <span>Try &amp; Buy Active</span>
                    </span>
                    <span className="font-bold text-[8px] tracking-wider uppercase bg-[#FFF4CC] border border-amber-200 px-2 py-0.5 rounded-full">Rider waiting</span>
                  </div>
                )}
              </div>

              {/* Grand Total */}
              <div className="flex justify-between items-center py-4 mb-6 font-accent">
                <span className="text-[10px] font-bold text-zinc-950 uppercase tracking-widest">Total Secure Charge</span>
                <span className="text-xl font-bold text-zinc-950">${total}</span>
              </div>

              {errorMessage && (
                <div id="checkout_error_banner" className="mb-4 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-600 font-bold font-accent text-center">
                  ⚠️ {errorMessage}
                </div>
              )}

              {/* Action Trigger */}
              <button
                id="checkout_place_order_btn"
                type="submit"
                className="w-full flex items-center justify-center space-x-2 rounded-full bg-zinc-950 hover:bg-black text-white px-8 py-4 text-[10px] font-bold uppercase tracking-widest transition-all cursor-pointer shadow-md font-accent border border-zinc-950 text-white-forced"
              >
                <Lock className="h-4 w-4 stroke-[2.5]" />
                <span>
                  {paymentMethod === 'Cash on Delivery' ? 'Place COD Trial Order' : `Proceed to Secure Gateway`}
                </span>
              </button>

              {/* Secure seal */}
              <div className="mt-4 flex items-center justify-center space-x-2 text-[9px] text-zinc-400 font-bold uppercase tracking-widest border-t border-zinc-100 pt-4 font-accent">
                <ShieldCheck className="h-4 w-4 text-[#8C6A15]" />
                <span>Sandbox secure 256-bit SSL</span>
              </div>

            </div>
          </div>

        </form>
      )}

      {/* STEP 2: SECURE GATEWAY VERIFICATION DIALOG */}
      {checkoutStep === 'gateway' && (
        <div id="secure_gateway_container" className="max-w-2xl mx-auto">
          
          <div className="rounded-[2.5rem] border border-zinc-200 bg-white p-6 sm:p-10 shadow-xl relative overflow-hidden mb-6">
            
            <div className="flex justify-between items-center border-b border-zinc-150 pb-5 mb-8">
              <div className="flex items-center space-x-2">
                <div className="h-2 w-2 bg-[#8C6A15] rounded-full animate-ping" />
                <span className="text-[9px] font-bold uppercase tracking-widest text-zinc-400 font-accent">🔒 SECURE BANK CLEARING GATEWAY</span>
              </div>
              <span className="text-[9px] font-bold text-zinc-400 bg-zinc-50 border border-zinc-200 px-3 py-1 rounded-full font-accent">
                MERCHANT: NEXKART METRO
              </span>
            </div>

            {gatewaySubStep === 'authorizing' ? (
              <div id="gateway_clearing_state" className="text-center py-16 flex flex-col items-center justify-center font-accent">
                <div className="relative mb-6 h-16 w-16 flex items-center justify-center">
                  <RefreshCw className="h-10 w-10 text-[#8C6A15] animate-spin stroke-[1.5]" />
                  <Lock className="absolute h-4.5 w-4.5 text-zinc-800" />
                </div>
                <h3 className="text-lg font-bold uppercase tracking-wider text-zinc-950">Clearing Sandbox Funds</h3>
                <p className="text-xs text-zinc-450 mt-2 font-sans font-medium max-w-sm leading-relaxed">
                  Connecting securely to mock banking nodes to clear your sandbox transaction. Do not close or refresh.
                </p>
                
                {/* Simulated progress indicator */}
                <div className="w-48 bg-zinc-100 h-1 rounded-full mt-6 overflow-hidden border border-zinc-200/50">
                  <div className="h-full bg-[#8C6A15] animate-pulse" style={{ width: '80%' }}></div>
                </div>
              </div>
            ) : (
              <div id="gateway_interface" className="font-accent text-left">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                  <div>
                    <h2 className="text-lg font-bold uppercase tracking-wider text-[#8C6A15]">
                      {paymentMethod} Authentication
                    </h2>
                    <p className="text-xs text-zinc-400 mt-1">Simulated authorization portal</p>
                  </div>
                  <div className="sm:text-right">
                    <p className="text-[9px] text-zinc-400 uppercase tracking-widest">Payable Total</p>
                    <p className="text-2xl font-bold text-zinc-950">${total}</p>
                  </div>
                </div>

                {/* UPI Form */}
                {paymentMethod === 'UPI' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-[9px] font-bold uppercase tracking-widest text-zinc-400 mb-2">Input Virtual Payment Address (VPA)</label>
                      <input 
                        id="gateway_upi_id"
                        type="text"
                        placeholder="username@okaxis"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        className="w-full rounded-xl border border-zinc-200 bg-zinc-50 focus:bg-white px-4 py-3 text-xs font-semibold focus:border-amber-400 focus:outline-none transition-all placeholder-zinc-400 font-sans"
                      />
                    </div>
                    <p className="text-[10px] text-zinc-400 leading-relaxed font-sans font-medium">
                      Note: Simply click 'Authorize Payment' to execute transaction settlement. This is a secure developer sandbox.
                    </p>
                  </div>
                )}

                {/* Card forms */}
                {(paymentMethod === 'Credit Card' || paymentMethod === 'Debit Card') && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-[9px] font-bold uppercase tracking-widest text-zinc-400 mb-2">Debit / Credit Card Number</label>
                      <input 
                        id="gateway_card_number"
                        type="text"
                        maxLength={19}
                        placeholder="4111 •••• •••• ••••"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        className="w-full rounded-xl border border-zinc-200 bg-zinc-50 focus:bg-white px-4 py-3 text-xs font-semibold focus:border-amber-400 focus:outline-none transition-all placeholder-zinc-400 font-sans"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[9px] font-bold uppercase tracking-widest text-zinc-400 mb-2">Expiry Coordinate</label>
                        <input 
                          id="gateway_card_expiry"
                          type="text"
                          placeholder="MM/YY"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          className="w-full rounded-xl border border-zinc-200 bg-zinc-50 focus:bg-white px-4 py-3 text-xs font-semibold focus:border-amber-400 focus:outline-none transition-all placeholder-zinc-400 font-sans"
                        />
                      </div>
                      <div>
                        <label className="block text-[9px] font-bold uppercase tracking-widest text-zinc-400 mb-2">Security CVV</label>
                        <input 
                          id="gateway_card_cvv"
                          type="password"
                          maxLength={3}
                          placeholder="•••"
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value)}
                          className="w-full rounded-xl border border-zinc-200 bg-zinc-50 focus:bg-white px-4 py-3 text-xs font-semibold focus:border-amber-400 focus:outline-none transition-all placeholder-zinc-400 font-sans"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Net banking */}
                {paymentMethod === 'Net Banking' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-[9px] font-bold uppercase tracking-widest text-zinc-400 mb-2">Choose Registered Institution</label>
                      <select
                        id="gateway_bank_selector"
                        value={selectedBank}
                        onChange={(e) => setSelectedBank(e.target.value)}
                        className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-xs font-semibold focus:border-amber-400 focus:outline-none transition-all font-sans"
                      >
                        <option>Global Apex Bank</option>
                        <option>Prismatic Standard Bank</option>
                        <option>Metro Trust Vault</option>
                      </select>
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="mt-10 pt-6 border-t border-zinc-150 flex flex-col sm:flex-row justify-between items-center gap-4">
                  <button
                    onClick={() => setCheckoutStep('form')}
                    className="text-[9px] uppercase font-bold tracking-widest text-zinc-400 hover:text-zinc-950 cursor-pointer"
                  >
                    Cancel Transaction
                  </button>
                  <button
                    id="gateway_authorize_btn"
                    onClick={handleAuthorizePayment}
                    className="w-full sm:w-auto rounded-full bg-zinc-950 hover:bg-black text-white px-8 py-4 text-[10px] font-bold uppercase tracking-widest transition-all cursor-pointer shadow-md text-white-forced border border-zinc-950"
                  >
                    Authorize payment
                  </button>
                </div>

              </div>
            )}

          </div>

        </div>
      )}

      {/* STEP 3: MOCK FUND CLEARING SUCCESS VIEW */}
      {checkoutStep === 'success' && (
        <div id="payment_success_state" className="max-w-md mx-auto text-center py-16 font-accent">
          <div className="relative mb-6 h-18 w-18 bg-zinc-950 text-white rounded-full flex items-center justify-center mx-auto shadow-lg">
            <Check className="h-7 w-7 text-amber-400 stroke-[3]" />
          </div>
          <h2 className="text-xl font-bold uppercase tracking-wider text-zinc-950">Transaction Cleared</h2>
          <p className="text-xs text-zinc-450 mt-2 font-sans font-medium">
            Demo clearing finished successfully! Receipt generation complete.
          </p>
          <p className="text-[10px] text-zinc-400 mt-6 uppercase font-bold tracking-widest">
            Redirecting to receipt desk in {redirectCount}s...
          </p>
        </div>
      )}

      {/* STEP 4: RECEIPT DESK & CONFIRMATION PAGE */}
      {checkoutStep === 'confirmation' && createdOrder && (
        <div id="receipt_desk" className="max-w-2xl mx-auto text-left">
          
          <div className="rounded-[2.5rem] border border-amber-100 bg-[#FFFDF0] p-6 sm:p-10 shadow-sm relative overflow-hidden mb-6">
            
            <div className="absolute top-0 right-0 h-40 w-40 bg-amber-400/5 blur-3xl rounded-full"></div>
            
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-zinc-150 pb-5 mb-8 font-accent">
              <div>
                <span className="text-[9px] font-bold uppercase tracking-widest text-[#8C6A15] bg-[#FFF4CC] border border-amber-200 px-3 py-1.5 rounded-full">
                  🎉 DISPATCH CONFIRMED
                </span>
                <h1 className="text-xl sm:text-2xl font-extrabold uppercase tracking-tight text-zinc-900 mt-2.5">
                  Bespoke Trial Staged
                </h1>
              </div>
              <div className="sm:text-right">
                <p className="text-[9px] text-zinc-400 uppercase tracking-widest">Security Transaction ID</p>
                <p className="text-xs font-semibold text-zinc-950 font-mono mt-0.5">{transactionId}</p>
              </div>
            </div>

            {/* Billing fields table layout */}
            <div className="grid gap-6 sm:grid-cols-2 text-xs font-accent border-b border-zinc-150 pb-6 mb-6">
              <div className="space-y-1">
                <p className="text-[9px] text-zinc-400 uppercase tracking-widest">Recipient Coordinate</p>
                <p className="font-bold text-zinc-900">{createdOrder.shippingAddress.name}</p>
                <p className="text-zinc-500 font-sans font-medium">{createdOrder.shippingAddress.phone}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[9px] text-zinc-400 uppercase tracking-widest">Destination Node</p>
                <p className="font-bold text-zinc-900 leading-relaxed truncate">{createdOrder.shippingAddress.street}</p>
                <p className="text-zinc-500 font-sans font-medium">{createdOrder.shippingAddress.city}, {createdOrder.shippingAddress.zipCode}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[9px] text-zinc-400 uppercase tracking-widest">Settlement Protocol</p>
                <p className="font-bold text-zinc-900">{createdOrder.paymentMethod}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[9px] text-zinc-400 uppercase tracking-widest">Estimated Courier Transit</p>
                <p className="font-bold text-[#8C6A15] uppercase tracking-wide flex items-center gap-1.5">
                  <Zap className="h-3.5 w-3.5 fill-amber-300" />
                  <span>Arriving in 14 Mins</span>
                </p>
              </div>
            </div>

            {/* Item list receipts */}
            <div className="font-accent">
              <h4 className="font-bold text-[9px] uppercase tracking-widest text-zinc-400 mb-3">Itemized Receipt Details</h4>
              <div className="bg-white rounded-2xl border border-zinc-150 p-4.5 space-y-3.5">
                {createdOrder.items.map((item: any, idx: number) => (
                  <div key={idx} className="flex justify-between items-center text-xs">
                    <div className="flex items-center space-x-3.5 max-w-[75%]">
                      <img 
                        src={item.product.image} 
                        className="h-11 w-11 rounded-lg object-cover border border-zinc-100 shadow-sm" 
                        alt={item.product.name} 
                        referrerPolicy="no-referrer"
                      />
                      <div className="text-left">
                        <p className="font-bold text-zinc-950 uppercase leading-snug truncate">{item.product.name}</p>
                        <p className="text-[9px] text-zinc-400 font-semibold uppercase tracking-wider mt-0.5">
                          Size: {item.selectedSize} • Color: {item.selectedColor} • x{item.quantity}
                        </p>
                      </div>
                    </div>
                    <span className="font-bold text-zinc-900">${item.product.price * item.quantity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Actions desk */}
            <div className="border-t border-zinc-150 mt-8 pt-6 flex flex-col sm:flex-row justify-end gap-3.5 font-accent">
              <button
                onClick={() => setActivePage('home')}
                className="rounded-full border border-zinc-200 bg-white hover:bg-zinc-50 px-6 py-3.5 text-[9px] font-bold uppercase tracking-widest text-zinc-500 hover:text-zinc-900 transition-all cursor-pointer text-center shadow-sm"
              >
                Continue Discoveries
              </button>
              
              <button
                id="view_realtime_map_btn"
                onClick={handleOpenTracker}
                className="rounded-full bg-zinc-950 hover:bg-black text-white px-7 py-3.5 text-[9px] font-bold uppercase tracking-widest transition-all cursor-pointer text-center flex items-center justify-center space-x-2 shadow-md text-white-forced border border-zinc-950"
              >
                <Compass className="h-4.5 w-4.5 animate-spin" style={{ animationDuration: '4s' }} />
                <span>Track Courier Live</span>
              </button>
            </div>

          </div>

          {/* Pack warning */}
          <div className="rounded-2xl border border-amber-100 bg-[#FFFDF0] p-4 text-center text-[9px] text-zinc-500 font-bold uppercase tracking-widest flex items-center justify-center space-x-2 font-accent">
            <span className="h-2 w-2 bg-emerald-500 rounded-full animate-ping"></span>
            <span>Rider is loading duplicate sizes at the nearest metropolitan dark-store.</span>
          </div>

        </div>
      )}

    </div>
  );
};
