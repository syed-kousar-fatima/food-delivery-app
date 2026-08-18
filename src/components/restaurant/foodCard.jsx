import { FiStar, FiPlus, FiMinus } from 'react-icons/fi';

const FoodCard = ({ food, quantity = 0, onAdd, onRemove }) => {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-4 border border-gray-100 dark:border-slate-800 hover:shadow-xl transition-all group">
      {/* Food Image */}
      <div className="relative aspect-square mb-4 overflow-hidden rounded-[2rem]">
        <img 
          src={food.image} 
          alt={food.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm p-1.5 rounded-lg">
          <div className={`w-3 h-3 rounded-full border-2 ${food.isVeg ? 'bg-emerald-500 border-emerald-200' : 'bg-rose-500 border-rose-200'}`} />
        </div>
        <div className="absolute top-3 right-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm px-2 py-1 rounded-xl flex items-center gap-1 text-[10px] font-black text-gray-900 dark:text-white">
          <FiStar className="text-yellow-400 fill-yellow-400" />
          {food.rating}
        </div>
      </div>

      {/* Info */}
      <div className="px-2">
        <h4 className="font-bold text-gray-900 dark:text-white mb-1 truncate">{food.name}</h4>
        <p className="text-xs text-gray-500 dark:text-slate-400 line-clamp-2 mb-4 h-8">
          {food.description}
        </p>
        
        <div className="flex items-center justify-between">
          <span className="text-lg font-black text-gray-900 dark:text-white">
            USD {food.price.toFixed(2)}
          </span>
          
          {quantity === 0 ? (
            <button 
              onClick={onAdd}
              className="bg-primary text-white p-2.5 rounded-2xl shadow-lg shadow-primary/20 hover:bg-primary-hover active:scale-90 transition-all"
            >
              <FiPlus size={20} />
            </button>
          ) : (
            <div className="flex items-center gap-3 bg-gray-100 dark:bg-slate-800 rounded-2xl p-1">
              <button 
                onClick={onRemove}
                className="p-1.5 hover:bg-white dark:hover:bg-slate-700 rounded-xl text-primary transition-all"
              >
                <FiMinus size={16} />
              </button>
              <span className="font-bold text-sm dark:text-white">{quantity}</span>
              <button 
                onClick={onAdd}
                className="p-1.5 hover:bg-white dark:hover:bg-slate-700 rounded-xl text-primary transition-all"
              >
                <FiPlus size={16} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
