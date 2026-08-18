const CategoryCard = ({ category, isActive, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className="flex flex-col items-center gap-3 group cursor-pointer flex-shrink-0"
    >
      <div className={`
        w-16 h-16 sm:w-20 sm:h-20 rounded-3xl flex items-center justify-center transition-all duration-300
        ${isActive 
          ? 'bg-primary shadow-lg shadow-primary/30 -translate-y-1' 
          : 'bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 hover:border-primary/50'}
      `}>
        <span className="text-3xl sm:text-4xl group-hover:scale-110 transition-transform">
          {category.icon}
        </span>
      </div>
      <span className={`
        text-sm font-bold transition-colors
        ${isActive ? 'text-primary' : 'text-gray-600 dark:text-slate-400 group-hover:text-primary'}
      `}>
        {category.name}
      </span>
    </div>
  );
};

export default CategoryCard;
