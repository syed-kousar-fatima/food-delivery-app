import React, { useState } from 'react';
import { 
  FiShoppingBag, FiBell, FiHeart, FiUser, 
  FiMenu, FiX, FiHome, FiMapPin, FiPercent, FiTruck,
  FiLogOut, FiSettings, FiPackage, FiCheckCircle
} from 'react-icons/fi';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import ThemeToggle from '../ui/ThemeToggle';
import Logo from './Logo';
const Navbar = ({ onCartClick }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  
  const { cartCount } = useCart();
  const { wishlist } = useWishlist();
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { name: 'Home', path: '/', icon: <FiHome /> },
    { name: 'Restaurants', path: '/restaurants', icon: <FiMapPin /> },
    { name: 'Offers', path: '/offers', icon: <FiPercent /> },
    { name: 'Track Orders', path: '/track', icon: <FiTruck /> },
  ];

  const notifications = [
    { id: 1, title: "Order Confirmed!", desc: "Your order from Pizza Palace is being prepared.", time: "2 mins ago" },
    { id: 2, title: "50% OFF Coupon", desc: "Use code FOODIE50 for your next delicious meal.", time: "1 hour ago" },
    { id: 3, title: "Rider Nearby", desc: "Mike is just 500m away from your location.", time: "Yesterday" },
  ];

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    setIsProfileOpen(false);
    alert("Logged out successfully. We'll miss you, John!");
    navigate('/');
  };

  return (
    <nav className="sticky top-0 z-[100] w-full bg-white dark:bg-slate-900 border-b border-gray-100 dark:border-slate-800 transition-all duration-300">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          <Logo />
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
          <div className="hidden lg:flex items-center gap-2 xl:gap-4 relative">
            <ThemeToggle />
            
            <button 
              onClick={() => { setIsNotificationOpen(!isNotificationOpen); setIsProfileOpen(false); }}
              className="p-2.5 text-gray-600 dark:text-slate-400 hover:text-primary transition-colors relative"
            >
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
            <button 
              onClick={() => { setIsProfileOpen(!isProfileOpen); setIsNotificationOpen(false); }}
              className="p-2.5 text-gray-600 dark:text-slate-400 hover:text-primary transition-colors"
            >
              <FiUser size={22} />
            </button>
            <button 
              onClick={() => navigate('/login')}
              className="bg-primary text-white px-5 xl:px-7 py-2.5 rounded-xl font-black text-sm hover:bg-primary-hover shadow-lg shadow-primary/20 transition-all active:scale-95"
            >
              Sign In
            </button>
            {isNotificationOpen && (
              <div className="absolute top-full right-24 mt-2 w-80 bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-gray-100 dark:border-slate-800 p-5 animate-fade-in overflow-hidden">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-black text-gray-900 dark:text-white">Notifications</h3>
                  <button onClick={() => setIsNotificationOpen(false)} className="p-1.5 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg text-gray-400"><FiX /></button>
                </div>
                <div className="space-y-4 max-h-[300px] overflow-y-auto no-scrollbar">
                  {notifications.map(n => (
                    <div key={n.id} className="p-3 bg-gray-50 dark:bg-slate-800/50 rounded-2xl border border-gray-50 dark:border-slate-800">
                      <div className="flex items-center gap-2 mb-1">
                        <FiCheckCircle className="text-emerald-500" size={14} />
                        <p className="text-xs font-black text-gray-900 dark:text-white">{n.title}</p>
                      </div>
                      <p className="text-[10px] text-gray-600 dark:text-slate-400 mb-1 leading-tight">{n.desc}</p>
                      <span className="text-[8px] font-bold text-gray-400 uppercase">{n.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {isProfileOpen && (
              <div className="absolute top-full right-0 mt-2 w-72 bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-gray-100 dark:border-slate-800 p-6 animate-fade-in">
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                      <FiUser size={24} />
                    </div>
                    <div>
                      <h4 className="font-black text-gray-900 dark:text-white leading-none">John Doe</h4>
                      <p className="text-[10px] font-bold text-gray-400 mt-1">Premium Member</p>
                    </div>
                  </div>
                  <button onClick={() => setIsProfileOpen(false)} className="p-1.5 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg text-gray-400"><FiX /></button>
                </div>
                <div className="space-y-2">
                  <button className="w-full flex items-center gap-3 p-3 text-sm font-bold text-gray-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800 rounded-xl transition-all">
                    <FiPackage size={18} /> My Orders
                  </button>
                  <button className="w-full flex items-center gap-3 p-3 text-sm font-bold text-gray-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800 rounded-xl transition-all">
                    <FiSettings size={18} /> Settings
                  </button>
                  <button 
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 p-3 text-sm font-bold text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded-xl transition-all mt-2"
                  >
                    <FiLogOut size={18} /> Logout
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="flex lg:hidden items-center gap-1 sm:gap-3">
            <ThemeToggle />
            <button 
              onClick={() => { setIsNotificationOpen(!isNotificationOpen); setIsMenuOpen(false); }}
              className="p-2 text-gray-600 dark:text-slate-400 relative"
            >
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
              onClick={() => { setIsMenuOpen(!isMenuOpen); setIsNotificationOpen(false); }}
              className="ml-1 p-2 bg-gray-100 dark:bg-slate-800 rounded-xl text-gray-900 dark:text-white transition-all active:scale-90"
            >
              {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isNotificationOpen && (
        <div className="lg:hidden fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-sm bg-white dark:bg-slate-900 rounded-[2.5rem] p-6 shadow-2xl animate-fade-in">
             <div className="flex justify-between items-center mb-6 text-gray-900 dark:text-white">
                <h3 className="text-xl font-black">Notifications</h3>
                <button onClick={() => setIsNotificationOpen(false)} className="p-2 bg-gray-100 dark:bg-slate-800 rounded-xl text-gray-500"><FiX size={20}/></button>
             </div>
             <div className="space-y-4">
                {notifications.map(n => (
                  <div key={n.id} className="p-4 bg-gray-50 dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-2xl">
                    <p className="font-bold text-sm text-gray-900 dark:text-white mb-1">{n.title}</p>
                    <p className="text-xs text-gray-600 dark:text-slate-400">{n.desc}</p>
                    <p className="text-[10px] font-bold text-gray-400 mt-2 uppercase">{n.time}</p>
                  </div>
                ))}
             </div>
          </div>
        </div>
      )}

      <div className={`
        lg:hidden fixed inset-0 top-[64px] sm:top-[80px] z-[90] transition-all duration-300 ease-in-out
        ${isMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0 pointer-events-none'}
        bg-white dark:bg-black
      `}>
        <div className="p-6 flex flex-col h-full">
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
                  : 'text-gray-700 dark:text-slate-400 hover:bg-gray-50 dark:hover:bg-slate-800'
                }`}
              >
                <span className="text-xl">{link.icon}</span>
                {link.name}
              </Link>
            ))}
          </div>

          <div className="mt-auto space-y-4 pb-20">
            <Link 
              to="/wishlist" 
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center justify-between p-5 bg-gray-50 dark:bg-slate-800 rounded-2xl border border-gray-100 dark:border-slate-700"
            >
              <div className="flex items-center gap-4 font-bold text-gray-700 dark:text-slate-400">
                <FiHeart className="text-rose-500 fill-rose-500" /> Wishlist
              </div>
              <span className="bg-rose-500 text-white text-xs font-black px-2 py-1 rounded-lg">{wishlist.length}</span>
            </Link>

            <button 
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-3 bg-rose-500/10 text-rose-500 py-4 rounded-2xl font-black transition-all mb-2"
            >
              <FiLogOut /> Logout
            </button>

            <button 
              onClick={() => { navigate('/login'); setIsMenuOpen(false); }}
              className="w-full bg-primary text-white py-4 rounded-2xl font-black shadow-lg shadow-primary/20 active:scale-95 transition-all text-lg"
            >
              Sign In
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
