import { FiSearch, FiSliders } from 'react-icons/fi';

const SearchBar = ({ onFilterClick, ...props }) => {
  return (
    <div className="relative group flex items-center gap-3 w-full">
      <div className="relative flex-1">
        <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" size={20} />
        <input 
          type="text" 
          className="w-full pl-12 pr-4 py-4 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-2xl shadow-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none dark:text-white transition-all"
          placeholder="Search for restaurants, cuisines or dishes..."
          {...props}
        />
      </div>
      {onFilterClick && (
        <button 
          onClick={onFilterClick}
          className="p-4 bg-primary text-white rounded-2xl shadow-lg shadow-primary/20 hover:bg-primary-hover transition-all active:scale-95"
        >
          <FiSliders size={20} />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
