'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, ShieldCheck, ThermometerSnowflake, Truck, CreditCard, Lock, ArrowRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { RollingText } from '../motion/RollingText';
import { pushToRealtimeDb } from '../../lib/firebase';

export const CheckoutModal: React.FC = () => {
  const { isCheckoutModalOpen, setIsCheckoutModalOpen, items, bundles, subtotal, clearCart, setIsCartOpen } = useCart();
  const [submission, setSubmission] = useState<'idle' | 'saving' | 'error'>('idle');
  const [isOrdered, setIsOrdered] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');
  const [address, setAddress] = useState({
    name: 'Rohit Sharma',
    phone: '+91 98200 12345',
    street: 'Apt 402, Sea Green Mansions, Worli Sea Face',
    city: 'Mumbai',
    pincode: '400018',
    deliverySlot: 'Today Evening (6:00 PM - 9:00 PM)',
    paymentMethod: 'UPI / Card on Cold Delivery',
  });

  useEffect(() => {
    if (isCheckoutModalOpen) {
      document.body.style.overflow = 'hidden';
      setIsOrdered(false);
      setOrderNumber(`CYM-${Math.floor(100000 + Math.random() * 900000)}`);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isCheckoutModalOpen]);

  if (!isCheckoutModalOpen) return null;

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submission === 'saving') return;
    setSubmission('saving');
    const result = await pushToRealtimeDb('storefront/orders', {
      orderNumber,
      customer: address,
      items: items.map((item) => ({
        productId: item.product.id,
        name: item.product.name,
        weight: item.selectedWeight.label,
        quantity: item.quantity,
        unitPrice: item.selectedWeight.price,
      })),
      bundles: bundles.map((bundle) => ({
        id: bundle.id,
        name: bundle.name,
        price: bundle.bundlePrice,
        quantity: bundle.quantity,
      })),
      subtotal,
      status: 'pending_cold_dispatch',
    });
    setSubmission(result.ok ? 'idle' : 'error');
    if (!result.ok) return;
    setIsOrdered(true);
    clearCart();
    setIsCartOpen(false);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[150] flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsCheckoutModalOpen(false)}
          className="fixed inset-0 bg-bucks-dark/85 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-2xl bg-bucks-dark border border-bucks-cream/20 rounded-3xl shadow-2xl overflow-hidden z-10 p-6 sm:p-10 text-bucks-cream"
        >
          {/* Close button */}
          <button
            onClick={() => setIsCheckoutModalOpen(false)}
            aria-label="Close checkout modal"
            className="absolute top-5 right-5 p-2.5 rounded-full bg-bucks-card border border-bucks-cream/20 text-bucks-cream/70 hover:text-white hover:bg-bucks-orange transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {!isOrdered ? (
            <div>
              <div className="flex items-center gap-2 mb-1 font-mono">
                <Lock className="w-4 h-4 text-emerald-400" />
                <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">
                  256-BIT ENCRYPTED COLD CHECKOUT
                </span>
              </div>
              <h2 className="font-serif font-black text-2xl sm:text-3xl text-bucks-cream uppercase tracking-tight mb-2">
                COLD-CHAIN DISPATCH
              </h2>
              <p className="text-xs text-bucks-cream/70 font-mono mb-6">
                Your order will be packed in sub-zero insulated honeycomb coolers with sub-zero dry gel logs.
              </p>

              <form onSubmit={handlePlaceOrder} className="space-y-4 font-mono text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-bucks-cream/80 mb-1">
                      Receiver Name *
                    </label>
                    <input
                      required
                      type="text"
                      value={address.name}
                      onChange={(e) => setAddress({ ...address, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-bucks-card border border-bucks-cream/20 text-bucks-cream placeholder-bucks-cream/40 focus:outline-none focus:border-bucks-orange"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-bucks-cream/80 mb-1">
                      Phone Number *
                    </label>
                    <input
                      required
                      type="tel"
                      value={address.phone}
                      onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-bucks-card border border-bucks-cream/20 text-bucks-cream placeholder-bucks-cream/40 focus:outline-none focus:border-bucks-orange"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-bucks-cream/80 mb-1">
                    Delivery Address *
                  </label>
                  <input
                    required
                    type="text"
                    value={address.street}
                    onChange={(e) => setAddress({ ...address, street: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-bucks-card border border-bucks-cream/20 text-bucks-cream placeholder-bucks-cream/40 focus:outline-none focus:border-bucks-orange"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-bucks-cream/80 mb-1">
                      City & Pincode *
                    </label>
                    <input
                      required
                      type="text"
                      value={`${address.city} - ${address.pincode}`}
                      onChange={(e) => setAddress({ ...address, city: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-bucks-card border border-bucks-cream/20 text-bucks-cream placeholder-bucks-cream/40 focus:outline-none focus:border-bucks-orange"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-bucks-cream/80 mb-1">
                      Select Delivery Slot
                    </label>
                    <select
                      value={address.deliverySlot}
                      onChange={(e) => setAddress({ ...address, deliverySlot: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-bucks-card border border-bucks-cream/20 text-bucks-cream focus:outline-none focus:border-bucks-orange"
                    >
                      <option value="Today Evening (6:00 PM - 9:00 PM)">Today Evening (6:00 PM - 9:00 PM)</option>
                      <option value="Tomorrow Morning (7:00 AM - 10:00 AM)">Tomorrow Morning (7:00 AM - 10:00 AM)</option>
                      <option value="Tomorrow Afternoon (1:00 PM - 4:00 PM)">Tomorrow Afternoon (1:00 PM - 4:00 PM)</option>
                    </select>
                  </div>
                </div>

                {/* Amount Payable breakdown */}
                <div className="p-4 rounded-2xl bg-bucks-card border border-bucks-cream/15 space-y-2 font-mono text-xs">
                  <div className="flex justify-between text-bucks-cream/70">
                    <span>Order Subtotal</span>
                    <span className="text-bucks-cream font-bold">₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between text-bucks-cream/70">
                    <span>Sub-Zero Packaging & Dry Gel</span>
                    <span className="text-emerald-400 font-bold">INCLUDED</span>
                  </div>
                  <div className="flex justify-between text-bucks-cream/70">
                    <span>Cold Chain Transit</span>
                    <span className="text-bucks-cream">{subtotal >= 999 ? 'FREE' : '₹99'}</span>
                  </div>
                  <div className="pt-2 border-t border-bucks-cream/15 flex justify-between font-bold text-sm text-bucks-cream">
                    <span>Total Due</span>
                    <span className="font-serif font-black text-bucks-orange text-lg">
                      ₹{subtotal >= 999 ? subtotal : subtotal + 99}
                    </span>
                  </div>
                </div>

                {submission === 'error' && (
                  <p role="alert" className="mb-2 text-sm text-amber-200">Could not save your order. Check your details and try again.</p>
                )}
                <button
                  type="submit"
                  disabled={submission === 'saving'}
                  aria-busy={submission === 'saving'}
                  className="w-full py-4 rounded-full bg-bucks-orange hover:bg-bucks-cream hover:text-bucks-dark text-bucks-dark font-mono font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-2xl transition-all active:scale-98"
                >
                  <CreditCard className="w-4 h-4" />
                  {submission === 'saving' ? 'SAVING…' : <RollingText text="CONFIRM & DISPATCH COLD ORDER" />}
                </button>
              </form>
            </div>
          ) : (
            <div className="text-center py-10 space-y-4 font-mono">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <span className="text-[11px] text-bucks-orange font-bold uppercase">
                ORDER ID: {orderNumber}
              </span>

              <h3 className="font-serif font-black text-2xl sm:text-3xl text-bucks-cream uppercase tracking-tight">
                COLD ORDER CONFIRMED!
              </h3>

              <p className="text-xs text-bucks-cream/70 max-w-md mx-auto leading-relaxed font-sans">
                Thank you, {address.name}! Your seafood is being pulled from our -22°C deep cold chamber and packed in sealed honeycomb coolers. You will receive an SMS live tracking link as our reefer fleet departs.
              </p>

              <div className="p-4 rounded-2xl bg-bucks-card border border-bucks-cream/15 text-xs text-bucks-cream/80 max-w-sm mx-auto text-left space-y-1 font-mono">
                <p>📍 Destination: {address.street}, {address.city}</p>
                <p>🕒 Slot: {address.deliverySlot}</p>
                <p>❄️ Storage Temp: -18°C Monitored</p>
              </div>

              <div className="pt-4">
                <button
                  onClick={() => setIsCheckoutModalOpen(false)}
                  className="px-8 py-3.5 rounded-full bg-bucks-cream hover:bg-bucks-orange text-bucks-dark hover:text-bucks-dark font-mono font-bold text-xs uppercase tracking-widest transition-colors"
                >
                  <RollingText text="CONTINUE BROWSING" />
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
