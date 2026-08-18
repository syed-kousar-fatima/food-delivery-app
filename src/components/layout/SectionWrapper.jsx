const SectionWrapper = ({ 
  title, 
  onViewAll, 
  children, 
  className = "", 
  hideHeader = false 
}) => {
  return (
    <section className={`mb-10 sm:mb-14 ${className}`}>
      {!hideHeader && (
        <div className="flex justify-between items-center mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl font-black font-display text-gray-900 dark:text-white tracking-tight">
            {title}
          </h2>
          {onViewAll && (
            <button 
              onClick={onViewAll}
              className="text-primary font-bold text-sm sm:text-base hover:underline transition-all"
            >
              View all
            </button>
          )}
        </div>
      )}
      <div className="w-full">
        {children}
      </div>
    </section>
  );
};

export default SectionWrapper;
