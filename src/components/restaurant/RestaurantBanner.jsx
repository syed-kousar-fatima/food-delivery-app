import React from 'react';
import { FiStar, FiClock, FiInfo, FiHeart, FiShare2 } from 'react-icons/fi';

const RestaurantBanner = ({ restaurant }) => {
  
  const bannerImg = restaurant?.coverImage || restaurant?.image || "https://i.pinimg.com/736x/7f/d5/bb/7fd5bb5cdc861b4b044b6e9770d66fb8.jpg";

  return (
    <div className="relative mb-12 animate-fade-in">
   
      <div className="h-64 sm:h-80 lg:h-[450px] w-full rounded-[2.5rem] sm:rounded-[3.5rem] overflow-hidden shadow-xl border border-gray-100 dark:border-slate-800 relative">
        <img 
          src={bannerImg} 
          alt={restaurant?.name || "Restaurant Banner"}
          className="w-full h-full object-cover transition-transform duration-1000 hover:scale-110"
          onError={(e) => {
            e.target.src = "https://i.pinimg.com/1200x/73/f8/a9/73f8a962194665f8ff4a72d0267f0fff.jpg";
          }}
        />
  
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      </div>

      <div className="relative -mt-24 mx-4 sm:mx-10 lg:mx-16 bg-white dark:bg-slate-900 rounded-[2.5rem] sm:rounded-[3rem] p-6 sm:p-10 shadow-2xl border border-gray-100 dark:border-slate-800 transition-all duration-300">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
         
          <div className="space-y-5 flex-1">
            <div className="flex flex-wrap items-center gap-4">
              <h1 className="text-3xl sm:text-5xl font-black font-display text-gray-900 dark:text-white leading-tight">
                {restaurant?.name}
              </h1>
              <span className="bg-emerald-100 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-black px-3 py-1 rounded-lg uppercase tracking-widest border border-emerald-200 dark:border-emerald-500/20">
                Open Now
              </span>
            </div>
            
            <p className="text-gray-600 dark:text-slate-400 font-bold text-base sm:text-lg">
              {restaurant?.cuisine} • {restaurant?.location}
            </p>
            
            <div className="flex flex-wrap items-center gap-6 sm:gap-10 pt-2">
           
              <div className="flex items-center gap-2.5">
                <div className="bg-yellow-400 p-2 rounded-xl shadow-lg shadow-yellow-400/20">
                  <FiStar className="text-white fill-white" size={18} />
                </div>
                <div className="flex flex-col">
                  <span className="font-black text-gray-900 dark:text-white text-lg leading-none">{restaurant?.rating}</span>
                  <span className="text-gray-400 text-[10px] font-bold uppercase tracking-tighter mt-1">1,200+ Ratings</span>
                </div>
              </div>
              
              <div className="flex items-center gap-3 text-gray-700 dark:text-slate-300">
                <div className="bg-primary/10 p-2 rounded-xl text-primary">
                  <FiClock size={20} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-black text-gray-400 uppercase leading-none mb-1">Delivery</span>
                  <span className="font-bold text-sm sm:text-base">{restaurant?.deliveryTime} mins</span>
                </div>
              </div>
              
              <div className="flex items-center gap-3 text-gray-700 dark:text-slate-300">
                <div className="bg-primary/10 p-2 rounded-xl text-primary">
                  <FiInfo size={20} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-black text-gray-400 uppercase leading-none mb-1">Fee</span>
                  <span className="font-bold text-sm sm:text-base">₹ {restaurant?.deliveryFee || '0'}</span>
                </div>
              </div>
            </div>
          </div>
          <div className="flex gap-4 w-full lg:w-auto">
            <button className="flex-1 lg:flex-none p-4 rounded-2xl border border-gray-100 dark:border-slate-800 text-gray-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 hover:border-rose-100 transition-all active:scale-90 shadow-sm">
              <FiHeart size={24} />
            </button>
            <button className="flex-1 lg:flex-none p-4 rounded-2xl border border-gray-100 dark:border-slate-800 text-gray-400 hover:text-primary hover:bg-primary/5 hover:border-primary/20 transition-all active:scale-90 shadow-sm">
              <FiShare2 size={24} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RestaurantBanner;
