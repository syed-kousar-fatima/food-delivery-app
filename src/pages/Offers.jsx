import React, { useState } from 'react';
import { 
  FiPercent, 
  FiTruck, 
  FiStar, 
  FiAward, 
  FiShoppingBag, 
  FiCreditCard, 
  FiMoon, 
  FiHeart, 
  FiCopy, 
  FiCheck 
} from 'react-icons/fi';
import { offers } from '../data/offersData';
const iconMap = {
  FiPercent: <FiPercent />,
  FiTruck: <FiTruck />,
  FiStar: <FiStar />,
  FiAward: <FiAward />,
  FiShoppingBag: <FiShoppingBag />,
  FiCreditCard: <FiCreditCard />,
  FiMoon: <FiMoon />,
  FiHeart: <FiHeart />
};

const Offers = () => {
  const [copiedCode, setCopiedCode] = useState(null);

  const handleCopy = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div className="pt-24 lg:pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in">
      
      <div className="mb-12 text-center lg:text-left">
        <h1 className="text-4xl sm:text-5xl font-black text-gray-900 dark:text-white font-display mb-4">
          Exclusive <span className="text-primary">Offers</span>
        </h1>
        <p className="text-gray-500 dark:text-slate-400 font-bold text-lg max-w-2xl">
          Save big on your favorite meals with our curated deals, bank offers, and seasonal discounts.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
        {offers.map((offer) => (
          <div 
            key={offer.id} 
            className={`relative overflow-hidden rounded-[2.5rem] sm:rounded-[3rem] bg-gradient-to-br ${offer.gradient} p-8 sm:p-10 text-white group transition-all duration-500 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-1`}
          >
         
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div className="space-y-4">
                <span className="inline-block bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border border-white/10">
                  {offer.tag}
                </span>
                <h4 className="text-3xl font-black font-display leading-tight">
                  {offer.title}
                </h4>
                <p className="text-white/80 text-sm font-bold leading-relaxed max-w-[90%]">
                  {offer.description}
                </p>
              </div>
              
              <div className="pt-10 flex items-end justify-between">
                <div className="flex flex-col gap-2">
                  <span className="text-[10px] uppercase font-black opacity-60 tracking-tighter">Tap code to copy</span>
                  <button 
                    onClick={() => handleCopy(offer.code)}
                    className="flex items-center gap-3 bg-white/10 hover:bg-white/20 border-2 border-dashed border-white/40 px-5 py-3 rounded-2xl transition-all active:scale-95"
                  >
                    <span className="font-black text-sm tracking-widest uppercase">
                      {offer.code}
                    </span>
                    {copiedCode === offer.code ? (
                      <FiCheck className="text-emerald-300 animate-bounce" size={18} />
                    ) : (
                      <FiCopy className="opacity-60" size={18} />
                    )}
                  </button>
                </div>

                {copiedCode === offer.code && (
                  <span className="text-[10px] font-black text-white bg-emerald-500/80 backdrop-blur-md px-3 py-1 rounded-lg animate-fade-in">
                    COPIED
                  </span>
                )}
              </div>
            </div>

     
            <div className="absolute -right-10 -bottom-10 text-white/10 w-44 h-44 sm:w-56 sm:h-54 rotate-12 group-hover:rotate-0 group-hover:scale-110 transition-transform duration-700 pointer-events-none">
              {React.cloneElement(iconMap[offer.icon], { size: '100%' })}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 p-8 bg-gray-50 dark:bg-slate-900 rounded-[2.5rem] border border-gray-100 dark:border-slate-800 text-center">
        <p className="text-sm font-bold text-gray-500 dark:text-slate-400">
          Terms & Conditions apply to all offers. Valid for a limited time only. 
          <button className="text-primary ml-2 hover:underline">View Details</button>
        </p>
      </div>
    </div>
  );
};

export default Offers;
