import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Star, Users, Clock, Utensils, GlassWater, 
  Flame, LayoutGrid, Briefcase, Cake, Coffee, 
  Heart, Baby, ChevronRight, ArrowLeft, Check, 
  Award, Calendar, Sparkles, Gem
} from 'lucide-react';
import { serviceDetailsData } from '../data/serviceDetailsData.jsx';

export default function Services() {
  const [selectedService, setSelectedService] = useState(null);

  useEffect(() => {
    if (selectedService) {
      window.scrollTo(0, 0);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [selectedService]);

  const services = [
    { title: "Wedding Catering", icon: <Star size={24} />, image: "https://i.pinimg.com/1200x/51/4c/f9/514cf9c82bcd762e25131fbe964593ca.jpg", desc: "Elegant multi-course menus and premium service for your special day." },
    { title: "Engagement Catering", icon: <Heart size={24} />, image: "https://i.pinimg.com/1200x/8e/fc/fa/8efcfa6c6ed1a349bcf3dece08ea8757.jpg", desc: "Celebrate your new beginning with romantic settings." },
    { title: "Corporate Events", icon: <Users size={24} />, image: "https://i.pinimg.com/736x/5b/e7/35/5be735a3514c4e5524debab9dc9da2d9.jpg", desc: "Professional catering solutions for business meetings." },
    { title: "Birthday Parties", icon: <Clock size={24} />, image: "https://i.pinimg.com/236x/02/6d/4e/026d4e8784c938faeb1edd4134e00123.jpg", desc: "Customized food menus for private celebrations." },
    { title: "Baby Shower Catering", icon: <Baby size={24} />, image: "https://i.pinimg.com/736x/ed/00/b0/ed00b07ba90bf7295ca6fc21c2210e10.jpg", desc: "Memorable welcome celebrations with themed menus." },
    { title: "Live Food Stations", icon: <Utensils size={24} />, image: "https://i.pinimg.com/736x/a3/e4/84/a3e4845494261c0feb6456541f838b4a.jpg", desc: "Interactive cooking counters including BBQ and pasta." },
    { title: "Outdoor & BBQ", icon: <Flame size={24} />, image: "https://i.pinimg.com/736x/e8/db/bb/e8dbbbbac2cfef4b0c7255180caecc57.jpg", desc: "Freshly grilled specialties for outdoor dining." },
    { title: "Buffet Service", icon: <LayoutGrid size={24} />, image: "https://i.pinimg.com/736x/99/91/c2/9991c20d1b47768922bcf8bd0e3c3acf.jpg", desc: "Stylish buffet setups with global cuisines." },
    { title: "Cocktail & Bar", icon: <GlassWater size={24} />, image: "https://i.pinimg.com/1200x/2a/90/7f/2a907fabcd618258b1dee3bc3edc7c2f.jpg", desc: "Professional bar setups and mixology for events." },
    { title: "Private Dining", icon: <Coffee size={24} />, image: "https://i.pinimg.com/736x/bd/24/6c/bd246c5714f4f0f708c9dd44b737d094.jpg", desc: "Exclusive chef-curated dining for intimate occasions." }
  ];

  if (selectedService) {
    return (
      <div className="fixed inset-0 z-[200] bg-royalCream dark:bg-royalDark overflow-y-auto overflow-x-hidden">
        <nav className="sticky top-0 z-[210] bg-royalCream/90 dark:bg-royalDark/90 backdrop-blur-md border-b border-royalGold/20 px-4 md:px-6 py-4">
          <div className="max-w-[1440px] mx-auto flex justify-between items-center">
            <button 
              onClick={() => setSelectedService(null)}
              className="flex items-center gap-2 text-royalGold font-bold tracking-widest text-[10px] md:text-xs hover:gap-4 transition-all"
            >
              <ArrowLeft size={18} /> BACK TO SERVICES
            </button>
            <h2 className="font-heading font-bold text-lg md:text-xl text-royalDark dark:text-royalCream uppercase tracking-tighter">
              {selectedService.title}
            </h2>
          </div>
        </nav>

        <main className="pb-20">
          <div className="relative h-[40vh] md:h-[60vh] w-full">
            <img src={selectedService.image} className="w-full h-full object-cover" alt={selectedService.title} />
            <div className="absolute inset-0 bg-black/40" />
            <div className="absolute inset-0 flex items-center justify-center text-center px-6">
              <div className="max-w-4xl">
                <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-royalGold text-xs font-bold tracking-[0.5em] uppercase mb-4 block">Royal Platters Signature</motion.span>
                <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-4xl md:text-8xl font-heading font-bold text-white leading-none mb-6">
                  {selectedService.title}
                </motion.h1>
              </div>
            </div>
          </div>

          <div className="max-w-[1440px] mx-auto px-4 md:px-6 mt-12 md:mt-20 space-y-16 md:space-y-24">
            <div className="grid lg:grid-cols-2 gap-10 md:gap-16 items-center">
              <div>
                <h3 className="text-2xl md:text-4xl font-heading font-bold text-royalGold mb-6">{selectedService.heading}</h3>
                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-base md:text-lg font-paragraph">{selectedService.description}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {selectedService.stats.map((stat, idx) => (
                  <div key={idx} className="p-6 md:p-8 rounded-3xl bg-royalGold/5 dark:bg-royalGold/10 border border-royalGold/20 text-center">
                    <p className="text-3xl md:text-4xl font-heading font-bold text-royalGold mb-2">{stat.value}</p>
                    <p className="text-[8px] md:text-[10px] font-bold tracking-widest uppercase text-zinc-500">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              {selectedService.subServices.map((sub, idx) => (
                <div key={idx} className="p-8 md:p-10 rounded-[2rem] bg-white dark:bg-royalBlack border border-royalGold/10 hover:border-royalGold transition-all group shadow-xl">
                  <div className="text-royalGold mb-6 p-4 md:p-5 bg-royalGold/5 rounded-2xl w-fit group-hover:bg-royalGold group-hover:text-white transition-all">{sub.icon}</div>
                  <h4 className="text-xl md:text-2xl font-bold font-heading mb-4 text-royalDark dark:text-royalCream">{sub.title}</h4>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">{sub.desc}</p>
                </div>
              ))}
            </div>

            <div className="py-10">
              <div className="flex items-center gap-4 mb-12">
                <div className="h-px bg-royalGold/30 flex-1" />
                <h4 className="text-2xl md:text-3xl font-heading font-bold text-royalDark dark:text-royalCream uppercase tracking-widest text-center">Sample Menu</h4>
                <div className="h-px bg-royalGold/30 flex-1" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {selectedService.menu?.map((cat, idx) => (
                  <div key={idx} className="bg-white dark:bg-royalBlack/40 p-6 md:p-8 rounded-3xl border border-royalGold/10 shadow-lg group hover:border-royalGold transition-all">
                    <h5 className="text-lg md:text-xl font-bold font-heading text-royalGold mb-6 flex items-center gap-2">
                      <Utensils size={18} /> {cat.category}
                    </h5>
                    <ul className="space-y-4">
                      {cat.items.map((item, i) => (
                        <li key={i} className="flex items-center justify-between text-zinc-600 dark:text-zinc-400 group-hover:text-royalDark dark:group-hover:text-royalCream transition-colors">
                          <span className="text-sm font-medium">{item}</span>
                          <div className="w-1 h-1 rounded-full bg-royalGold/30" />
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-10 md:gap-12">
              <div className="bg-royalDark dark:bg-royalBlack p-8 md:p-16 rounded-[2.5rem] md:rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-royalGold/10 rounded-full -mr-16 -mt-16 blur-3xl" />
                <h4 className="text-2xl md:text-3xl font-heading font-bold mb-10 text-royalGold uppercase tracking-widest">What's Included</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-8">
                  {selectedService.included.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-4 group">
                      <div className="w-8 h-8 rounded-full bg-royalGold/20 flex items-center justify-center text-royalGold group-hover:bg-royalGold group-hover:text-white transition-all">
                        <Check size={16} />
                      </div>
                      <span className="text-[10px] font-bold tracking-widest uppercase">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="flex flex-col justify-center text-center bg-royalGold/5 p-8 md:p-12 rounded-[2.5rem] md:rounded-[3rem] border-2 border-dashed border-royalGold/20">
                <Sparkles className="text-royalGold mx-auto mb-6" size={48} />
                <h4 className="text-2xl md:text-3xl font-heading font-bold mb-6 text-royalDark dark:text-royalCream">Ready to Plan?</h4>
                <p className="text-sm md:text-base text-zinc-500 mb-10">Our concierge team is ready to craft a bespoke menu for your special occasion.</p>
                <button className="bg-royalGold text-white px-8 md:px-10 py-4 md:py-5 rounded-full font-bold tracking-widest hover:bg-royalDark transition-all shadow-xl text-xs md:text-sm">
                  REQUEST A CUSTOM QUOTE
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <section id="services" className="relative py-24 px-4 sm:px-6 bg-zinc-50 dark:bg-royalBlack transition-colors duration-500 overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none opacity-30 dark:opacity-10 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:40px_40px]" />
      
      <div className="max-w-[1440px] mx-auto relative z-10">
        <div className="text-center mb-20">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-royalGold/10 border border-royalGold/20 mb-4">
            <span className="text-[10px] font-bold tracking-[0.3em] text-royalGold uppercase">Our Expertise</span>
          </motion.div>
          <motion.h2 className="text-4xl tablet:text-6xl font-heading font-bold text-royalDark dark:text-royalCream">
            Signature <span className="text-royalGold">Catering</span>
          </motion.h2>
          <div className="w-24 h-1 bg-royalGold mx-auto mt-6 rounded-full" />
        </div>

        <div className="grid grid-cols-1 tablet:grid-cols-2 laptop:grid-cols-3 desktop:grid-cols-4 gap-8">
          {services.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -10 }}
              className="group relative bg-white dark:bg-royalDark border border-royalGold/10 hover:border-royalGold transition-all duration-500 rounded-2xl shadow-xl overflow-hidden"
            >
              <div className="relative h-48 overflow-hidden">
                <img src={s.image} alt={s.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                <div className="absolute bottom-4 right-4 p-3 rounded-xl bg-white dark:bg-royalDark text-royalGold shadow-lg transform group-hover:rotate-12 transition-transform">
                  {s.icon}
                </div>
              </div>
              <div className="p-8 text-center sm:text-left">
                <h3 className="text-xl font-bold font-heading mb-3 text-royalDark dark:text-royalCream group-hover:text-royalGold transition-colors">{s.title}</h3>
                <p className="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400 font-paragraph mb-6 line-clamp-2">{s.desc}</p>
                <button 
                  onClick={() => {
                    const details = serviceDetailsData[s.title];
                    if (details) setSelectedService({ ...details, title: s.title });
                  }}
                  className="flex items-center justify-center sm:justify-start gap-2 text-[10px] font-bold tracking-widest text-royalGold uppercase group-hover:gap-4 transition-all"
                >
                  View Details <ChevronRight size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
