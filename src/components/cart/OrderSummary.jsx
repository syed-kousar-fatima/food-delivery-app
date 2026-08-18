import { useNavigate } from 'react-router-dom';

/**
 * OrderSummary Component
 * Rectified: Uses ₹ (Indian Rupee), reduced font sizes, and integrated navigation.
 */
const OrderSummary = ({ subtotal, deliveryFee = 40, taxes = 0 }) => {
  const navigate = useNavigate();
  
  // Calculate taxes if not provided (5% GST)
  const calculatedTaxes = taxes || Math.round(subtotal * 0.05);
  const total = subtotal + deliveryFee + calculatedTaxes;

  return (
    <div className="space-y-4 bg-gray-50 dark:bg-slate-800/50 p-6 rounded-3xl border border-gray-100 dark:border-slate-800 animate-fade-in">
      <div className="space-y-3">
        <div className="flex justify-between text-xs font-bold text-gray-500 dark:text-slate-400 uppercase tracking-wider">
          <span>Subtotal</span>
          <span className="text-gray-900 dark:text-white">₹ {subtotal}</span>
        </div>
        <div className="flex justify-between text-xs font-bold text-gray-500 dark:text-slate-400 uppercase tracking-wider">
          <span>Delivery Fee</span>
          <span className={deliveryFee === 0 ? "text-emerald-500" : "text-gray-900 dark:text-white"}>
            {deliveryFee === 0 ? 'FREE' : `₹ ${deliveryFee}`}
          </span>
        </div>
        <div className="flex justify-between text-xs font-bold text-gray-500 dark:text-slate-400 uppercase tracking-wider">
          <span>Taxes & Charges</span>
          <span className="text-gray-900 dark:text-white">₹ {calculatedTaxes}</span>
        </div>
      </div>

      <div className="pt-4 border-t border-gray-200 dark:border-slate-700">
        <div className="flex justify-between items-center mb-6">
          <span className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-widest">Total Amount</span>
          <span className="text-2xl font-black text-primary font-display">₹ {total}</span>
        </div>
        
        <button 
          onClick={() => navigate('/checkout')}
          className="w-full bg-primary hover:bg-primary-hover text-white py-4 rounded-2xl font-black text-base shadow-lg shadow-primary/30 transition-all active:scale-[0.98]"
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default OrderSummary;
