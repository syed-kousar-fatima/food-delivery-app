import React, { useState } from 'react';
import { 
  FiShoppingBag, FiBell, FiHeart, FiUser, 
  FiMenu, FiX, FiHome, FiMapPin, FiPercent, FiTruck 
} from 'react-icons/fi';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import ThemeToggle from '../ui/ThemeToggle';

/**
 * Responsive Navbar for FoodieX
 * Features:
 * - Solid Background for Mobile Menu (White in Light / Black in Dark)
 * - Fixed Mobile Bottom Navigation for Mobile/Tablet
 * - Integrated Hamburger Menu Logic
 */
const Navbar = ({ onCartClick }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { cartCount } = useCart();
  const { wishlist } = useWishlist();
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/', icon: <FiHome /> },
    { name: 'Restaurants', path: '/restaurants', icon: <FiMapPin /> },
    { name: 'Offers', path: '/offers', icon: <FiPercent /> },
    { name: 'Track Orders', path: '/track', icon: <FiTruck /> },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-[100] w-full bg-white dark:bg-slate-900 border-b border-gray-100 dark:border-slate-800 transition-all duration-300">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo & Company Name */}
          <Link to="/" className="flex items-center gap-2 group shrink-0">
            <div className="bg-primary p-2 rounded-xl rotate-12 group-hover:rotate-0 transition-transform duration-300 shadow-lg shadow-primary/20">
              <FiShoppingBag className="text-white text-xl" />
            </div>
            <span className="text-xl sm:text-2xl font-black font-display text-gray-900 dark:text-white">
              Foodie<span className="text-primary">X</span>
            </span>
          </Link>

          {/* Desktop Navigation (Laptop/Desktop) */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8 ml-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-bold transition-colors hover:text-primary whitespace-nowrap ${
                  isActive(link.path) ? 'text-primary' : 'text-gray-600 dark:text-slate-400'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-2 xl:gap-4">
            <ThemeToggle />
            <button className="p-2.5 text-gray-600 dark:text-slate-400 hover:text-primary transition-colors relative">
              <FiBell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-white dark:border-slate-900" />
            </button>
            <Link to="/wishlist" className="p-2.5 text-gray-600 dark:text-slate-400 hover:text-rose-500 transition-colors relative">
              <FiHeart size={20} className={wishlist.length > 0 ? 'fill-rose-500 text-rose-500' : ''} />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[10px] font-black px-1.5 py-0.5 rounded-full">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <button onClick={onCartClick} className="p-2.5 text-gray-600 dark:text-slate-400 hover:text-primary transition-colors relative">
              <FiShoppingBag size={20} />
              <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] font-black px-1.5 py-0.5 rounded-full">
                {cartCount}
              </span>
            </button>
            <div className="h-8 w-px bg-gray-200 dark:bg-slate-700 mx-1" />
            <button className="p-2.5 text-gray-600 dark:text-slate-400 hover:text-primary transition-colors">
              <FiUser size={22} />
            </button>
            <button className="bg-primary text-white px-5 xl:px-7 py-2.5 rounded-xl font-black text-sm hover:bg-primary-hover shadow-lg shadow-primary/20 transition-all active:scale-95">
              Sign In
            </button>
          </div>

          {/* Mobile & Tablet Actions */}
          <div className="flex lg:hidden items-center gap-1 sm:gap-3">
            <ThemeToggle />
            <button className="p-2 text-gray-600 dark:text-slate-400 relative">
              <FiBell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-white dark:border-slate-900" />
            </button>
            <button onClick={onCartClick} className="p-2 text-gray-600 dark:text-slate-400 relative">
              <FiShoppingBag size={20} />
              <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] font-black px-1.5 py-0.5 rounded-full">
                {cartCount}
              </span>
            </button>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="ml-1 p-2 bg-gray-100 dark:bg-slate-800 rounded-xl text-gray-900 dark:text-white transition-all active:scale-90"
            >
              {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* --- HAMBURGER MENU DRAWER (Mobile/Tablet Only) --- */}
      <div className={`
        lg:hidden fixed inset-0 top-[64px] sm:top-[80px] z-[90] transition-all duration-300 ease-in-out
        ${isMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0 pointer-events-none'}
        bg-white dark:bg-black
      `}>
        <div className="p-6 flex flex-col h-full">
          
          {/* Nav Links */}
          <div className="space-y-2 mb-8">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4 px-4">Navigation</p>
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className={`flex items-center gap-4 p-4 rounded-2xl font-bold transition-all ${
                  isActive(link.path) 
                  ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                  : 'text-gray-600 dark:text-slate-400 hover:bg-gray-50 dark:hover:bg-slate-800'
                }`}
              >
                <span className="text-xl">{link.icon}</span>
                {link.name}
              </Link>
            ))}
          </div>

          {/* Secondary Actions */}
          <div className="mt-auto space-y-4 pb-20">
            <Link 
              to="/wishlist" 
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center justify-between p-5 bg-gray-50 dark:bg-slate-800 rounded-2xl border border-gray-100 dark:border-slate-700"
            >
              <div className="flex items-center gap-4 font-bold text-gray-600 dark:text-slate-400">
                <FiHeart className="text-rose-500 fill-rose-500" /> Wishlist
              </div>
              <span className="bg-rose-500 text-white text-xs font-black px-2 py-1 rounded-lg">
                {wishlist.length}
              </span>
            </Link>

            <button className="w-full bg-primary text-white py-4 rounded-2xl font-black shadow-lg shadow-primary/20 active:scale-95 transition-all text-lg">
              Sign In
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
