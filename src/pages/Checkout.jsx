import React, { useState } from 'react';
import { 
  FiMapPin, FiPhone, FiCreditCard, FiArrowLeft, 
  FiCheckCircle, FiChevronRight, FiUser, FiTag 
} from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

/**
 * Checkout Page Component
 * Rectified: Fixed decimal precision issues using .toFixed(2), 
 * fixed currency symbols, and ensured full responsiveness.
 */
const Checkout = () => {
  const navigate = useNavigate();
  const { cartItems, subtotal } = useCart();
  const [paymentMethod, setPaymentMethod] = useState('upi');

  // 1. Calculation Logic (Rectified for precision)
  const deliveryFee = subtotal > 500 ? 0 : 40;
  const taxes = subtotal * 0.05; // 5% GST
  const totalAmount = subtotal + deliveryFee + taxes;

  const handlePlaceOrder = () => {
    // Logic to clear cart and process payment would happen here
    navigate('/confirmation');
  };

  return (
    <div className="pt-24 lg:pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in">
      
      {/* --- HEADER --- */}
      <div className="flex items-center gap-4 mb-10">
        <button 
          onClick={() => navigate(-1)}
          className="p-2.5 bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 text-gray-600 dark:text-slate-400 hover:text-primary transition-all shadow-sm"
        >
          <FiArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white font-display">Checkout</h1>
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Final Step to your meal</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* --- LEFT COLUMN: DETAILS --- */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Delivery Address */}
          <section className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-[2.5rem] border border-gray-100 dark:border-slate-800 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-black text-gray-900 dark:text-white flex items-center gap-3 font-display">
                <FiMapPin className="text-primary" /> Delivery Address
              </h3>
              <button className="text-primary font-bold text-xs uppercase tracking-widest hover:underline">Add New</button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="relative p-5 bg-primary/5 border-2 border-primary rounded-3xl cursor-pointer">
                <FiCheckCircle className="absolute top-4 right-4 text-primary" />
                <p className="font-bold text-gray-900 dark:text-white mb-1 text-sm">Home</p>
                <p className="text-xs text-gray-500 dark:text-slate-400 leading-relaxed">
                  Flat 402, Skyline Apartments, MG Road, Bangalore, Karnataka - 560001
                </p>
              </div>
              <div className="p-5 bg-gray-50 dark:bg-slate-800/50 border-2 border-transparent rounded-3xl cursor-pointer hover:border-gray-200 dark:hover:border-slate-700 transition-all">
                <p className="font-bold text-gray-900 dark:text-white mb-1 text-sm">Office</p>
                <p className="text-xs text-gray-500 dark:text-slate-400 leading-relaxed">
                  Tech Park, Tower B, Indiranagar, Bangalore - 560038
                </p>
              </div>
            </div>
          </section>

          {/* Contact Information */}
          <section className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-[2.5rem] border border-gray-100 dark:border-slate-800 shadow-sm">
            <h3 className="text-lg font-black text-gray-900 dark:text-white flex items-center gap-3 font-display mb-6">
              <FiUser className="text-primary" /> Contact Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Full Name</label>
                <input type="text" placeholder="John Doe" className="w-full px-5 py-4 bg-gray-50 dark:bg-slate-800 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-primary/20 dark:text-white outline-none" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Phone Number</label>
                <input type="tel" placeholder="+91 98765 43210" className="w-full px-5 py-4 bg-gray-50 dark:bg-slate-800 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-primary/20 dark:text-white outline-none" />
              </div>
            </div>
          </section>

          {/* Payment Method */}
          <section className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-[2.5rem] border border-gray-100 dark:border-slate-800 shadow-sm">
            <h3 className="text-lg font-black text-gray-900 dark:text-white flex items-center gap-3 font-display mb-6">
              <FiCreditCard className="text-primary" /> Payment Method
            </h3>
            <div className="space-y-3">
              {['UPI', 'Card', 'COD'].map((m) => (
                <button
                  key={m}
                  onClick={() => setPaymentMethod(m.toLowerCase())}
                  className={`w-full flex items-center justify-between p-5 rounded-3xl border-2 transition-all ${
                    paymentMethod === m.toLowerCase() ? 'border-primary bg-primary/5' : 'border-gray-50 dark:border-slate-800 bg-gray-50 dark:bg-slate-800/30'
                  }`}
                >
                  <span className="font-bold text-sm text-gray-900 dark:text-white">{m === 'COD' ? 'Cash on Delivery' : m}</span>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === m.toLowerCase() ? 'border-primary' : 'border-gray-300'}`}>
                    {paymentMethod === m.toLowerCase() && <div className="w-2.5 h-2.5 bg-primary rounded-full" />}
                  </div>
                </button>
              ))}
            </div>
          </section>
        </div>

        {/* --- RIGHT COLUMN: ORDER SUMMARY --- */}
        <div className="lg:col-span-4 lg:sticky lg:top-32 h-fit">
          <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-[2.5rem] border border-gray-100 dark:border-slate-800 shadow-xl">
            <h3 className="text-xl font-black text-gray-900 dark:text-white font-display mb-6">Order Summary</h3>
            
            <div className="space-y-4 max-h-48 overflow-y-auto no-scrollbar mb-8 pr-2">
              {cartItems.map((item) => (
                <div key={item.id} className="flex justify-between items-center text-xs">
                  <span className="font-bold text-gray-700 dark:text-slate-300">x{item.quantity} {item.name}</span>
                  <span className="font-black text-gray-900 dark:text-white">₹ {(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            {/* Price Breakdown (Rectified Display) */}
            <div className="space-y-3 border-t border-gray-50 dark:border-slate-800 pt-6 mb-8">
              <div className="flex justify-between text-[11px] font-bold text-gray-500 tracking-wide uppercase">
                <span>Subtotal</span>
                <span className="text-gray-900 dark:text-white font-black">₹ {subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-[11px] font-bold text-gray-500 tracking-wide uppercase">
                <span>Delivery Fee</span>
                <span className={deliveryFee === 0 ? "text-emerald-500 font-black" : "text-gray-900 dark:text-white font-black"}>
                  {deliveryFee === 0 ? 'FREE' : `₹ ${deliveryFee.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between text-[11px] font-bold text-gray-500 tracking-wide uppercase">
                <span>Taxes & GST (5%)</span>
                <span className="text-gray-900 dark:text-white font-black">₹ {taxes.toFixed(2)}</span>
              </div>
            </div>

            <div className="flex justify-between items-center mb-10">
              <span className="text-xs font-black text-gray-900 dark:text-white uppercase tracking-widest">Total Amount</span>
              <span className="text-2xl font-black text-primary font-display">₹ {totalAmount.toFixed(2)}</span>
            </div>

            <button 
              onClick={handlePlaceOrder}
              className="w-full bg-primary text-white py-5 rounded-2xl font-black text-base shadow-xl shadow-primary/30 hover:bg-primary-hover active:scale-[0.98] transition-all flex items-center justify-center gap-3 group"
            >
              Place Order
              <FiChevronRight className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Checkout;
