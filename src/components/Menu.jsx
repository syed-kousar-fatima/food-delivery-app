import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { menuData } from '../data/menuData';
import { X, ChevronRight, ChefHat } from 'lucide-react';

const FoodIndicator = ({ isVeg }) => (
  <div className={`w-4 h-4 border-2 flex items-center justify-center rounded-sm ${isVeg ? 'border-green-600' : 'border-red-600'}`}>
    <div className={`w-2 h-2 rounded-full ${isVeg ? 'bg-green-600' : 'bg-red-600'}`} />
  </div>
);

export default function Menu() {
  const [activeTab, setActiveTab] = useState("All");
  const [selected, setSelected] = useState(null);

  const categories = ["All", ...Object.keys(menuData)];

  const displayItems = activeTab === "All" 
    ? Object.values(menuData).flat() 
    : menuData[activeTab];

  const checkIsVeg = (item) => {
    const nonVegNames = ['chicken', 'mutton', 'fish', 'meat', 'lamb', 'prawn', 'egg'];
    const isNonVegCategory = item.category === 'Non-Veg';
    const hasNonVegName = nonVegNames.some(name => item.name.toLowerCase().includes(name));
    
    if (isNonVegCategory || hasNonVegName) return false;
    return true;
  };

  return (
    <section id="menu" className="py-24 px-4 sm:px-6 bg-royalCream dark:bg-royalBlack transition-colors duration-500">
      <div className="max-w-[1440px] mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl tablet:text-6xl font-heading font-bold mb-8 text-royalDark dark:text-royalCream"
          >
            Curated <span className="text-royalGold">Menu</span>
          </motion.h2>
          
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map(cat => (
              <button 
                key={cat} 
                onClick={() => setActiveTab(cat)} 
                className={`px-5 py-2 text-[10px] font-bold tracking-widest transition-all rounded-full border ${
                  activeTab === cat 
                  ? 'bg-royalGold border-royalGold text-white shadow-lg shadow-royalGold/20' 
                  : 'border-royalGold/30 text-royalDark dark:text-royalCream hover:border-royalGold'
                }`}
              >
                {cat.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 tablet:grid-cols-2 laptop:grid-cols-3 desktop:grid-cols-4 gap-8">
          {displayItems.map((item, index) => {
            const isVeg = checkIsVeg(item);
            return (
              <motion.div 
                layoutId={item.id} 
                key={`${item.id}-${index}`} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                onClick={() => setSelected(item)} 
                className="group bg-white dark:bg-royalDark rounded-2xl overflow-hidden border border-royalGold/10 hover:border-royalGold transition-all cursor-pointer shadow-xl"
              >
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                  />
                  <div className="absolute top-4 right-4 bg-royalGold text-white px-3 py-1 rounded-full text-[10px] font-bold">
                    {item.price}
                  </div>
                  <div className="absolute top-4 left-4 bg-white/90 dark:bg-royalBlack/90 p-1.5 rounded-md shadow-sm">
                    <FoodIndicator isVeg={isVeg} />
                  </div>
                  <div className="absolute bottom-4 left-4 bg-white/90 dark:bg-royalBlack/90 backdrop-blur-sm px-2 py-1 rounded text-[8px] font-bold text-royalGold uppercase tracking-widest border border-royalGold/20">
                    {item.category}
                  </div>
                </div>

                <div className="p-6">
                  <h4 className="text-xl font-bold font-heading text-royalDark dark:text-royalCream group-hover:text-royalGold transition-colors mb-2">
                    {item.name}
                  </h4>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 font-paragraph line-clamp-2 mb-6">
                    {item.desc}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold tracking-tighter text-royalGold uppercase group-hover:translate-x-2 transition-transform flex items-center gap-1">
                      VIEW DETAILS <ChevronRight size={12} />
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
            <motion.div 
              layoutId={selected.id} 
              className="bg-royalCream dark:bg-royalDark border border-royalGold/30 w-full max-w-2xl rounded-3xl overflow-hidden relative shadow-2xl"
            >
              <button 
                onClick={() => setSelected(null)} 
                className="absolute top-4 right-4 z-10 p-2 bg-white/10 backdrop-blur-md text-white laptop:text-royalDark laptop:dark:text-white rounded-full hover:bg-royalGold transition-colors"
              >
                <X size={24} />
              </button>

              <div className="grid laptop:grid-cols-2">
                <div className="h-64 laptop:h-full relative">
                  <img src={selected.image} alt={selected.name} className="w-full h-full object-cover" />
                  <div className="absolute top-6 left-6 bg-white dark:bg-royalDark p-2 rounded-lg shadow-xl">
                    <FoodIndicator isVeg={checkIsVeg(selected)} />
                  </div>
                </div>
                
                <div className="p-8 laptop:p-12">
                  <div className="flex items-center gap-2 text-royalGold mb-4">
                    <ChefHat size={16} />
                    <span className="text-[10px] font-bold tracking-[0.3em] uppercase">{selected.category}</span>
                  </div>
                  
                  <h3 className="text-3xl font-heading font-bold mb-2 text-royalDark dark:text-royalCream">
                    {selected.name}
                  </h3>
                  
                  <p className="text-2xl text-royalGold font-bold mb-6">
                    {selected.price}
                  </p>
                  
                  <div className="h-px bg-royalGold/20 w-full mb-6" />
                  
                  <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed font-paragraph mb-10 text-sm">
                    {selected.desc} Prepared with royal spices and the freshest ingredients sourced daily from local organic farms to ensure an authentic gourmet experience.
                  </p>
                  
                  <button className="w-full bg-royalGold text-white py-4 rounded-xl font-bold tracking-widest hover:bg-royalDark transition-all text-xs">
                    ADD TO EVENT PLAN
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
