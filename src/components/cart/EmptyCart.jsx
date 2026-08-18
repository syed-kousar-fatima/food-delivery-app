import { FiShoppingBag } from 'react-icons/fi';

const EmptyCart = ({ onClose }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center px-6">
      <div className="w-24 h-24 bg-orange-100 dark:bg-orange-500/10 rounded-full flex items-center justify-center mb-6">
        <FiShoppingBag size={48} className="text-primary" />
      </div>
      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Your cart is empty</h3>
      <p className="text-gray-500 dark:text-slate-400 mb-8 max-w-[250px]">
        Looks like you haven't added anything to your cart yet.
      </p>
      <button 
        onClick={onClose}
        className="bg-primary hover:bg-primary-hover text-white px-8 py-3 rounded-full font-bold transition-all"
      >
        Start Selecting the Dish
      </button>
    </div>
  );
};

export default EmptyCart;
