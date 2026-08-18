import React, { createContext, useContext, useState, useEffect } from 'react';

const WishlistContext = createContext();

/**
 * WishlistProvider manages the state of favorite restaurants.
 * It persists the wishlist to localStorage so favorites aren't lost on refresh.
 */
export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState(() => {
    try {
      const savedWishlist = localStorage.getItem('wishlist');
      return savedWishlist ? JSON.parse(savedWishlist) : [];
    } catch (error) {
      console.error("Error parsing wishlist from localStorage:", error);
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const toggleWishlist = (item) => {
    setWishlist((prev) => {
      const exists = prev.find((i) => i.id === item.id);
      if (exists) {
        // Remove from wishlist if it already exists
        return prev.filter((i) => i.id !== item.id);
      }
      // Add to wishlist if it doesn't exist
      return [...prev, item];
    });
  };

  const isInWishlist = (id) => wishlist.some((item) => item.id === id);

  return (
    <WishlistContext.Provider value={{ wishlist, toggleWishlist, isInWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
};

/**
 * useWishlist Hook
 * It allows components to easily access the wishlist state and toggle function.
 */
export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (context === undefined) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};
