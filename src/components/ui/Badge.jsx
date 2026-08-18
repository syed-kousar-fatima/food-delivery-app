import { FiStar } from 'react-icons/fi';

const Badge = ({ type = 'veg', label, className = '' }) => {
  const variants = {
    veg: "bg-emerald-100 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/20",
    nonveg: "bg-rose-100 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-500/20",
    rating: "bg-yellow-400 text-white border-yellow-300",
    offer: "bg-primary text-white border-primary/20",
    neutral: "bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-slate-400 border-gray-200 dark:border-slate-700"
  };

  return (
    <div className={`
      inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[10px] font-black uppercase tracking-wider
      ${variants[type]} ${className}
    `}>
      {type === 'veg' || type === 'nonveg' ? (
        <span className={`w-2 h-2 rounded-full ${type === 'veg' ? 'bg-emerald-500' : 'bg-rose-500'}`} />
      ) : null}
      {type === 'rating' && <FiStar className="fill-current" />}
      {label}
    </div>
  );
};

export default Badge;
