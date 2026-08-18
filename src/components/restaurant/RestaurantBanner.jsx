import { FiStar, FiClock, FiInfo, FiHeart, FiShare2 } from 'react-icons/fi';

const RestaurantBanner = ({ restaurant }) => {
  return (
    <div className="relative mb-8">
      {/* Cover Image */}
      <div className="h-64 sm:h-80 w-full rounded-[2.5rem] overflow-hidden">
        <img 
          src={restaurant.coverImage} 
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      </div>

      {/* Info Card Overlay */}
      <div className="relative -mt-20 mx-4 sm:mx-10 bg-white dark:bg-slate-900 rounded-[2.5rem] p-6 sm:p-8 shadow-xl border border-gray-100 dark:border-slate-800 transition-colors">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl font-black font-display text-gray-900 dark:text-white">
                {restaurant.name}
              </h1>
              <span className="bg-emerald-100 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold px-2 py-1 rounded-lg uppercase tracking-wider">
                Open
              </span>
            </div>
            <p className="text-gray-500 dark:text-slate-400 font-medium mb-4">
              {restaurant.cuisine} • {restaurant.location}
            </p>
            
            <div className="flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="bg-yellow-400 p-1.5 rounded-lg">
                  <FiStar className="text-white fill-white" size={14} />
                </div>
                <span className="font-bold text-gray-900 dark:text-white">{restaurant.rating}</span>
                <span className="text-gray-400 text-sm">(1,200+ ratings)</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600 dark:text-slate-400">
                <FiClock className="text-primary" />
                <span className="font-bold">{restaurant.deliveryTime} mins</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600 dark:text-slate-400">
                <FiInfo className="text-primary" />
                <span className="font-bold">USD {restaurant.deliveryFee} Delivery Fee</span>
              </div>
            </div>
          </div>

          <div className="flex gap-3 w-full sm:w-auto">
            <button className="flex-1 sm:flex-none p-4 rounded-2xl border border-gray-100 dark:border-slate-800 text-gray-400 hover:text-rose-500 hover:border-rose-100 transition-all">
              <FiHeart size={20} />
            </button>
            <button className="flex-1 sm:flex-none p-4 rounded-2xl border border-gray-100 dark:border-slate-800 text-gray-400 hover:text-primary hover:border-primary/20 transition-all">
              <FiShare2 size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RestaurantBanner;
