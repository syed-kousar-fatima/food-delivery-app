import { FiSun, FiMoon } from 'react-icons/fi';
import { useTheme } from '../../context/ThemeContext';

const ThemeToggle = () => {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className={`
        relative flex items-center gap-2 p-1.5 rounded-2xl transition-all duration-500
        ${isDarkMode ? 'bg-slate-800 text-yellow-400' : 'bg-orange-50 text-orange-500'}
        hover:scale-110 active:scale-95 border border-transparent
        ${isDarkMode ? 'hover:border-slate-700' : 'hover:border-orange-100'}
      `}
      aria-label="Toggle Theme"
    >
      <div className={`
        p-2 rounded-xl transition-all duration-500
        ${isDarkMode ? 'bg-slate-900 shadow-inner' : 'bg-white shadow-sm'}
      `}>
        {isDarkMode ? (
          <FiMoon size={20} className="animate-fade-in" />
        ) : (
          <FiSun size={20} className="animate-fade-in" />
        )}
      </div>
      <span className="text-xs font-bold px-2 hidden sm:block">
        {isDarkMode ? 'Dark' : 'Light'}
      </span>
    </button>
  );
};

export default ThemeToggle;
