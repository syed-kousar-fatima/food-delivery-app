import React from 'react';
import RestaurantCard from '../components/restaurant/RestaurantCard';
import { useWishlist } from '../context/WishlistContext';
import { FiHeart } from 'react-icons/fi';

const Wishlist = () => {
  const { wishlist, toggleWishlist } = useWishlist();

  if (wishlist.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center">
        <div className="w-24 h-24 bg-rose-50 dark:bg-rose-500/10 rounded-full flex items-center justify-center mb-6">
          <FiHeart size={48} className="text-rose-500" />
        </div>
        <h2 className="text-3xl font-black dark:text-white mb-2">No favorites yet</h2>
        <p className="text-gray-500 dark:text-slate-400 mb-8">Start exploring and save your favorite restaurants here!</p>
        <button className="bg-primary text-white px-8 py-3 rounded-full font-bold">Explore Now</button>
      </div>
    );
  }

  return (
    <div className="py-10">
      <h1 className="text-4xl font-black text-gray-900 dark:text-white mb-10">Your Favorites</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {wishlist.map((res) => (
          <RestaurantCard 
            key={res.id} 
            restaurant={res} 
            isFavorite={true}
            onToggleFavorite={() => toggleWishlist(res)}
          />
        ))}
      </div>
    </div>
  );
};

export default Wishlist;
