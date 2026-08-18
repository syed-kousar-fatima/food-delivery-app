import React, { useEffect, useState } from 'react';
import { FiCheckCircle, FiClock, FiPackage, FiArrowRight, FiHome } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
const OrderConfirmation = () => {
  const navigate = useNavigate();
  const { cartItems, subtotal, clearCart } = useCart();
  
  const [orderSummary] = useState({
    items: [...cartItems],
    subtotal: subtotal,
    orderId: `FDX${Math.floor(10000000 + Math.random() * 90000000)}`,
    date: new Date().toLocaleString()
  });

  const deliveryFee = orderSummary.subtotal > 500 ? 0 : 40;
  const taxes = orderSummary.subtotal * 0.05; 
  const totalAmount = orderSummary.subtotal + deliveryFee + taxes;

  useEffect(() => {
    if (cartItems.length > 0) {
      clearCart();
    }
  }, []);
  if (orderSummary.items.length === 0) {
    return (
      <div className="pt-32 pb-24 max-w-3xl mx-auto px-4 text-center animate-fade-in">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">No recent order found.</h2>
        <button 
          onClick={() => navigate('/')} 
          className="bg-primary text-white px-8 py-3 rounded-2xl font-bold transition-all active:scale-95 shadow-lg shadow-primary/20"
        >
          Go to Home
        </button>
      </div>
    );
  }

  return (
    <div className="pt-24 lg:pt-32 pb-24 max-w-3xl mx-auto px-4 sm:px-6 animate-fade-in">
      
      <div className="flex flex-col items-center text-center mb-12">
        <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-500/10 rounded-full flex items-center justify-center mb-6 animate-bounce-slow">
          <FiCheckCircle size={40} className="text-emerald-500" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white font-display mb-2">
          Order Placed Successfully!
        </h1>
        <p className="text-xs sm:text-sm text-gray-500 dark:text-slate-400 font-bold">
          Thank you for choosing FoodieX. Your items have been removed from the cart and sent to the kitchen.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-[2rem] border border-gray-100 dark:border-slate-800 shadow-sm text-center">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Order ID</p>
          <p className="text-base font-black text-primary font-display">#{orderSummary.orderId}</p>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-[2rem] border border-gray-100 dark:border-slate-800 shadow-sm text-center">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Estimated Arrival</p>
          <div className="flex items-center justify-center gap-2 text-base font-black text-gray-900 dark:text-white font-display">
            <FiClock className="text-primary" />
            <span>30 - 45 Mins</span>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-gray-100 dark:border-slate-800 shadow-sm overflow-hidden mb-10">
        <div className="p-5 sm:p-6 border-b border-gray-50 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <FiPackage className="text-primary" size={18} />
            <h3 className="font-black text-gray-900 dark:text-white uppercase tracking-wider text-[11px] sm:text-xs">Ordered Items</h3>
          </div>
          <span className="text-[10px] font-black text-gray-400 bg-gray-50 dark:bg-slate-800 px-3 py-1 rounded-lg">
            {orderSummary.items.length} ITEMS
          </span>
        </div>
        
        <div className="p-5 sm:p-8">
         
          <div className="space-y-5 mb-8">
            {orderSummary.items.map((item) => (
              <div key={item.id} className="flex items-center justify-between group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl overflow-hidden border border-gray-100 dark:border-slate-800 shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-gray-900 dark:text-white text-xs sm:text-sm truncate">{item.name}</p>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                      Qty: <span className="text-primary">{item.quantity}</span> • {item.size || 'Standard'}
                    </p>
                  </div>
                </div>
                <span className="font-black text-gray-900 dark:text-white text-xs sm:text-sm">
                  ₹ {(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-5 border-t border-gray-50 dark:border-slate-800 space-y-2.5">
            <div className="flex justify-between text-[11px] font-bold text-gray-500 tracking-wide uppercase">
              <span>Subtotal</span>
              <span className="text-gray-900 dark:text-white">₹ {orderSummary.subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-[11px] font-bold text-gray-500 tracking-wide uppercase">
              <span>Delivery Fee</span>
              <span className={deliveryFee === 0 ? "text-emerald-500 font-black" : "text-gray-900 dark:text-white font-black"}>
                {deliveryFee === 0 ? 'FREE' : `₹ ${deliveryFee.toFixed(2)}`}
              </span>
            </div>
            <div className="flex justify-between items-center pt-3 border-t border-gray-50 dark:border-slate-800 mt-2">
              <span className="text-xs font-black text-gray-900 dark:text-white uppercase tracking-widest">Total Paid</span>
              <span className="text-xl font-black text-primary font-display">₹ {totalAmount.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <button 
          onClick={() => navigate('/track')}
          className="flex-1 bg-primary text-white py-4 rounded-2xl font-black text-sm shadow-lg shadow-primary/30 hover:bg-primary-hover active:scale-[0.98] transition-all flex items-center justify-center gap-2 group"
        >
          Track Order
          <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
        </button>
        <button 
          onClick={() => navigate('/')}
          className="flex-1 bg-gray-100 dark:bg-slate-800 text-gray-900 dark:text-white py-4 rounded-2xl font-black text-sm hover:bg-gray-200 dark:hover:bg-slate-700 transition-all flex items-center justify-center gap-2"
        >
          <FiHome size={18} />
          Back to Home
        </button>
      </div>

      <p className="mt-12 text-center text-[10px] text-gray-400 font-bold uppercase tracking-widest leading-loose">
        A confirmation email has been sent to your registered address. <br />
        Need help? <button className="text-primary hover:underline">Contact Support</button>
      </p>
    </div>
  );
};

export default OrderConfirmation;
