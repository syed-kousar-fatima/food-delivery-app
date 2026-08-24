import React from "react";
import { motion } from "framer-motion";
import { Utensils, ChevronRight } from "lucide-react";

export default function Hero() {
  const floatingImages = [
    {
      src: "https://i.pinimg.com/1200x/7d/d8/66/7dd866f939cd7b7ab37229c897bb949c.jpg",
      pos: "top-[12%] left-[-5%] sm:left-[5%]",
      size: "w-20 h-20 sm:w-32 sm:h-32 lg:w-48 lg:h-48 xl:w-64 xl:h-64",
      delay: 0,
    },
    {
      src: "https://i.pinimg.com/1200x/2c/f5/8d/2cf58d427cf5d3e4225cc3f65a1adfe7.jpg",
      pos: "top-[12%] right-[-5%] sm:right-[5%]",
      size: "w-20 h-20 sm:w-32 sm:h-32 lg:w-48 lg:h-48 xl:w-64 xl:h-64",
      delay: 0.5,
    },
    {
      src: "https://i.pinimg.com/1200x/e7/a0/38/e7a0388c112db5f692c08800e3386a93.jpg",
      pos: "bottom-[10%] left-[-5%] sm:left-[5%]",
      size: "w-20 h-20 sm:w-32 sm:h-32 lg:w-48 lg:h-48 xl:w-64 xl:h-64",
      delay: 1,
    },
    {
      src: "https://i.pinimg.com/736x/bb/6b/bd/bb6bbd0a8997620156a4ba28baacd207.jpg",
      pos: "bottom-[10%] right-[-5%] sm:right-[5%]",
      size: "w-20 h-20 sm:w-32 sm:h-32 lg:w-48 lg:h-48 xl:w-64 xl:h-64",
      delay: 1.5,
    },
  ];

  return (
    <section
      id="home"
      className="relative w-full min-h-screen overflow-hidden bg-royalCream dark:bg-royalDark transition-colors duration-500 pt-28 sm:pt-32 md:pt-40"
    >
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 opacity-40 dark:opacity-10 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:20px_20px]" />
        
        <svg
          className="absolute inset-0 w-full h-full text-zinc-200 dark:text-zinc-800/30"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <path
            d="M0,15 Q25,10 50,15 T100,15 V0 H0 Z"
            fill="currentColor"
            opacity="0.2"
          />
          <path
            d="M0,85 Q25,90 50,85 T100,85 V100 H0 Z"
            fill="currentColor"
            opacity="0.2"
          />
        </svg>

        <div className="absolute top-1/2 left-0 w-full -translate-y-1/2 flex justify-between px-4 sm:px-10 md:px-20">
          <div className="w-[1px] h-32 sm:h-64 bg-gradient-to-b from-transparent via-royalGold/20 to-transparent" />
          <div className="w-[1px] h-32 sm:h-64 bg-gradient-to-b from-transparent via-royalGold/20 to-transparent" />
        </div>

        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-royalGold/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-royalGold/5 blur-[120px] rounded-full" />
      </div>

      {floatingImages.map((img, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.3 }}
          animate={{
            opacity: 1,
            scale: 1,
            y: [0, -15, 0],
            rotate: [0, 5, 0]
          }}
          transition={{
            duration: 0.8,
            delay: img.delay,
            y: {
              repeat: Infinity,
              duration: 5,
              ease: "easeInOut",
            },
            rotate: {
              repeat: Infinity,
              duration: 7,
              ease: "easeInOut",
            }
          }}
          className={`absolute ${img.pos} ${img.size} z-10 rounded-full overflow-hidden border-2 sm:border-4 border-royalGold/30 shadow-2xl opacity-60 sm:opacity-100`}
        >
          <img
            src={img.src}
            alt="Food"
            className="w-full h-full object-cover"
          />
        </motion.div>
      ))}

      <div className="relative z-20 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col items-center justify-center text-center min-h-[calc(100vh-120px)]">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-royalBlack border border-royalGold/30 shadow-sm mb-8"
        >
          <Utensils size={14} className="text-royalGold" />
          <span className="text-[10px] sm:text-xs font-bold tracking-[0.3em] text-royalGold uppercase">
            Premium Catering Services
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="font-heading font-bold text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-[1.1] text-royalDark dark:text-royalCream"
        >
          Bringing Flavor to Every
          <br className="hidden sm:block" />
          <span className="text-royalGold relative inline-block">
            Occasion You Love
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ delay: 1, duration: 1 }}
              className="absolute -bottom-2 left-0 h-1 bg-royalGold/30 rounded-full"
            />
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 max-w-[280px] sm:max-w-lg md:max-w-2xl text-sm sm:text-lg lg:text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed font-paragraph"
        >
          We craft exceptional culinary experiences that transform every
          gathering into a truly unforgettable celebration.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-12 flex flex-col sm:flex-row gap-5 w-full sm:w-auto px-4 sm:px-0"
        >
          <button className="w-full sm:w-auto px-10 py-4 bg-royalGold text-white rounded-full font-bold tracking-widest text-sm hover:shadow-[0_10px_20px_rgba(212,175,55,0.4)] transition-all duration-300">
            BOOK CATERING
          </button>

          <button className="w-full sm:w-auto px-10 py-4 border border-royalGold/40 rounded-full flex items-center justify-center gap-2 font-bold tracking-widest text-sm text-royalDark dark:text-royalCream hover:bg-royalGold/10 transition-all duration-300 group">
            VIEW MENU
            <ChevronRight
              size={16}
              className="text-royalGold group-hover:translate-x-1 transition-transform"
            />
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-16 sm:mt-24 flex flex-wrap justify-center gap-6 sm:gap-16 border-t border-royalGold/10 pt-10 w-full"
        >
          {[
            "Fresh Ingredients",
            "Expert Chefs",
            "Royal Presentation",
          ].map((text, index) => (
            <div
              key={index}
              className="flex items-center gap-3"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-royalGold" />
              <span className="text-[9px] sm:text-xs uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 font-bold">
                {text}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
