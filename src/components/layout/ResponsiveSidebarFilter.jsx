import { FiX } from 'react-icons/fi';

const FilterSection = ({ title, options, type = 'checkbox' }) => (
  <div className="mb-8">
    <h4 className="font-bold text-gray-900 dark:text-white mb-4 text-lg">{title}</h4>
    <div className="space-y-4">
      {options.map((opt) => (
        <label key={opt} className="flex items-center gap-3 cursor-pointer group">
          <div className="relative flex items-center justify-center">
            <input 
              type={type} 
              name={title}
              className={`
                peer appearance-none w-6 h-6 border-2 border-gray-300 dark:border-slate-600 
                checked:border-primary checked:bg-primary transition-all duration-200
                ${type === 'checkbox' ? 'rounded-lg' : 'rounded-full'}
              `}
            />
            <div className="absolute text-white opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none">
              {type === 'checkbox' ? (
                <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M0 11l2-2 5 5L18 3l2 2L7 18z"/></svg>
              ) : (
                <div className="w-2 h-2 bg-white rounded-full" />
              )}
            </div>
          </div>
          <span className="text-base font-medium text-gray-600 dark:text-slate-400 group-hover:text-primary transition-colors">
            {opt}
          </span>
        </label>
      ))}
    </div>
  </div>
);

const ResponsiveSidebarFilter = ({ isOpen, onClose }) => {
  return (
    <>
      {/* Mobile Overlay - Only visible below 1024px */}
      <div 
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-[110] lg:hidden transition-opacity duration-300 ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
        onClick={onClose}
      />

      {/* Sidebar Container */}
      <aside className={`
        /* Mobile & Tablet Styles (< 1024px) */
        fixed inset-y-0 left-0 w-80 bg-white dark:bg-slate-900 z-[120] shadow-2xl flex flex-col
        transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}

        /* Laptop & Desktop Styles (1024px+) */
        lg:translate-x-0 lg:static lg:z-0 lg:shadow-none lg:bg-transparent lg:dark:bg-transparent
        lg:flex lg:w-64 xl:w-72 lg:shrink-0
      `}>
        
        {/* Inner Wrapper for Sticky Effect on Desktop */}
        <div className="flex flex-col h-full bg-white dark:bg-slate-900 lg:rounded-[2.5rem] lg:border lg:border-gray-100 lg:dark:border-slate-800 lg:sticky lg:top-28 lg:h-[calc(100vh-140px)]">
          
          {/* 1. HEADER */}
          <div className="p-6 pb-4 flex items-center justify-between border-b border-gray-50 dark:border-slate-800/50">
            <h3 className="text-2xl font-black text-gray-900 dark:text-white font-display">Filters</h3>
            <div className="flex items-center gap-4">
              <button className="text-sm font-bold text-primary hover:underline transition-all">Reset</button>
              <button onClick={onClose} className="lg:hidden p-2 text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">
                <FiX size={24} />
              </button>
            </div>
          </div>

          {/* 2. SCROLLABLE CONTENT */}
          <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
            <FilterSection 
              title="Cuisine" 
              options={['Italian', 'Chinese', 'Indian', 'Fast Food', 'Desserts', 'Japanese']} 
            />
            
            <FilterSection 
              title="Rating" 
              options={['4.0 & above', '3.0 & above', '2.0 & above']} 
              type="radio"
            />

            <FilterSection 
              title="Delivery Time" 
              options={['Less than 30 min', '30 - 45 min', '45 - 60 min']} 
            />

            <FilterSection 
              title="Price Range" 
              options={['Low', 'Medium', 'High']} 
            />
          </div>

          {/* 3. MOBILE FOOTER */}
          <div className="p-6 bg-white dark:bg-slate-900 border-t border-gray-100 dark:border-slate-800 lg:hidden">
            <button 
              onClick={onClose}
              className="w-full bg-primary text-white py-4 rounded-2xl font-black shadow-lg shadow-primary/20 active:scale-95 transition-all"
            >
              Apply Filters
            </button>
          </div>
        </div>
      </aside>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 5px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #E5E7EB;
          border-radius: 10px;
        }
        .dark .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #1E293B;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #FF6800;
        }
      `}</style>
    </>
  );
};

export default ResponsiveSidebarFilter;
