import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LOGO_URL } from '../constants';
import { CartItem } from '../types';

interface ReceiptViewProps {
  onBack: () => void;
  items: CartItem[];
}

export const ReceiptView: React.FC<ReceiptViewProps> = ({ onBack, items }) => {
  const [showNotification, setShowNotification] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowNotification(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const tax = subtotal * 0.1;
  const total = subtotal + tax;
  const totalQuantity = items.reduce((acc, item) => acc + item.quantity, 0);

  const now = new Date();
  const dateFormatted = now.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  const timeFormatted = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="max-w-xl mx-auto px-6 py-12 animate-in zoom-in-95 duration-500">
      <div className="bg-white rounded-3xl shadow-2xl relative z-10 overflow-hidden flex flex-col border border-outline-variant/30 ring-1 ring-black/5">
        <div className="pt-12 pb-8 px-8 flex flex-col items-center text-center">
          <motion.div 
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', damping: 15 }}
            className="w-20 h-20 rounded-full bg-surface-container flex items-center justify-center mb-6 shadow-sm ring-4 ring-primary/5 overflow-hidden p-2"
          >
            <img 
              src={LOGO_URL} 
              className="w-full h-full object-contain" 
              alt="Logo" 
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <h1 className="font-display text-3xl font-bold text-primary tracking-tight">Roti Bakar Oke</h1>
          <p className="text-[10px] font-medium text-on-surface-variant mt-1 opacity-70">Jl. Raya Siwalanpanji No.6, Kec. Buduran, Sidoarjo</p>
        </div>

        <div className="px-8">
          <div className="border-t border-dashed border-outline-variant w-full h-px opacity-50"></div>
        </div>

        <div className="py-10 px-8 text-center bg-surface/10">
          <p className="text-xs font-bold text-secondary uppercase tracking-widest mb-2 opacity-70">Total Payment</p>
          <div className="font-display text-5xl font-black text-primary flex items-baseline justify-center">
            <span className="text-2xl mr-1 font-bold">Rp</span>
            <span>{Math.round(total).toLocaleString('id-ID')}</span>
          </div>
        </div>

        {/* Order Details Addition */}
        <div className="px-8 py-6 space-y-4">
          <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-4">Detail Pesanan</p>
          <div className="space-y-3">
            {items.map((item, idx) => (
              <div key={idx} className="flex justify-between items-start">
                <div className="flex-1 pr-4">
                  <p className="text-sm font-bold text-on-surface leading-tight">{item.name}</p>
                  <p className="text-[10px] font-medium text-on-surface-variant opacity-60">
                    {item.quantity} x Rp {Math.round(item.price).toLocaleString('id-ID')}
                  </p>
                </div>
                <p className="text-sm font-bold text-on-surface whitespace-nowrap">
                  Rp {Math.round(item.price * item.quantity).toLocaleString('id-ID')}
                </p>
              </div>
            ))}
          </div>
          
          <div className="pt-4 mt-4 border-t border-dashed border-outline-variant/30 space-y-2">
            <div className="flex justify-between text-[11px] font-bold text-on-surface-variant">
              <span>Subtotal</span>
              <span>Rp {Math.round(subtotal).toLocaleString('id-ID')}</span>
            </div>
            <div className="flex justify-between text-[11px] font-bold text-on-surface-variant">
              <span>Tax (10%)</span>
              <span>Rp {Math.round(tax).toLocaleString('id-ID')}</span>
            </div>
          </div>
        </div>

        <div className="px-8 pb-10 space-y-4 pt-4 border-t border-outline-variant/30">
          <div className="flex justify-between items-center py-1">
            <span className="text-sm font-bold text-on-surface-variant">Total Items</span>
            <span className="text-sm font-bold text-on-surface">{totalQuantity} Products</span>
          </div>
          <div className="flex justify-between items-center py-1">
            <span className="text-sm font-bold text-on-surface-variant">Payment Method</span>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>payments</span>
              <span className="text-sm font-bold text-on-surface">Tunai</span>
            </div>
          </div>
          <div className="flex justify-between items-center py-1">
            <span className="text-sm font-bold text-on-surface-variant">Date & Time</span>
            <span className="text-sm font-bold text-on-surface">{dateFormatted} • {timeFormatted}</span>
          </div>
          <div className="flex justify-between items-center py-1">
            <span className="text-sm font-bold text-on-surface-variant">Transaction ID</span>
            <span className="text-sm font-bold text-on-surface font-mono">#OK-{Math.random().toString(36).substring(2, 7).toUpperCase()}</span>
          </div>
        </div>

        <div className="px-8 pb-8 flex flex-col gap-3">
          <button 
            onClick={onBack}
            className="w-full py-5 bg-primary text-on-primary rounded-2xl font-bold text-sm flex items-center justify-center gap-3 shadow-xl active:scale-95 transition-all hover:bg-primary-container"
          >
            <span className="material-symbols-outlined text-lg">point_of_sale</span>
            Back to Cashier
          </button>
          <button className="w-full py-3 text-primary font-bold text-xs flex items-center justify-center gap-2 hover:bg-surface-container-low rounded-xl transition-colors">
            <span className="material-symbols-outlined text-lg">print</span>
            Print Paper Receipt
          </button>
        </div>

        {/* Jagged edge effect simulation */}
        <div className="h-6 w-full opacity-5 bg-[radial-gradient(circle, #221919 40%, transparent 40%)] bg-[length:16px_16px] bg-repeat-x"></div>
      </div>

      <AnimatePresence>
        {showNotification && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: -20, x: '-50%' }}
            animate={{ opacity: 1, scale: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, scale: 0.9, y: -20, x: '-50%' }}
            className="fixed top-8 left-1/2 bg-on-background text-on-primary px-8 py-4 rounded-full flex items-center gap-3 shadow-[0_20px_50px_rgba(0,0,0,0.3)] z-[100]"
          >
            <span className="material-symbols-outlined text-emerald-400" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
            <span className="text-sm font-bold tracking-tight">Receipt sent to customer email</span>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="mt-12 text-center">
        <p className="text-xs font-medium text-on-surface-variant max-w-xs mx-auto leading-relaxed">
          Thank you for shopping at Roti Bakar Oke. Your support helps our local bakery grow.
        </p>
      </footer>
    </div>
  );
};
