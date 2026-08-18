import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  FiStar, 
  FiClock, 
  FiInfo, 
  FiHeart, 
  FiShare2, 
  FiSearch, 
  FiChevronRight,
  FiMapPin,
  FiArrowLeft
} from 'react-icons/fi';
import RestaurantBanner from '../components/restaurant/RestaurantBanner';
import FoodCard from '../components/restaurant/FoodCard';
import { restaurants, menuItems } from '../data/mockData';
import { useCart } from '../context/CartContext';
import Badge from '../components/ui/Badge';

const RestaurantDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, updateQuantity, cartItems } = useCart();
  
  const [activeTab, setActiveTab] = useState('Menu');
  const [activeCategory, setActiveCategory] = useState('All');

  const restaurant = restaurants.find(r => String(r.id) === String(id));
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!restaurant) {
    return (
      <div className="pt-32 text-center min-h-screen flex flex-col items-center justify-center px-4">
        <div className="bg-orange-50 dark:bg-orange-950/20 p-6 rounded-full mb-6">
          <FiInfo size={48} className="text-primary" />
        </div>
        <h2 className="text-3xl font-black text-gray-900 dark:text-white font-display mb-4">Restaurant not found</h2>
        <p className="text-gray-500 dark:text-slate-400 mb-8 max-w-md">The restaurant you're looking for doesn't exist or may have been removed.</p>
        <button 
          onClick={() => navigate('/')}
          className="flex items-center gap-2 bg-primary text-white px-8 py-3 rounded-2xl font-bold hover:bg-primary-hover transition-all"
        >
          <FiArrowLeft /> Back to Home
        </button>
      </div>
    );
  }
  const items = menuItems.filter(item => String(item.restaurantId) === String(restaurant.id));
  const filteredItems = activeCategory === 'All' 
    ? items 
    : items.filter(item => item.category === activeCategory);

  const restaurantCategories = ['All', ...new Set(items.map(item => item.category))];

  const getItemQuantity = (itemId) => {
    const item = cartItems.find(i => i.id === itemId);
    return item ? item.quantity : 0;
  };

  return (
    <div className="animate-fade-in pb-24 relative">
      <RestaurantBanner restaurant={restaurant} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="flex flex-col lg:flex-row gap-12">
          
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-32 space-y-2">
              <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-6 px-4">Menu Categories</h3>
              {restaurantCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`w-full flex items-center justify-between px-6 py-4 rounded-2xl font-bold transition-all ${
                    activeCategory === cat 
                      ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                      : 'text-gray-600 dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {cat}
                  <FiChevronRight className={activeCategory === cat ? 'opacity-100' : 'opacity-0'} />
                </button>
              ))}
            </div>
          </aside>

          <div className="flex-1 min-w-0">
            
            <div className="flex items-center gap-8 border-b border-gray-100 dark:border-slate-800 mb-8 overflow-x-auto no-scrollbar">
              {['Menu', 'Reviews', 'Info'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-4 text-sm font-black uppercase tracking-widest transition-all relative whitespace-nowrap ${
                    activeTab === tab 
                      ? 'text-primary' 
                      : 'text-gray-400 dark:text-slate-500 hover:text-gray-600 dark:hover:text-slate-300'
                  }`}
                >
                  {tab}
                  {activeTab === tab && (
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-t-full" />
                  )}
                </button>
              ))}
            </div>

            <div className="lg:hidden flex gap-3 overflow-x-auto pb-6 mb-6 no-scrollbar snap-x">
              {restaurantCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2.5 rounded-full text-xs font-black whitespace-nowrap transition-all snap-start ${
                    activeCategory === cat 
                      ? 'bg-primary text-white shadow-lg shadow-primary/30' 
                      : 'bg-white dark:bg-slate-900 text-gray-500 dark:text-slate-400 border border-gray-100 dark:border-slate-800 shadow-sm'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {activeTab === 'Menu' && (
              <div className="space-y-10 animate-fade-in">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <h2 className="text-2xl font-black text-gray-900 dark:text-white font-display">
                    {activeCategory} Items
                  </h2>
                  <div className="relative w-full sm:w-64">
                    <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input 
                      type="text" 
                      placeholder="Search in menu..." 
                      className="w-full pl-10 pr-4 py-2.5 bg-gray-50 dark:bg-slate-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-primary/20 dark:text-white outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
                  {filteredItems.map((food) => (
                    <div 
                      key={food.id} 
                      onClick={() => navigate(`/food/${food.id}`)} 
                      className="cursor-pointer"
                    >
                      <FoodCard 
                        food={food}
                        quantity={getItemQuantity(food.id)}
                        onAdd={(e) => { e.stopPropagation(); addToCart(food); }}
                        onRemove={(e) => { e.stopPropagation(); updateQuantity(food.id, -1); }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
            {activeTab === 'Reviews' && (
              <div className="space-y-8 animate-fade-in">
                <div className="flex flex-col sm:flex-row gap-8 items-center p-8 bg-gray-50 dark:bg-slate-800/50 rounded-[2.5rem] border border-gray-100 dark:border-slate-800">
                  <div className="text-center">
                    <div className="text-6xl font-black text-gray-900 dark:text-white leading-none">{restaurant.rating}</div>
                    <div className="flex justify-center text-yellow-400 my-4">
                      {[1, 2, 3, 4, 5].map(i => <FiStar key={i} fill={i <= Math.floor(restaurant.rating) ? "currentColor" : "none"} />)}
                    </div>
                    <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">1,248 Reviews</div>
                  </div>
                  <div className="flex-1 w-full space-y-3 font-bold">
                    {[5, 4, 3, 2, 1].map(star => (
                      <div key={star} className="flex items-center gap-4">
                        <span className="text-xs w-4 text-gray-500">{star}</span>
                        <div className="flex-1 h-2 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
                          <div className="h-full bg-primary rounded-full" style={{ width: `${star * 18}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'Info' && (
              <div className="space-y-8 animate-fade-in px-4 sm:px-0">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10">
                  
                  <div className="bg-white dark:bg-slate-900 p-8 sm:p-10 rounded-[2.5rem] border border-gray-100 dark:border-slate-800 shadow-sm transition-all hover:shadow-md">
                    <h4 className="text-2xl font-black mb-6 text-gray-900 dark:text-white font-display">
                      About
                    </h4>
                    <p className="text-gray-600 dark:text-slate-400 text-base sm:text-lg leading-relaxed font-medium">
                      {restaurant.description || "Authentic flavors prepared with fresh ingredients daily. Experience the best dining in the city."}
                    </p>
                  </div>

                  <div className="bg-white dark:bg-slate-900 p-8 sm:p-10 rounded-[2.5rem] border border-gray-100 dark:border-slate-800 shadow-sm transition-all hover:shadow-md">
                    <h4 className="text-2xl font-black mb-6 text-gray-900 dark:text-white font-display">
                      Delivery Details
                    </h4>
                    <ul className="space-y-6">
                      <li className="flex items-center gap-4 text-base sm:text-lg font-bold text-gray-700 dark:text-slate-300">
                        <div className="bg-orange-100 dark:bg-orange-500/10 p-2 rounded-xl text-primary">
                          <FiClock size={20} />
                        </div>
                        <span>Delivery Time: <span className="text-gray-900 dark:text-white font-black">{restaurant.deliveryTime} mins</span></span>
                      </li>
                      <li className="flex items-center gap-4 text-base sm:text-lg font-bold text-gray-700 dark:text-slate-300">
                        <div className="bg-orange-100 dark:bg-orange-500/10 p-2 rounded-xl text-primary">
                          <FiInfo size={20} />
                        </div>
                        <span>Delivery Fee: <span className="text-gray-900 dark:text-white font-black">₹ {restaurant.deliveryFee}</span></span>
                      </li>
                      <li className="flex items-center gap-4 text-base sm:text-lg font-bold text-gray-700 dark:text-slate-300">
                        <div className="bg-orange-100 dark:bg-orange-500/10 p-2 rounded-xl text-primary">
                          <FiMapPin size={20} />
                        </div>
                        <span className="truncate">Location: <span className="text-gray-900 dark:text-white font-black">{restaurant.location}</span></span>
                      </li>
                    </ul>
                  </div>

                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RestaurantDetails;
