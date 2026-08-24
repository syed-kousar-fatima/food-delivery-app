import React from 'react';
import { motion } from 'framer-motion';
import { ClipboardList, Utensils, ChefHat, Sparkles, PartyPopper } from 'lucide-react';

const steps = [
  {
    id: "01",
    title: "Consultation",
    desc: "Share your vision, guest count, and venue details with us.",
    icon: <ClipboardList size={24} />,
    pos: "laptop:top-0 laptop:left-0"
  },
  {
    id: "02",
    title: "Menu Planning",
    desc: "Our experts design a customized menu tailored to your theme.",
    icon: <Utensils size={24} />,
    pos: "laptop:top-40 laptop:left-32"
  },
  {
    id: "03",
    title: "Preparation",
    desc: "We source premium ingredients and prepare dishes with precision.",
    icon: <ChefHat size={24} />,
    pos: "laptop:top-0 laptop:left-64"
  },
  {
    id: "04",
    title: "Execution",
    desc: "Our team manages the dining experience professionally on-site.",
    icon: <Sparkles size={24} />,
    pos: "laptop:top-40 laptop:left-96"
  },
  {
    id: "05",
    title: "Celebrate",
    desc: "Relax and enjoy while we create unforgettable memories.",
    icon: <PartyPopper size={24} />,
    pos: "laptop:top-0 laptop:left-[32rem]"
  }
];

export default function HowWeWork() {
  return (
    <section id="how-it-works" className="relative py-24 px-6 bg-royalCream dark:bg-royalDark transition-colors duration-500 overflow-hidden">
      
      <div className="max-w-[1440px] mx-auto relative z-10">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl tablet:text-5xl font-heading font-bold text-royalDark dark:text-royalCream mb-4"
          >
            How We <span className="text-royalGold">Work</span>
          </motion.h2>
          <p className="text-zinc-500 dark:text-zinc-400 font-paragraph max-w-xl mx-auto text-sm">
            A seamless journey from your initial vision to an exquisite culinary celebration.
          </p>
        </div>

        <div className="flex flex-col laptop:flex-row items-center justify-between min-h-[500px] gap-12">
          
          <div className="relative flex-1 w-full h-full min-h-[450px]">
            <svg className="hidden laptop:block absolute top-20 left-10 w-[80%] h-64 pointer-events-none opacity-20" viewBox="0 0 600 200">
              <path 
                d="M 50 50 Q 125 250 200 50 T 350 50 T 500 50" 
                fill="none" 
                stroke="#D4AF37" 
                strokeWidth="2" 
                strokeDasharray="8 8" 
              />
            </svg>

            <div className="grid grid-cols-1 sm:grid-cols-2 laptop:block gap-12 laptop:gap-0">
              {steps.map((step, index) => (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`relative laptop:absolute ${step.pos} flex flex-col items-center laptop:items-start text-center laptop:text-left max-w-[180px] mx-auto laptop:mx-0`}
                >
                  <div className="relative mb-4 group">
                    <div className="w-24 h-24 tablet:w-28 tablet:h-28 rounded-full bg-[#F7E48D] dark:bg-royalGold/20 flex flex-col items-center justify-center p-4 shadow-lg group-hover:scale-110 transition-transform duration-300 border-2 border-white dark:border-royalBlack">
                      <div className="text-royalGold dark:text-royalGold mb-1">
                        {step.icon}
                      </div>
                      <h3 className="text-[10px] tablet:text-xs font-bold text-royalDark dark:text-royalCream uppercase tracking-tighter">
                        {step.title}
                      </h3>
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-white dark:bg-royalDark border border-royalGold text-royalGold flex items-center justify-center text-[10px] font-bold shadow-md">
                      {step.id}
                    </div>
                  </div>
                  
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed font-paragraph px-2">
                    {step.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full laptop:w-[40%] flex justify-center relative"
          >
            <div className="relative w-72 h-72 tablet:w-96 tablet:h-96 desktop:w-[500px] desktop:h-[500px]">
              <div className="absolute inset-0 rounded-full border-[15px] border-royalGold/5 animate-pulse" />
              
              <div className="w-full h-full rounded-full overflow-hidden border-8 border-white dark:border-royalBlack shadow-2xl relative z-10">
                <img 
                  src="https://i.pinimg.com/1200x/34/0b/e4/340be45acb3a916e46ffe1d5870489cb.jpg" 
                  alt="Professional Catering Service" 
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
              </div>

              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-4 border-2 border-dashed border-royalGold/30 rounded-full z-0"
              />

              <div className="absolute -bottom-6 -right-6 tablet:-bottom-10 tablet:-right-10 w-24 h-24 tablet:w-32 tablet:h-32 bg-white dark:bg-royalDark rounded-2xl shadow-2xl flex flex-col items-center justify-center text-royalGold border border-royalGold/20 z-20 transform rotate-12">
                <Utensils size={32} className="mb-2" />
                <span className="text-[8px] tablet:text-[10px] font-bold tracking-widest text-center px-2">ROYAL QUALITY</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
