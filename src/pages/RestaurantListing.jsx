import React, { useState, useEffect } from 'react';
import { FiSearch, FiStar, FiClock, FiFilter, FiPercent } from 'react-icons/fi';
import RestaurantCard from '../components/restaurant/RestaurantCard';
import SearchBar from '../components/common/SearchBar';
import ResponsiveSidebarFilter from '../components/layout/ResponsiveSidebarFilter';
import { useWishlist } from '../context/WishlistContext'; // Import wishlist context

const allRestaurants = [
  { id: 1, name: "Pizza Palace", cuisine: "Italian, Pizza", rating: 4.5, deliveryTime: "30-40", priceRange: "25", deliveryFee: "Free", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500", offer: "50% OFF" },
  { id: 2, name: "Burger Hub", cuisine: "Burgers, Fast Food", rating: 4.3, deliveryTime: "25-35", priceRange: "20", deliveryFee: "2.50", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500", offer: "Free Drink" },
  { id: 3, name: "Sushi World", cuisine: "Japanese, Sushi", rating: 4.8, deliveryTime: "45-55", priceRange: "45", deliveryFee: "Free", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500", offer: "Buy 1 Get 1" },
  { id: 4, name: "Biryani House", cuisine: "Indian, Biryani", rating: 4.6, deliveryTime: "30-45", priceRange: "15", deliveryFee: "1.00", image: "https://images.unsplash.com/photo-1563379091339-03b21ef4a4f8?w=500", offer: "20% OFF" },
  { id: 5, name: "Kebab Express", cuisine: "Middle Eastern", rating: 4.2, deliveryTime: "20-30", priceRange: "10", deliveryFee: "Free", image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=500", offer: "Flat USD 5 Off" },
  { id: 6, name: "The Dessert Shop", cuisine: "Desserts, Cakes", rating: 4.9, deliveryTime: "15-25", priceRange: "12", deliveryFee: "Free", image: "https://images.unsplash.com/photo-1624353335566-3d710502f780?w=500", offer: "Free Cupcake" },
  { id: 7, name: "Wok & Roll", cuisine: "Chinese, Noodles", rating: 4.4, deliveryTime: "35-45", priceRange: "22", deliveryFee: "2.00", image: "https://images.unsplash.com/photo-1512058560366-cd2427ff5668?w=500", offer: "10% OFF" },
  { id: 8, name: "Healthy Greens", cuisine: "Salads, Vegan", rating: 4.7, deliveryTime: "25-35", priceRange: "18", deliveryFee: "Free", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500", offer: "New User Deal" },
];

const categories = ["All", "Pizza", "Burgers", "Indian", "Chinese", "Japanese", "Desserts", "Healthy"];

const RestaurantListing = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [isFilterSidebarOpen, setIsFilterSidebarOpen] = useState(false);
  const [filteredRestaurants, setFilteredRestaurants] = useState(allRestaurants);
  
  const { isInWishlist, toggleWishlist } = useWishlist(); // Use the hook

  useEffect(() => {
    let result = allRestaurants;
    if (activeCategory !== "All") {
      result = result.filter(res => res.cuisine.toLowerCase().includes(activeCategory.toLowerCase()));
    }
    if (searchQuery) {
      result = result.filter(res => 
        res.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        res.cuisine.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    setFilteredRestaurants(result);
  }, [searchQuery, activeCategory]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-950 transition-colors duration-500 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="space-y-1">
            <h1 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white font-display">
              Explore <span className="text-primary">Restaurants</span>
            </h1>
            <p className="text-gray-500 dark:text-slate-400 font-bold text-sm">
              Discover {filteredRestaurants.length} premium restaurants nearby
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
            <div className="w-full sm:w-80">
              <SearchBar 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name or cuisine..."
              />
            </div>
            <button 
              onClick={() => setIsFilterSidebarOpen(true)}
              className="w-full sm:w-auto flex lg:hidden items-center justify-center gap-2 px-6 py-4 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-2xl text-gray-700 dark:text-slate-300 font-bold hover:border-primary transition-all shadow-sm"
            >
              <FiFilter /> Filters
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 xl:gap-12 items-start">
          <ResponsiveSidebarFilter 
            isOpen={isFilterSidebarOpen} 
            onClose={() => setIsFilterSidebarOpen(false)} 
          />

          <div className="flex-1 w-full min-w-0">
            <div className="flex gap-3 overflow-x-auto pb-6 mb-6 no-scrollbar snap-x">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-3 rounded-2xl text-sm font-black whitespace-nowrap transition-all snap-start ${
                    activeCategory === cat 
                      ? 'bg-primary text-white shadow-lg shadow-primary/30' 
                      : 'bg-white dark:bg-slate-900 text-gray-500 dark:text-slate-400 border border-gray-100 dark:border-slate-800 hover:border-primary/50 shadow-sm'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
              {filteredRestaurants.length > 0 ? (
                filteredRestaurants.map((res) => (
                  <div key={res.id} className="animate-fade-in">
                    <RestaurantCard 
                      restaurant={res} 
                      isFavorite={isInWishlist(res.id)}
                      onToggleFavorite={() => toggleWishlist(res)}
                    />
                  </div>
                ))
              ) : (
                <div className="col-span-full flex flex-col items-center justify-center py-20 text-center">
                  <div className="w-20 h-20 bg-gray-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-6">
                    <FiSearch size={32} className="text-gray-400" />
                  </div>
                  <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-2">No Restaurants Found</h3>
                  <p className="text-gray-500 dark:text-slate-400 max-w-xs">
                    We couldn't find any results for "{searchQuery}".
                  </p>
                  <button 
                    onClick={() => { setSearchQuery(""); setActiveCategory("All"); }}
                    className="mt-6 text-primary font-bold hover:underline"
                  >
                    Reset all filters
                  </button>
                </div>
              )}
            </div>

            {filteredRestaurants.length > 0 && (
              <div className="flex justify-center mt-16">
                <button className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 text-gray-900 dark:text-white px-10 py-4 rounded-2xl font-black hover:border-primary transition-all shadow-sm active:scale-95">
                  Load More Restaurants
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RestaurantListing;
