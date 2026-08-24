import React from 'react';
import { motion } from 'framer-motion';
import { X, Check, Award, ChevronRight } from 'lucide-react';

export default function ServiceModal({ service, onClose }) {
  if (!service) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/95 backdrop-blur-md overflow-y-auto"
    >
      <motion.div 
        initial={{ scale: 0.9, y: 50 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 50 }}
        className="bg-royalCream dark:bg-royalDark w-full max-w-6xl my-8 rounded-[2rem] overflow-hidden relative border border-royalGold/20 shadow-2xl"
      >
        <button 
          onClick={onClose} 
          className="fixed top-8 right-8 z-[120] p-3 bg-royalGold text-white rounded-full hover:rotate-90 transition-all duration-300 shadow-lg"
        >
          <X size={24} />
        </button>

        <div className="relative h-64 tablet:h-[400px]">
          <img src={service.image} className="w-full h-full object-cover" alt={service.title} />
          <div className="absolute inset-0 bg-gradient-to-t from-royalCream dark:from-royalDark to-transparent" />
          <div className="absolute bottom-10 left-10 tablet:left-16">
             <span className="text-royalGold text-xs font-bold tracking-[0.5em] uppercase mb-4 block">Royal Signature</span>
             <h2 className="text-4xl tablet:text-7xl font-heading font-bold text-royalDark dark:text-royalCream">{service.title}</h2>
          </div>
        </div>

        <div className="p-8 tablet:p-16 space-y-16">
          <div className="max-w-4xl">
            <h3 className="text-2xl tablet:text-3xl font-heading font-bold text-royalGold mb-4">{service.heading}</h3>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-lg font-paragraph">{service.description}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {service.subServices.map((sub, idx) => (
              <div key={idx} className="p-8 rounded-3xl bg-white dark:bg-royalBlack border border-royalGold/10 hover:border-royalGold transition-all group">
                <div className="text-royalGold mb-6 p-4 bg-royalGold/5 rounded-2xl w-fit group-hover:bg-royalGold group-hover:text-white transition-all">{sub.icon}</div>
                <h4 className="text-xl font-bold font-heading mb-3 text-royalDark dark:text-royalCream">{sub.title}</h4>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">{sub.desc}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div className="bg-royalDark p-10 rounded-[2.5rem] text-white">
              <h4 className="text-2xl font-heading font-bold mb-8 text-royalGold uppercase tracking-widest">What's Included</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4">
                {service.included.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <Check size={18} className="text-royalGold" />
                    <span className="text-[10px] font-bold tracking-widest uppercase">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {service.stats.map((stat, idx) => (
                <div key={idx} className="p-6 rounded-3xl border border-royalGold/20 flex flex-col items-center justify-center text-center">
                  <p className="text-4xl font-heading font-bold text-royalGold mb-2">{stat.value}</p>
                  <p className="text-[8px] font-bold tracking-widest uppercase text-zinc-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center bg-royalGold p-10 tablet:p-16 rounded-[3rem] text-white">
            <h4 className="text-3xl tablet:text-4xl font-heading font-bold mb-6 text-royalDark">Experience Royal Excellence</h4>
            <p className="text-lg mb-10 text-royalDark/80">Contact our concierge team to design a bespoke menu for your next event.</p>
            <button className="px-12 py-4 bg-royalDark text-white font-bold tracking-[0.2em] rounded-full hover:scale-105 transition-all shadow-2xl uppercase text-xs">
              Get A Custom Quote
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
