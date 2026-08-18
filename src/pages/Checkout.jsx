import React, { useState } from 'react';
import { 
  FiMapPin, FiPhone, FiCreditCard, FiArrowLeft, 
  FiCheckCircle, FiChevronRight, FiUser, FiTag, FiAlertCircle 
} from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Checkout = () => {
  const navigate = useNavigate();
  const { cartItems, subtotal } = useCart();

  const [paymentMethod, setPaymentMethod] = useState(null);
  const [error, setError] = useState("");

  const deliveryFee = subtotal > 500 ? 0 : 40;
  const taxes = subtotal * 0.05; 
  const totalAmount = subtotal + deliveryFee + taxes;

  const handlePlaceOrder = () => {
    if (!paymentMethod) {
      setError("Please select a payment method to continue.");
      setTimeout(() => setError(""), 3000);
      return;
    }

    setError("");
    navigate('/confirmation');
  };

  return (
    <div className="pt-24 lg:pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in">
    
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
    
        <div className="lg:col-span-8 space-y-8">
       
          <section className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-[2.5rem] border border-gray-100 dark:border-slate-800 shadow-sm">
            <h3 className="text-lg font-black text-gray-900 dark:text-white flex items-center gap-3 font-display mb-6">
              <FiMapPin className="text-primary" /> Delivery Address
            </h3>
            <div className="p-5 bg-primary/5 border-2 border-primary rounded-3xl relative">
              <FiCheckCircle className="absolute top-4 right-4 text-primary" />
              <p className="font-bold text-gray-900 dark:text-white mb-1 text-sm">Home</p>
              <p className="text-xs text-gray-500 dark:text-slate-400 leading-relaxed">
                Flat 402, Skyline Apartments, MG Road, Bangalore, Karnataka - 560001
              </p>
            </div>
          </section>
          <section className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-[2.5rem] border border-gray-100 dark:border-slate-800 shadow-sm">
            <div className="flex flex-col mb-6">
               <h3 className="text-lg font-black text-gray-900 dark:text-white flex items-center gap-3 font-display">
                <FiCreditCard className="text-primary" /> Payment Method
              </h3>
              {error && (
                <div className="mt-4 flex items-center gap-2 text-rose-500 bg-rose-50 dark:bg-rose-500/10 p-3 rounded-xl animate-fade-in">
                  <FiAlertCircle size={16} />
                  <span className="text-xs font-bold uppercase tracking-wider">{error}</span>
                </div>
              )}
            </div>

            <div className="space-y-3">
              {[
                { id: 'upi', label: 'UPI (PhonePe, Google Pay, BHIM)', icon: '⚡' },
                { id: 'card', label: 'Credit / Debit Cards', icon: '💳' },
                { id: 'cod', label: 'Cash on Delivery', icon: '💵' }
              ].map((method) => (
                <button
                  key={method.id}
                  onClick={() => {
                    setPaymentMethod(method.id);
                    setError("");
                  }}
                  className={`w-full flex items-center justify-between p-5 rounded-3xl border-2 transition-all ${
                    paymentMethod === method.id 
                    ? 'border-primary bg-primary/5' 
                    : 'border-gray-50 dark:border-slate-800 bg-gray-50 dark:bg-slate-800/30 hover:border-gray-200 dark:hover:border-slate-600'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className="text-xl">{method.icon}</span>
                    <span className="font-bold text-sm text-gray-900 dark:text-white">{method.label}</span>
                  </div>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === method.id ? 'border-primary' : 'border-gray-300 dark:border-slate-600'}`}>
                    {paymentMethod === method.id && <div className="w-2.5 h-2.5 bg-primary rounded-full" />}
                  </div>
                </button>
              ))}
            </div>
          </section>
        </div>
        <div className="lg:col-span-4 lg:sticky lg:top-32 h-fit">
          <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-[2.5rem] border border-gray-100 dark:border-slate-800 shadow-xl">
            <h3 className="text-xl font-black text-gray-900 dark:text-white font-display mb-6">Order Summary</h3>
            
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
              className={`w-full py-5 rounded-2xl font-black text-base shadow-xl transition-all flex items-center justify-center gap-3 group ${
                paymentMethod 
                ? 'bg-primary text-white shadow-primary/30 hover:bg-primary-hover active:scale-[0.98]' 
                : 'bg-gray-200 dark:bg-slate-800 text-gray-400 cursor-not-allowed'
              }`}
            >
              <span>{paymentMethod ? 'Place Order' : 'Select Payment Method'}</span>
              {paymentMethod && <FiChevronRight className="group-hover:translate-x-1 transition-transform" />}
            </button>

            <p className="text-center text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-6">
              Safe & Secure Payments
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Checkout;
