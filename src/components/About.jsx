import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, UtensilsCrossed, Calendar } from 'lucide-react';

export default function About() {
  const stats = [
    { icon: <Calendar size={24} />, value: "10+", label: "Years of Legacy" },
    { icon: <Award size={24} />, value: "500+", label: "Grand Events" },
    { icon: <UtensilsCrossed size={24} />, value: "50+", label: "Master Chefs" },
    { icon: <Users size={24} />, value: "10k+", label: "Happy Guests" }
  ];

  return (
    <section id="about" className="relative py-16 tablet:py-24 px-4 tablet:px-6 overflow-hidden bg-royalCream dark:bg-royalDark transition-colors duration-500">
      
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] dark:opacity-[0.05] bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:30px_30px]" />
        <div className="absolute -top-24 -right-24 w-64 tablet:w-96 h-64 tablet:h-96 bg-royalGold/10 rounded-full blur-[80px] tablet:blur-[100px]" />
      </div>
      
      <div className="max-w-[1440px] mx-auto grid laptop:grid-cols-2 gap-16 tablet:gap-20 items-center relative z-10">
        
        <div className="relative order-2 laptop:order-1 flex justify-center laptop:justify-start">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative z-10 w-full max-w-[320px] tablet:max-w-[500px] laptop:max-w-full aspect-[4/5] laptop:aspect-auto laptop:h-[550px] desktop:h-[650px] rounded-2xl overflow-hidden shadow-2xl border-4 tablet:border-8 border-white dark:border-royalGold"
          >
            <img 
              src="https://i.pinimg.com/1200x/f5/55/ec/f555ec51fde1e8c7b9dcaebf73b65d1c.jpg" 
              alt="Culinary Team" 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="absolute -bottom-6 -left-2 tablet:-bottom-10 tablet:-left-10 z-20 w-32 h-32 mobile:w-40 mobile:h-40 tablet:w-60 tablet:h-60 desktop:w-72 desktop:h-72 rounded-2xl overflow-hidden border-4 tablet:border-8 border-white dark:border-royalGold shadow-2xl"
          >
            <img 
              src="https://i.pinimg.com/736x/b8/b4/74/b8b474b4e8123c551e3359fe82f8146b.jpg" 
              alt="Plating" 
              className="w-full h-full object-cover"
            />
          </motion.div>

          <div className="absolute -top-4 -right-4 tablet:-top-6 tablet:-right-6 w-20 h-20 tablet:w-32 tablet:h-32 border-t-2 border-r-2 border-royalGold z-0" />
          <div className="absolute -bottom-4 -left-4 tablet:-bottom-6 tablet:-left-6 w-20 h-20 tablet:w-32 tablet:h-32 border-b-2 border-l-2 border-royalGold z-0" />
        </div>

        <div className="order-1 laptop:order-2">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-3 mb-4 tablet:mb-6">
              <div className="w-8 tablet:w-12 h-[1px] bg-royalGold" />
              <span className="text-royalGold text-[10px] tablet:text-xs font-bold tracking-[0.3em] tablet:tracking-[0.5em] uppercase">The Royal Legacy</span>
            </div>
            
            <h2 className="text-3xl tablet:text-5xl desktop:text-6xl font-heading font-bold mb-6 tablet:mb-8 leading-tight text-royalDark dark:text-royalCream">
              Crafting Culinary Masterpieces <span className="text-royalGold">Since 2026</span>
            </h2>

            <p className="text-zinc-600 dark:text-zinc-400 font-paragraph text-sm tablet:text-lg leading-relaxed mb-4 tablet:mb-6">
              At Royal Platters, we don't just serve food; we curate experiences. Our journey began with a simple vision: to bring the grandeur of royal dining to your most cherished celebrations.
            </p>

            <p className="text-zinc-600 dark:text-zinc-400 font-paragraph text-sm tablet:text-lg leading-relaxed mb-8 tablet:mb-12">
              Every dish that leaves our kitchen is a testament to our commitment to quality, authenticity, and innovation. We source only the finest local ingredients and spices.
            </p>

            <div className="grid grid-cols-1 mobile:grid-cols-2 gap-4 tablet:gap-6">
              {stats.map((stat, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-4 p-4 tablet:p-5 rounded-2xl bg-white dark:bg-royalGold border border-royalGold shadow-sm transition-all duration-300"
                >
                  <div className="text-royalGold bg-royalGold/10 dark:text-white dark:bg-black/20 p-2 tablet:p-3 rounded-xl">
                    {React.cloneElement(stat.icon, { size: 24 })}
                  </div>
                  <div>
                    <h4 className="text-xl tablet:text-2xl font-heading font-bold text-royalDark dark:text-royalDark leading-none mb-1">{stat.value}</h4>
                    <p className="text-[10px] font-bold tracking-widest text-zinc-500 dark:text-royalDark/70 uppercase">{stat.label}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-8 tablet:mt-12 w-full mobile:w-auto px-8 tablet:px-10 py-3 tablet:py-4 bg-royalDark dark:bg-royalCream text-white dark:text-royalDark font-bold tracking-widest rounded-full shadow-xl hover:bg-royalGold dark:hover:bg-royalGold hover:text-white dark:hover:text-white transition-all duration-300 text-xs tablet:text-sm"
            >
              LEARN OUR STORY
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

