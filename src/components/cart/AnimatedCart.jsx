import { FiX, FiArrowLeft, FiMinus, FiPlus, FiTrash2 } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import CartItem from './CartItem';
import OrderSummary from './OrderSummary';
import EmptyCart from './EmptyCart';
import { useCart } from '../../context/CartContext';

/**
 * AnimatedCart Sidebar Component
 * Features:
 * - Fixed Header and Footer with scrollable item list
 * - Custom scrollbar for better UI
 * - Integrated navigation to Checkout page
 * - Prevents "undefined" errors for cart items
 */
const AnimatedCart = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const { 
    cartItems = [], 
    updateQuantity, 
    removeItem, 
    subtotal = 0 
  } = useCart() || {};

  const handleCheckout = () => {
    onClose(); // Close the sidebar drawer
    navigate('/checkout'); // Navigate to the checkout page
  };

  return (
    <>
      {/* Overlay - Background dimming */}
      <div 
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-[150] transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Sidebar Drawer */}
      <aside className={`fixed top-0 right-0 h-full w-full sm:w-[450px] bg-white dark:bg-slate-900 z-[200] shadow-2xl transition-transform duration-500 ease-in-out transform flex flex-col ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        
        {/* 1. FIXED HEADER */}
        <div className="p-6 flex items-center justify-between border-b border-gray-100 dark:border-slate-800 shrink-0">
          <div className="flex items-center gap-3">
            <button 
              onClick={onClose} 
              className="p-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-full text-gray-600 dark:text-slate-400 sm:hidden"
            >
              <FiArrowLeft size={20} />
            </button>
            <div>
              <h2 className="text-xl font-black text-gray-900 dark:text-white font-display">Your Cart</h2>
              <span className="bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-lg">
                {cartItems.length} Items
              </span>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-full text-gray-400 transition-colors"
          >
            <FiX size={24} />
          </button>
        </div>

        {/* 2. SCROLLABLE CONTENT AREA */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
          {cartItems.length > 0 ? (
            <>
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex gap-4 p-2 rounded-2xl hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors">
                     <img src={item.image} className="w-16 h-16 rounded-xl object-cover" alt={item.name} />
                     <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start">
                          <h4 className="text-sm font-bold text-gray-900 dark:text-white truncate">{item.name}</h4>
                          <button 
                            onClick={() => removeItem(item.id)} 
                            className="text-gray-400 hover:text-rose-500 transition-colors"
                          >
                            <FiTrash2 size={14}/>
                          </button>
                        </div>
                        <p className="text-[10px] text-gray-400 font-bold mb-2">{item.size || 'Standard'}</p>
                        <div className="flex justify-between items-center">
                           <span className="text-sm font-black text-primary">₹ {item.price}</span>
                           <div className="flex items-center gap-3 bg-white dark:bg-slate-700 rounded-lg p-1 shadow-sm border border-gray-100 dark:border-slate-600">
                              <button 
                                onClick={() => updateQuantity(item.id, -1)} 
                                className="text-gray-400 hover:text-primary transition-all"
                              >
                                <FiMinus size={12}/>
                              </button>
                              <span className="text-xs font-bold w-4 text-center dark:text-white">{item.quantity}</span>
                              <button 
                                onClick={() => updateQuantity(item.id, 1)} 
                                className="text-gray-400 hover:text-primary transition-all"
                              >
                                <FiPlus size={12}/>
                              </button>
                           </div>
                        </div>
                     </div>
                  </div>
                ))}
              </div>
              
              {/* Promo Code Input Section */}
              <div className="mt-8 p-4 bg-gray-50 dark:bg-slate-800/50 rounded-2xl border border-dashed border-gray-200 dark:border-slate-700">
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="Enter Promo Code" 
                    className="flex-1 bg-white dark:bg-slate-900 border-none rounded-xl px-4 py-2 text-xs font-bold dark:text-white focus:ring-2 focus:ring-primary/20 outline-none"
                  />
                  <button className="bg-gray-900 dark:bg-white dark:text-gray-900 text-white px-4 py-2 rounded-xl font-black text-xs hover:opacity-90 transition-all active:scale-95">
                    Apply
                  </button>
                </div>
              </div>
            </>
          ) : (
            /* Empty State Component */
            <EmptyCart onClose={onClose} />
          )}
        </div>

        {/* 3. FIXED FOOTER - Order Summary and Total */}
        {cartItems.length > 0 && (
          <div className="p-6 border-t border-gray-100 dark:border-slate-800 bg-white dark:bg-slate-900 shrink-0 shadow-[0_-10px_20px_rgba(0,0,0,0.03)]">
            <div className="space-y-2 mb-6">
              <div className="flex justify-between text-xs font-bold text-gray-500">
                <span>Subtotal</span>
                <span className="text-gray-900 dark:text-white font-black">₹ {subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-xs font-bold text-gray-500">
                <span>Delivery Fee</span>
                <span className="text-gray-900 dark:text-white font-black">₹ 40.00</span>
              </div>
              <div className="flex justify-between items-center pt-2 mt-2 border-t border-gray-50 dark:border-slate-800">
                <span className="text-sm font-black text-gray-900 dark:text-white uppercase">Total</span>
                <span className="text-xl font-black text-primary font-display">₹ {(subtotal + 40).toFixed(2)}</span>
              </div>
            </div>

            <button 
              onClick={handleCheckout}
              className="w-full bg-primary text-white py-4 rounded-2xl font-black text-sm shadow-lg shadow-primary/30 hover:bg-primary-hover active:scale-[0.98] transition-all"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </aside>

      {/* Custom Scrollbar CSS */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 5px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #E5E7EB;
          border-radius: 10px;
        }
        .dark .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #334155;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #FF6800;
        }
      `}</style>
    </>
  );
};

export default AnimatedCart;
