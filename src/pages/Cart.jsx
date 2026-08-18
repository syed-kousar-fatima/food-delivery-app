import React from 'react';
import { FiMinus, FiPlus, FiTrash2, FiX, FiShoppingBag, FiArrowLeft, FiChevronRight } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

/**
 * Shopping Cart Page
 * Fixed: Navbar spacing (pt-24), Reduced font sizes, and Responsive 2-column layout.
 */
const Cart = () => {
  const navigate = useNavigate();
  const { cartItems, updateQuantity, removeItem, subtotal } = useCart();

  // Price Breakdown Calculations
  const deliveryFee = subtotal > 500 ? 0 : 40; 
  const taxes = Math.round(subtotal * 0.05);
  const totalAmount = subtotal + deliveryFee + taxes;

  if (cartItems.length === 0) {
    return (
      <div className="pt-32 min-h-[80vh] flex flex-col items-center justify-center text-center px-6 animate-fade-in">
        <div className="w-16 h-16 bg-gray-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-6">
          <FiShoppingBag size={28} className="text-gray-400" />
        </div>
        <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Your cart is empty</h2>
        <p className="text-xs text-gray-500 dark:text-slate-400 mb-8 max-w-xs">Add some delicious items from our menu to get started!</p>
        <button 
          onClick={() => navigate('/')}
          className="bg-primary text-white px-8 py-3 rounded-xl font-bold text-sm transition-all active:scale-95 shadow-lg shadow-primary/20"
        >
          Go to Home
        </button>
      </div>
    );
  }

  return (
    /* pt-24 ensures the content starts below your sticky navbar */
    <div className="pt-24 lg:pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in">
      
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        
        {/* --- LEFT SIDE: ITEMS LIST (Main Content) --- */}
        <div className="flex-1 w-full space-y-6">
          <div className="flex justify-between items-center mb-2">
            <h1 className="text-xl font-black text-gray-900 dark:text-white font-display">My Cart</h1>
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest bg-gray-100 dark:bg-slate-800 px-3 py-1 rounded-full">
              {cartItems.length} Items
            </span>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-gray-100 dark:border-slate-800 overflow-hidden shadow-sm">
            <div className="divide-y divide-gray-50 dark:divide-slate-800">
              {cartItems.map((item) => (
                <div key={item.id} className="p-5 sm:p-6 flex items-center gap-4 sm:gap-6 group">
                  {/* Food Image */}
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden shrink-0 border border-gray-100 dark:border-slate-800">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <h3 className="text-sm font-bold text-gray-900 dark:text-white truncate pr-4">{item.name}</h3>
                      <button 
                        onClick={() => removeItem(item.id)}
                        className="text-gray-300 hover:text-rose-500 transition-colors"
                      >
                        <FiTrash2 size={14} />
                      </button>
                    </div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">{item.size || 'Standard'}</p>
                    
                    <div className="flex justify-between items-center">
                      <p className="text-sm font-black text-primary">₹ {item.price}</p>
                      
                      {/* Quantity Controls */}
                      <div className="flex items-center gap-3 bg-gray-50 dark:bg-slate-800/50 rounded-lg p-1 border border-gray-100 dark:border-slate-700">
                        <button 
                          onClick={() => updateQuantity(item.id, -1)}
                          className="w-7 h-7 flex items-center justify-center rounded-md bg-white dark:bg-slate-700 text-gray-400 hover:text-primary shadow-sm active:scale-90 transition-all"
                        >
                          <FiMinus size={12} />
                        </button>
                        <span className="text-xs font-black text-gray-900 dark:text-white w-4 text-center">
                          {item.quantity}
                        </span>
                        <button 
                          onClick={() => updateQuantity(item.id, 1)}
                          className="w-7 h-7 flex items-center justify-center rounded-md bg-white dark:bg-slate-700 text-gray-400 hover:text-primary shadow-sm active:scale-90 transition-all"
                        >
                          <FiPlus size={12} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button 
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-widest hover:text-primary transition-colors px-2"
          >
            <FiArrowLeft /> Add more items
          </button>
        </div>

        {/* --- RIGHT SIDE: SUMMARY (Sticky on Desktop) --- */}
        <div className="w-full lg:w-[380px] lg:sticky lg:top-32">
          <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-6 sm:p-8 border border-gray-100 dark:border-slate-800 shadow-xl shadow-gray-200/20 dark:shadow-none">
            <h2 className="text-lg font-black text-gray-900 dark:text-white font-display mb-6">Bill Details</h2>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-xs font-bold text-gray-500 dark:text-slate-400 tracking-wide">
                <span>Item Total</span>
                <span className="text-gray-900 dark:text-white font-black">₹ {subtotal}</span>
              </div>
              <div className="flex justify-between text-xs font-bold text-gray-500 dark:text-slate-400 tracking-wide">
                <span>Delivery Fee</span>
                <span className={deliveryFee === 0 ? "text-emerald-500" : "text-gray-900 dark:text-white font-black"}>
                  {deliveryFee === 0 ? 'FREE' : `₹ ${deliveryFee}`}
                </span>
              </div>
              <div className="flex justify-between text-xs font-bold text-gray-500 dark:text-slate-400 tracking-wide">
                <span>Taxes & Charges</span>
                <span className="text-gray-900 dark:text-white font-black">₹ {taxes}</span>
              </div>
            </div>

            <div className="pt-5 border-t border-gray-100 dark:border-slate-800 mb-8">
              <div className="flex justify-between items-center">
                <span className="text-sm font-black text-gray-900 dark:text-white uppercase">Total Amount</span>
                <span className="text-xl font-black text-primary font-display">₹ {totalAmount}</span>
              </div>
            </div>

            <button 
              onClick={() => navigate('/checkout')}
              className="w-full bg-primary text-white py-4 rounded-2xl font-black text-sm shadow-lg shadow-primary/30 hover:bg-primary-hover active:scale-[0.98] transition-all flex items-center justify-center gap-2 group"
            >
              Proceed to Checkout
              <FiChevronRight className="group-hover:translate-x-1 transition-transform" />
            </button>

            <div className="mt-6 p-4 bg-gray-50 dark:bg-slate-800/50 rounded-2xl border border-gray-100 dark:border-slate-700">
              <p className="text-[10px] text-gray-400 font-bold text-center leading-relaxed">
                Safe and secure payments. 100% Authentic food guaranteed.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Cart;
