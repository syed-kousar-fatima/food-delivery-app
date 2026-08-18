import { FiHome, FiSearch, FiShoppingBag, FiHeart, FiUser } from 'react-icons/fi';
import { useLocation, useNavigate } from 'react-router-dom';

/**
 * MobileBottomNav Component
 * Fixed at the bottom for Mobile (320px+) and Tablet (768px+).
 * Hidden on Desktop (1024px+).
 */
const MobileBottomNav = ({ onCartClick, cartCount = 0 }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { icon: <FiHome />, path: '/', label: 'Home' },
    { icon: <FiSearch />, path: '/search', label: 'Search' },
    { icon: <FiShoppingBag />, path: '/cart', isCart: true, label: 'Cart' },
    { icon: <FiHeart />, path: '/wishlist', label: 'Wishlist' },
    { icon: <FiUser />, path: '/profile', label: 'Profile' },
  ];

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-900 border-t border-gray-100 dark:border-slate-800 px-2 sm:px-6 py-2 z-[100] transition-all duration-300">
      <div className="flex justify-between items-end max-w-md md:max-w-2xl mx-auto relative">
        {navItems.map((item, index) => {
          const isActive = location.pathname === item.path;

          if (item.isCart) {
            return (
              <div key={index} className="flex flex-col items-center mb-1">
                <button
                  onClick={onCartClick}
                  className="relative -top-7 md:-top-9 bg-primary p-4 md:p-5 rounded-full shadow-lg shadow-primary/40 border-4 border-white dark:border-slate-900 active:scale-90 transition-all group"
                >
                  <div className="text-white text-2xl md:text-3xl">
                    <FiShoppingBag />
                  </div>
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-[10px] md:text-xs font-black px-2 py-0.5 rounded-full border-2 border-primary animate-bounce">
                      {cartCount}
                    </span>
                  )}
                </button>
                <span className={`text-[10px] md:text-xs font-bold mt-[-18px] md:mt-[-22px] ${isActive ? 'text-primary' : 'text-gray-400 dark:text-slate-500'}`}>
                  {item.label}
                </span>
              </div>
            );
          }

          return (
            <NavItem
              key={index}
              icon={item.icon}
              label={item.label}
              active={isActive}
              onClick={() => navigate(item.path)}
            />
          );
        })}
      </div>
    </div>
  );
};

const NavItem = ({ icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`flex flex-col items-center gap-1 p-2 min-w-[60px] md:min-w-[100px] transition-all active:scale-95 ${
      active ? 'text-primary' : 'text-gray-400 dark:text-slate-500'
    }`}
  >
    <div className={`text-2xl md:text-3xl transition-transform duration-200 ${active ? 'scale-110' : 'scale-100'}`}>
      {icon}
    </div>
    <span className={`text-[10px] md:text-xs font-bold ${active ? 'text-primary' : 'text-gray-400 dark:text-slate-500'}`}>
      {label}
    </span>
  </button>
);

export default MobileBottomNav;
