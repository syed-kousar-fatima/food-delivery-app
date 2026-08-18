import React, { useState, useEffect } from 'react';
import { 
  FiMapPin, FiSearch, FiChevronDown, FiBell, FiShoppingBag, 
  FiStar, FiClock, FiPercent, FiArrowRight, FiHeart
} from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

import RestaurantCard from '../components/restaurant/RestaurantCard';
import CategoryCard from '../components/restaurant/CategoryCard';
import Logo from '../components/common/Logo';
import { useWishlist } from '../context/WishlistContext';

import { restaurants, categories, menuItems } from '../data/mockData';
const Home = () => {
  const navigate = useNavigate();
  const { isInWishlist, toggleWishlist } = useWishlist();


  const locations = ["MG Road, Bangalore", "Indiranagar, Bangalore", "Koramangala, Bangalore", "Whitefield, Bangalore", "Jayanagar, Bangalore"];
  const [selectedLocation, setSelectedLocation] = useState(locations[0]);
  const [isLocationOpen, setIsLocationOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [activeCategory, setActiveCategory] = useState(1);

  const filteredHotels = restaurants.filter(h => 
    h.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const filteredFoods = menuItems.filter(f => 
    f.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-950 transition-colors duration-500 pb-20 lg:pb-10">
     
      <nav className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-gray-100 dark:border-slate-800 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
          
          <div className="relative">
            <button 
              onClick={() => setIsLocationOpen(!isLocationOpen)}
              className="flex flex-col items-start group"
            >
              <span className="text-[10px] font-black text-gray-400 dark:text-slate-500 uppercase tracking-widest flex items-center gap-1">
                Deliver to <FiChevronDown className={`transition-transform ${isLocationOpen ? 'rotate-180' : ''}`} />
              </span>
              <div className="flex items-center gap-1 text-gray-900 dark:text-white font-black text-sm sm:text-base group-hover:text-primary transition-colors">
                <FiMapPin className="text-primary" />
                <span className="truncate max-w-[120px] sm:max-w-none">{selectedLocation}</span>
              </div>
            </button>

            {isLocationOpen && (
              <div className="absolute top-full left-0 mt-2 w-64 bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-gray-100 dark:border-slate-700 overflow-hidden animate-fade-in z-50">
                {locations.map((loc) => (
                  <button 
                    key={loc}
                    onClick={() => { setSelectedLocation(loc); setIsLocationOpen(false); }}
                    className="w-full text-left px-4 py-3 text-sm font-bold text-gray-600 dark:text-slate-300 hover:bg-primary/10 hover:text-primary transition-all"
                  >
                    {loc}
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2">
            <Logo />
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            <button className="relative p-2 text-gray-600 dark:text-slate-400 hover:text-primary transition-colors">
              <FiBell size={22} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-white dark:border-slate-900"></span>
            </button>
            <div className="hidden sm:block w-10 h-10 rounded-full bg-primary/10 border-2 border-primary overflow-hidden cursor-pointer hover:scale-110 transition-transform">
              <img src="https://i.pravatar.cc/100?img=12" alt="Profile" />
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-16">
        
        <div className="relative max-w-2xl mx-auto">
          <div className="relative group">
            <FiSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" size={20} />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => { setSearchQuery(e.target.value); setShowSuggestions(true); }}
              onFocus={() => setShowSuggestions(true)}
              placeholder="Search for Biryani house, Pizza, Burgers..."
              className="w-full pl-14 pr-6 py-4 sm:py-5 bg-white dark:bg-slate-900 rounded-[2rem] shadow-sm border border-gray-100 dark:border-slate-800 outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary dark:text-white transition-all text-sm sm:text-base font-medium"
            />
          </div>

          {showSuggestions && searchQuery.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-3 bg-white dark:bg-slate-800 rounded-[2rem] shadow-2xl border border-gray-100 dark:border-slate-700 p-6 z-40 max-h-[400px] overflow-y-auto no-scrollbar animate-fade-in">
              {filteredHotels.length > 0 && (
                <div className="mb-6">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 px-2">Restaurants</p>
                  {filteredHotels.map(h => (
                    <button 
                      key={h.id} 
                      onClick={() => { navigate(`/restaurant/${h.id}`); setShowSuggestions(false); }}
                      className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-gray-50 dark:hover:bg-slate-700 flex items-center gap-3 transition-all group"
                    >
                      <div className="p-2 bg-orange-100 dark:bg-orange-900/30 rounded-lg text-primary"><FiMapPin /></div>
                      <span className="font-bold text-gray-700 dark:text-slate-200 group-hover:text-primary">{h.name}</span>
                    </button>
                  ))}
                </div>
              )}
              {filteredFoods.length > 0 && (
                <div>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 px-2">Food Items</p>
                  {filteredFoods.map(f => (
                    <button 
                      key={f.id} 
                      onClick={() => { navigate(`/food/${f.id}`); setShowSuggestions(false); }}
                      className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-gray-50 dark:hover:bg-slate-700 flex items-center gap-3 transition-all group"
                    >
                      <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg text-emerald-500">🍕</div>
                      <span className="font-bold text-gray-700 dark:text-slate-200 group-hover:text-primary">{f.name}</span>
                    </button>
                  ))}
                </div>
              )}
              <button onClick={() => setShowSuggestions(false)} className="w-full mt-4 py-2 text-xs font-black text-primary hover:underline">Close Search</button>
            </div>
          )}
        </div>

        <section className="relative rounded-[2.5rem] sm:rounded-[4rem] bg-gradient-to-br from-primary to-secondary p-8 sm:p-16 overflow-hidden shadow-2xl shadow-primary/30 group">
          <div className="relative z-10 max-w-md space-y-6">
            <div className="bg-white/20 backdrop-blur-md w-fit px-4 py-1.5 rounded-full text-white text-[10px] font-black uppercase tracking-widest">Limited Time Offer</div>
            <h2 className="text-4xl sm:text-6xl font-black text-white leading-tight font-display">50% OFF <br /> <span className="text-gray-900">On Your First Order</span></h2>
            <button onClick={() => navigate('/restaurants')} className="bg-white text-primary px-10 py-4 rounded-2xl font-black shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2">Order Now <FiArrowRight /></button>
          </div>
          <img src="https://pngimg.com/uploads/burger_sandwich/burger_sandwich_PNG4135.png" alt="Hero Burger" className="absolute right-[-20px] bottom-[-20px] w-56 sm:w-80 lg:w-[480px] object-contain hidden md:block drop-shadow-2xl animate-bounce-slow" />
        </section>

        <section>
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-2xl font-black text-gray-900 dark:text-white font-display">What's on your mind?</h3>
            <button className="text-primary font-bold text-sm hover:underline">View all</button>
          </div>
          <div className="flex gap-6 sm:gap-10 overflow-x-auto pb-6 no-scrollbar snap-x">
            {categories.map((cat) => (
              <CategoryCard 
                key={cat.id} 
                category={cat} 
                isActive={activeCategory === cat.id}
                onClick={() => setActiveCategory(cat.id)}
              />
            ))}
          </div>
        </section>

        <section>
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-2xl font-black text-gray-900 dark:text-white font-display">Popular Restaurants</h3>
            <button className="text-primary font-bold text-sm hover:underline" onClick={() => navigate('/restaurants')}>View all</button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {restaurants.map((res) => (
              <RestaurantCard 
                key={res.id} 
                restaurant={res} 
                isFavorite={isInWishlist(res.id)}
                onToggleFavorite={() => toggleWishlist(res)}
              />
            ))}
          </div>
        </section>

        <section>
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-2xl font-black text-gray-900 dark:text-white font-display">Recommended Dishes</h3>
            <button className="text-primary font-bold text-sm hover:underline">View all</button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {menuItems.slice(0, 10).map((item) => (
              <div 
                key={item.id} 
                onClick={() => navigate(`/food/${item.id}`)}
                className="group bg-white dark:bg-slate-900 p-4 rounded-[2.5rem] border border-gray-100 dark:border-slate-800 hover:shadow-2xl transition-all cursor-pointer flex flex-col h-full"
              >
                <div className="relative aspect-square rounded-[2rem] overflow-hidden mb-4 border border-gray-50 dark:border-slate-800">
                  <img src={item.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={item.name} />
                  <div className="absolute top-2 right-2 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm px-2 py-1 rounded-xl flex items-center gap-1 text-[10px] font-black">
                    <FiStar className="text-yellow-400 fill-yellow-400" /> {item.rating}
                  </div>
                </div>
                <h5 className="font-bold text-sm text-gray-900 dark:text-white truncate mb-1 px-1">{item.name}</h5>
                <p className="text-[10px] text-gray-400 font-bold uppercase mb-3 px-1">{item.category}</p>
                <div className="flex items-center justify-between px-1 mt-auto">
                  <span className="text-primary font-black text-sm">₹ {item.price}</span>
                  <button className="w-8 h-8 bg-primary text-white rounded-xl flex items-center justify-center hover:scale-110 active:scale-90 transition-all font-bold shadow-lg shadow-primary/20">+</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="pb-12">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-2xl font-black text-gray-900 dark:text-white font-display">Special Offers</h3>
            <button className="text-primary font-bold text-sm hover:underline" onClick={() => navigate('/offers')}>View all</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-rose-500 to-pink-600 p-8 text-white group cursor-pointer hover:shadow-2xl transition-all duration-500">
              <div className="relative z-10 space-y-3">
                <h4 className="text-3xl font-black leading-tight">Flat ₹ 100 Off</h4>
                <p className="text-white/80 text-sm font-bold">On orders above ₹ 499</p>
                <div className="pt-4"><span className="border-2 border-dashed border-white/40 px-5 py-2.5 rounded-xl font-black text-xs">CODE: FOODIE100</span></div>
              </div>
              <FiPercent className="absolute -right-6 -bottom-6 text-white/10 w-40 h-40 rotate-12 group-hover:rotate-0 transition-transform duration-700" />
            </div>
            <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-emerald-500 to-teal-600 p-8 text-white group cursor-pointer hover:shadow-2xl transition-all duration-500">
              <div className="relative z-10 space-y-3">
                <h4 className="text-3xl font-black leading-tight">Free Delivery</h4>
                <p className="text-white/80 text-sm font-bold">On your first 3 orders</p>
                <div className="pt-4"><span className="border-2 border-dashed border-white/40 px-5 py-2.5 rounded-xl font-black text-xs">CODE: FREEDEL</span></div>
              </div>
              <FiClock className="absolute -right-6 -bottom-6 text-white/10 w-40 h-40 rotate-12 group-hover:rotate-0 transition-transform duration-700" />
            </div>
            <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-blue-500 to-indigo-600 p-8 text-white group cursor-pointer hover:shadow-2xl transition-all duration-500">
              <div className="relative z-10 space-y-3">
                <h4 className="text-3xl font-black leading-tight">20% Cashback</h4>
                <p className="text-white/80 text-sm font-bold">Using FoodieX Wallet</p>
                <div className="pt-4"><span className="border-2 border-dashed border-white/40 px-5 py-2.5 rounded-xl font-black text-xs">CODE: WALLET20</span></div>
              </div>
              <FiStar className="absolute -right-6 -bottom-6 text-white/10 w-40 h-40 rotate-12 group-hover:rotate-0 transition-transform duration-700" />
            </div>
          </div>
        </section>

      </main>
    </div>
  );
};

export default Home;
