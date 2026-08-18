const Skeleton = ({ variant = 'rectangle', width, height, className = '' }) => {
  const baseStyles = "animate-pulse bg-gray-200 dark:bg-slate-800 transition-colors";
  
  const variants = {
    rectangle: "rounded-2xl",
    circle: "rounded-full",
    text: "rounded-md h-4 w-full mb-2",
    card: "rounded-[2.5rem] h-64 w-full"
  };

  return (
    <div 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      style={{ width, height }}
    />
  );
};

// Example usage for a Restaurant Card Skeleton
export const RestaurantSkeleton = () => (
  <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-4 border border-gray-100 dark:border-slate-800">
    <Skeleton variant="rectangle" className="h-48 mb-4" />
    <Skeleton variant="text" className="w-3/4 h-6 mb-2" />
    <Skeleton variant="text" className="w-1/2 h-4 mb-6" />
    <div className="flex justify-between items-center pt-4 border-t border-gray-50 dark:border-slate-800">
      <Skeleton variant="rectangle" className="w-20 h-4" />
      <Skeleton variant="rectangle" className="w-16 h-4" />
    </div>
  </div>
);

export default Skeleton;
