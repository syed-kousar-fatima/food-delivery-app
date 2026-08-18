import { FiMinus, FiPlus, FiTrash2 } from 'react-icons/fi';

const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  return (
    <div className="flex items-center gap-4 p-4 bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 transition-all">
      {/* Food Image */}
      <div className="w-20 h-20 flex-shrink-0 rounded-xl overflow-hidden">
        <img 
          src={item.image} 
          alt={item.name} 
          className="w-full h-full object-cover"
        />
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <h4 className="font-bold text-gray-900 dark:text-white truncate">{item.name}</h4>
        <p className="text-sm text-gray-500 dark:text-slate-400 mb-2">{item.size || 'Standard'}</p>
        <p className="font-bold text-primary">USD {item.price.toFixed(2)}</p>
      </div>

      {/* Controls */}
      <div className="flex flex-col items-end gap-3">
        <button 
          onClick={() => onRemove(item.id)}
          className="text-gray-400 hover:text-rose-500 transition-colors"
        >
          <FiTrash2 size={18} />
        </button>
        
        <div className="flex items-center gap-3 bg-gray-100 dark:bg-slate-800 rounded-lg p-1">
          <button 
            onClick={() => onUpdateQuantity(item.id, -1)}
            className="p-1 hover:bg-white dark:hover:bg-slate-700 rounded-md transition-all text-gray-600 dark:text-slate-300"
          >
            <FiMinus size={14} />
          </button>
          <span className="text-sm font-bold w-4 text-center dark:text-white">{item.quantity}</span>
          <button 
            onClick={() => onUpdateQuantity(item.id, 1)}
            className="p-1 hover:bg-white dark:hover:bg-slate-700 rounded-md transition-all text-gray-600 dark:text-slate-300"
          >
            <FiPlus size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
