import React, { useState } from 'react';
import { 
  FiMapPin, FiSearch, FiChevronDown, FiBell, FiShoppingBag, 
  FiStar, FiClock, FiPercent, FiArrowRight 
} from 'react-icons/fi';

// Mock Data for Functionality
const locations = ["MG Road, Bangalore", "Indiranagar, Bangalore", "Koramangala, Bangalore", "Whitefield, Bangalore", "Jayanagar, Bangalore"];
const hotels = ["Pizza Palace", "Burger Hub", "Sushi World", "Biryani House", "Kebab Express", "The Dessert Shop"];
const foodNames = ["Margherita Pizza", "Classic Cheese Burger", "Chicken Biryani", "Salmon Sushi", "Chocolate Lava Cake", "Paneer Tikka"];
const categories = [
  { id: 1, name: "Pizza", icon: "🍕" },
  { id: 2, name: "Burger", icon: "🍔" },
  { id: 3, name: "Biryani", icon: "🥘" },
  { id: 4, name: "Desserts", icon: "🍰" },
  { id: 5, name: "Chinese", icon: "🍜" },
  { id: 6, name: "Sushi", icon: "🍣" },
  { id: 7, name: "Healthy", icon: "🥗" },
  { id: 8, name: "Drinks", icon: "🥤" },
  { id: 9, name: "Snacks", icon: "🍟" },
  { id: 10, name: "Breakfast", icon: "🍳" },
];

const Home = () => {
  // States
  const [selectedLocation, setSelectedLocation] = useState(locations[0]);
  const [isLocationOpen, setIsLocationOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [activeCategory, setActiveCategory] = useState(1);

  // Filtered Suggestions
  const filteredHotels = hotels.filter(h => h.toLowerCase().includes(searchQuery.toLowerCase()));
  const filteredFoods = foodNames.filter(f => f.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-950 transition-colors duration-500 pb-20 lg:pb-0">
      
      {/* --- 1. RESPONSIVE NAVBAR --- */}
      <nav className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-gray-100 dark:border-slate-800 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
          
          {/* Location Selector */}
          <div className="relative">
            <button 
              onClick={() => setIsLocationOpen(!isLocationOpen)}
              className="flex flex-col items-start group"
            >
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1">
                Deliver to <FiChevronDown className={`transition-transform ${isLocationOpen ? 'rotate-180' : ''}`} />
              </span>
              <div className="flex items-center gap-1 text-gray-900 dark:text-white font-black text-sm sm:text-base group-hover:text-primary transition-colors">
                <FiMapPin className="text-primary" />
                <span className="truncate max-w-[150px] sm:max-w-none">{selectedLocation}</span>
              </div>
            </button>

            {/* Location Dropdown */}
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

          {/* Logo (Centered on Desktop) */}
          <div className="hidden lg:flex items-center gap-2 absolute left-1/2 -translate-x-1/2">
            <div className="bg-primary p-2 rounded-xl rotate-12 group-hover:rotate-0 transition-transform">
              <FiShoppingBag className="text-white text-xl" />
            </div>
            <span className="text-2xl font-black font-display text-gray-900 dark:text-white">
              Foodie<span className="text-primary">X</span>
            </span>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 sm:gap-5">
            <button className="relative p-2 text-gray-600 dark:text-slate-400 hover:text-primary transition-colors">
              <FiBell size={22} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-white dark:border-slate-900"></span>
            </button>
            <div className="hidden sm:block w-10 h-10 rounded-full bg-primary/10 border-2 border-primary overflow-hidden cursor-pointer hover:scale-110 transition-transform">
              <img src="https://i.pravatar.cc/100" alt="Profile" />
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-12">
        
        {/* --- 2. SEARCH BAR WITH SUGGESTIONS --- */}
        <div className="relative max-w-2xl mx-auto">
          <div className="relative group">
            <FiSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" size={20} />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => { setSearchQuery(e.target.value); setShowSuggestions(true); }}
              onFocus={() => setShowSuggestions(true)}
              placeholder="Search food, restaurants, or cuisines..."
              className="w-full pl-14 pr-6 py-4 sm:py-5 bg-white dark:bg-slate-900 rounded-[2rem] shadow-sm border border-gray-100 dark:border-slate-800 outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary dark:text-white transition-all text-sm sm:text-base font-medium"
            />
          </div>

          {/* Search Suggestions Dropdown */}
          {showSuggestions && (searchQuery.length > 0 || filteredHotels.length > 0) && (
            <div className="absolute top-full left-0 right-0 mt-3 bg-white dark:bg-slate-800 rounded-[2rem] shadow-2xl border border-gray-100 dark:border-slate-700 p-4 z-40 max-h-[400px] overflow-y-auto no-scrollbar animate-fade-in">
              <div className="mb-4">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 px-2">Restaurants</p>
                {filteredHotels.map(h => (
                  <button key={h} className="w-full text-left px-3 py-2 rounded-xl hover:bg-gray-50 dark:hover:bg-slate-700 flex items-center gap-3 transition-all group">
                    <div className="p-2 bg-orange-100 dark:bg-orange-900/30 rounded-lg text-primary"><FiMapPin /></div>
                    <span className="font-bold text-gray-700 dark:text-slate-200 group-hover:text-primary">{h}</span>
                  </button>
                ))}
              </div>
              <div>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 px-2">Food Items</p>
                {filteredFoods.map(f => (
                  <button key={f} className="w-full text-left px-3 py-2 rounded-xl hover:bg-gray-50 dark:hover:bg-slate-700 flex items-center gap-3 transition-all group">
                    <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg text-emerald-500">🍕</div>
                    <span className="font-bold text-gray-700 dark:text-slate-200 group-hover:text-primary">{f}</span>
                  </button>
                ))}
              </div>
              <button 
                onClick={() => setShowSuggestions(false)}
                className="w-full mt-4 py-2 text-xs font-bold text-primary hover:underline"
              >
                Close Search
              </button>
            </div>
          )}
        </div>

        {/* --- 3. PROMOTIONAL HERO BANNER --- */}
        <section className="relative rounded-[2.5rem] sm:rounded-[3.5rem] bg-gradient-to-br from-primary to-secondary p-8 sm:p-12 lg:p-16 overflow-hidden shadow-2xl shadow-primary/30 group">
          <div className="relative z-10 max-w-md space-y-4 sm:space-y-6">
            <div className="bg-white/20 backdrop-blur-md w-fit px-3 py-1 rounded-full text-white text-[10px] font-black uppercase tracking-tighter">
              Limited Time Offer
            </div>
            <h2 className="text-4xl sm:text-6xl font-black text-white leading-tight font-display">
              50% OFF <br /> <span className="text-gray-900">On Your First Order</span>
            </h2>
            <button className="bg-white text-primary px-8 py-3 rounded-2xl font-black shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2">
              Order Now <FiArrowRight />
            </button>
          </div>
          
          {/* Animated Burger Image */}
          <img 
            src="https://pngimg.com/uploads/burger_sandwich/burger_sandwich_PNG4135.png" 
            alt="Hero Burger" 
            className="absolute right-[-20px] bottom-[-20px] w-56 sm:w-80 lg:w-[450px] object-contain hidden md:block drop-shadow-2xl animate-bounce-slow"
          />
        </section>

        {/* --- 4. FOOD CATEGORIES (EXTENDED) --- */}
        <section>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl sm:text-2xl font-black text-gray-900 dark:text-white font-display">Categories</h3>
            <button className="text-primary font-bold text-sm hover:underline">View all</button>
          </div>
          <div className="flex gap-4 sm:gap-8 overflow-x-auto pb-4 no-scrollbar snap-x">
            {categories.map((cat) => (
              <div 
                key={cat.id} 
                onClick={() => setActiveCategory(cat.id)}
                className="flex flex-col items-center gap-3 group cursor-pointer snap-start"
              >
                <div className={`
                  w-16 h-16 sm:w-20 sm:h-20 rounded-[1.5rem] sm:rounded-[2rem] flex items-center justify-center transition-all duration-300
                  ${activeCategory === cat.id 
                    ? 'bg-primary shadow-lg shadow-primary/30 -translate-y-1' 
                    : 'bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 hover:border-primary/50 shadow-sm'}
                `}>
                  <span className="text-2xl sm:text-3xl group-hover:scale-110 transition-transform">{cat.icon}</span>
                </div>
                <span className={`text-xs sm:text-sm font-bold transition-colors ${activeCategory === cat.id ? 'text-primary' : 'text-gray-500 dark:text-slate-400'}`}>
                  {cat.name}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* --- 5. POPULAR RESTAURANTS --- */}
        <section>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl sm:text-2xl font-black text-gray-900 dark:text-white font-display">Popular Restaurants</h3>
            <button className="text-primary font-bold text-sm hover:underline">View all</button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="group bg-white dark:bg-slate-900 rounded-[2.5rem] overflow-hidden border border-gray-100 dark:border-slate-800 hover:shadow-2xl transition-all duration-500 cursor-pointer">
                <div className="relative h-48 overflow-hidden">
                  <img src={`https://images.unsplash.com/photo-${i === 1 ? '1513104890138-7c749659a591' : i === 2 ? '1568901346375-23c9450c58cd' : i === 3 ? '1579871494447-9811cf80d66c' : '1552566626-52f8b828add9'}?auto=format&fit=crop&w=400`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Restaurant" />
                  <div className="absolute top-4 right-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm px-2 py-1 rounded-xl flex items-center gap-1 text-xs font-black text-gray-900 dark:text-white">
                    <FiStar className="text-yellow-400 fill-yellow-400" /> 4.{i+2}
                  </div>
                </div>
                <div className="p-6">
                  <h4 className="font-black text-lg text-gray-900 dark:text-white mb-1 group-hover:text-primary transition-colors">{hotels[i-1]}</h4>
                  <p className="text-gray-500 dark:text-slate-400 text-xs font-bold mb-4">Italian • Pizza • Burgers</p>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-50 dark:border-slate-800">
                    <div className="flex items-center gap-1.5 text-gray-600 dark:text-slate-400 text-xs font-bold">
                      <FiClock className="text-primary" /> 30-40 min
                    </div>
                    <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest bg-gray-50 dark:bg-slate-800 px-2 py-1 rounded-lg">Free Delivery</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* --- 6. PROMOTIONAL OFFERS SECTION --- */}
        <section>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl sm:text-2xl font-black text-gray-900 dark:text-white font-display">Special Offers</h3>
            <button className="text-primary font-bold text-sm hover:underline">View all</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Offer 1 */}
            <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-rose-500 to-pink-600 p-8 text-white group cursor-pointer hover:shadow-2xl hover:shadow-rose-500/30 transition-all duration-500">
              <div className="relative z-10 space-y-3">
                <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">Limited Time</span>
                <h4 className="text-3xl font-black">Flat USD 10 Off</h4>
                <p className="text-white/80 text-sm font-bold">On orders above USD 40</p>
                <div className="pt-4">
                  <span className="border-2 border-dashed border-white/40 px-5 py-2.5 rounded-xl font-black text-xs group-hover:bg-white group-hover:text-rose-500 transition-all">CODE: FOODIE10</span>
                </div>
              </div>
              <FiPercent className="absolute -right-6 -bottom-6 text-white/10 w-40 h-40 rotate-12 group-hover:rotate-0 transition-transform duration-700" />
            </div>

            {/* Offer 2 */}
            <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-emerald-500 to-teal-600 p-8 text-white group cursor-pointer hover:shadow-2xl hover:shadow-emerald-500/30 transition-all duration-500">
              <div className="relative z-10 space-y-3">
                <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">First Order</span>
                <h4 className="text-3xl font-black">Free Delivery</h4>
                <p className="text-white/80 text-sm font-bold">No minimum order value</p>
                <div className="pt-4">
                  <span className="border-2 border-dashed border-white/40 px-5 py-2.5 rounded-xl font-black text-xs group-hover:bg-white group-hover:text-emerald-500 transition-all">CODE: FREEDEL</span>
                </div>
              </div>
              <FiClock className="absolute -right-6 -bottom-6 text-white/10 w-40 h-40 rotate-12 group-hover:rotate-0 transition-transform duration-700" />
            </div>

            {/* Offer 3 */}
            <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-blue-500 to-indigo-600 p-8 text-white group cursor-pointer hover:shadow-2xl hover:shadow-blue-500/30 transition-all duration-500">
              <div className="relative z-10 space-y-3">
                <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">Weekend Special</span>
                <h4 className="text-3xl font-black">20% Cashback</h4>
                <p className="text-white/80 text-sm font-bold">Using FoodieX Wallet</p>
                <div className="pt-4">
                  <span className="border-2 border-dashed border-white/40 px-5 py-2.5 rounded-xl font-black text-xs group-hover:bg-white group-hover:text-blue-500 transition-all">CODE: WEEKEND20</span>
                </div>
              </div>
              <FiStar className="absolute -right-6 -bottom-6 text-white/10 w-40 h-40 rotate-12 group-hover:rotate-0 transition-transform duration-700" />
            </div>
          </div>
        </section>

        {/* --- 7. RECOMMENDED DISHES --- */}
        <section className="pb-10">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl sm:text-2xl font-black text-gray-900 dark:text-white font-display">Recommended for you</h3>
            <button className="text-primary font-bold text-sm hover:underline">View all</button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="group bg-white dark:bg-slate-900 p-3 rounded-[2rem] border border-gray-100 dark:border-slate-800 hover:shadow-xl transition-all">
                <div className="relative aspect-square rounded-[1.5rem] overflow-hidden mb-3">
                  <img src={`https://images.unsplash.com/photo-${i === 1 ? '1604068549290-dea0e4a305ca' : i === 2 ? '1571091718767-18b5b1457add' : i === 3 ? '1563379091339-03b21ef4a4f8' : i === 4 ? '1546069901-ba9599a7e63c' : i === 5 ? '1624353335566-3d710502f780' : '1610614819513-58e34989848b'}?auto=format&fit=crop&w=300`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="Food" />
                </div>
                <h5 className="font-bold text-sm text-gray-900 dark:text-white truncate px-1">{foodNames[i-1]}</h5>
                <div className="flex items-center justify-between mt-2 px-1">
                  <span className="text-primary font-black text-sm">USD {i*5}.99</span>
                  <button className="w-7 h-7 bg-primary text-white rounded-lg flex items-center justify-center hover:scale-110 active:scale-90 transition-all">+</button>
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>

      {/* --- 8. MOBILE BOTTOM NAVIGATION --- */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-slate-900/90 backdrop-blur-lg border-t border-gray-100 dark:border-slate-800 px-6 py-2 z-50 transition-colors">
        <div className="flex justify-between items-center max-w-md mx-auto">
          <button className="flex flex-col items-center gap-1 text-primary">
            <FiSearch size={22} />
            <span className="text-[10px] font-black uppercase tracking-tighter">Home</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-gray-400 dark:text-slate-500">
            <FiSearch size={22} />
            <span className="text-[10px] font-black uppercase tracking-tighter">Search</span>
          </button>
          <button className="relative -top-6 bg-primary p-4 rounded-full shadow-lg shadow-primary/40 border-4 border-gray-50 dark:border-slate-950 active:scale-90 transition-all">
            <FiShoppingBag size={24} className="text-white" />
            <span className="absolute -top-1 -right-1 bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-primary">2</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-gray-400 dark:text-slate-500">
            <FiPercent size={22} />
            <span className="text-[10px] font-black uppercase tracking-tighter">Offers</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-gray-400 dark:text-slate-500">
            <FiStar size={22} />
            <span className="text-[10px] font-black uppercase tracking-tighter">Account</span>
          </button>
        </div>
      </div>

    </div>
  );
};

export default Home;
