import { FiStar, FiClock, FiHeart, FiArrowRight } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

/**
 * RestaurantCard Component
 * Integrated with navigation and "View Details" button.
 */
const RestaurantCard = ({ restaurant, isFavorite, onToggleFavorite }) => {
  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate(`/restaurant/${restaurant.id}`);
  };

  return (
    <div 
      onClick={handleNavigate}
      className="group bg-white dark:bg-slate-900 rounded-[2.5rem] overflow-hidden border border-gray-100 dark:border-slate-800 hover:shadow-2xl transition-all duration-500 cursor-pointer flex flex-col h-full"
    >
      {/* Image Container */}
      <div className="relative h-48 sm:h-56 overflow-hidden">
        <img 
          src={restaurant.image} 
          alt={restaurant.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {restaurant.isPromoted && (
            <span className="bg-gray-900/80 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-sm">
              Promoted
            </span>
          )}
          {restaurant.offer && (
            <span className="bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest w-fit shadow-lg shadow-primary/20">
              {restaurant.offer}
            </span>
          )}
        </div>

        {/* Favorite Button */}
        <button 
          onClick={(e) => { 
            e.stopPropagation(); // Prevents card-level navigation
            onToggleFavorite(); 
          }}
          className={`absolute top-4 right-4 p-2.5 rounded-2xl backdrop-blur-md transition-all active:scale-90 z-10 ${
            isFavorite 
              ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/30' 
              : 'bg-white/80 dark:bg-slate-900/80 text-gray-400 hover:text-rose-500'
          }`}
        >
          <FiHeart size={18} fill={isFavorite ? "currentColor" : "none"} />
        </button>

        {/* Rating Overlay */}
        <div className="absolute bottom-4 left-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm px-3 py-1.5 rounded-2xl flex items-center gap-1.5 shadow-sm">
          <FiStar className="text-yellow-400 fill-yellow-400" size={14} />
          <span className="text-sm font-black text-gray-900 dark:text-white">{restaurant.rating}</span>
        </div>
      </div>

      {/* Content Area */}
      <div className="p-6 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-1">
          <h3 className="font-black text-xl text-gray-900 dark:text-white truncate font-display group-hover:text-primary transition-colors">
            {restaurant.name}
          </h3>
          <span className="text-primary font-black text-sm whitespace-nowrap ml-2">
            USD {restaurant.priceRange}
          </span>
        </div>
        
        <p className="text-gray-500 dark:text-slate-400 text-sm mb-5 font-medium truncate">
          {restaurant.cuisine}
        </p>
        
        {/* Card Footer */}
        <div className="flex items-center justify-between pt-5 border-t border-gray-50 dark:border-slate-800/50 mt-auto">
          <div className="flex items-center gap-2 text-gray-600 dark:text-slate-400">
            <div className="bg-orange-100 dark:bg-orange-500/10 p-1.5 rounded-lg">
              <FiClock className="text-primary" size={14} />
            </div>
            <span className="text-xs font-bold">{restaurant.deliveryTime} mins</span>
          </div>
          
          {/* View Details Button */}
          <button 
            onClick={(e) => {
              e.stopPropagation();
              handleNavigate();
            }}
            className="flex items-center gap-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-4 py-2.5 rounded-xl font-bold text-[10px] uppercase tracking-wider hover:bg-primary dark:hover:bg-primary dark:hover:text-white transition-all shadow-md group/btn"
          >
            View Details 
            <FiArrowRight className="group-hover/btn:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default RestaurantCard;
