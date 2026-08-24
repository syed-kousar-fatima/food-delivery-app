import React, { useState } from 'react';
import { ChefHat, Menu, X, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar({ darkMode, setDarkMode }) {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'HOME', href: '#home' },
    { name: 'ABOUT', href: '#about' },
    { name: 'SERVICES', href: '#services' },
    { name: 'MENU', href: '#menu' },
    { name: 'CONTACT', href: '#contact' }
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 w-full z-50 bg-royalCream/80 dark:bg-royalDark/80 backdrop-blur-md border-b border-royalGold/20">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 h-16 md:h-20 flex justify-between items-center">
        <div className="flex items-center gap-2 md:gap-3 group cursor-pointer">
          <motion.div whileHover={{ rotate: 15 }}>
            <ChefHat className="text-royalGold w-7 h-7 md:w-9 md:h-9 lg:w-11 lg:h-11" />
          </motion.div>
          <div>
            <h1 className="text-sm md:text-lg lg:text-xl xl:text-2xl font-bold tracking-tighter font-heading leading-none">
              ROYAL PLATTERS
            </h1>
            <p className="text-[6px] md:text-[8px] lg:text-[10px] uppercase tracking-[0.2em] md:tracking-[0.3em] text-royalGold font-bold">
              Savor Moments
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-6 lg:gap-10">
          <div className="hidden md:flex items-center gap-6 lg:gap-10 mr-4">
            {navLinks.map((item) => (
              <a 
                key={item.name} 
                href={item.href} 
                className="text-[10px] lg:text-xs font-bold tracking-widest hover:text-royalGold transition-colors"
              >
                {item.name}
              </a>
            ))}
          </div>

          <button 
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full hover:bg-royalGold/10 transition-colors text-royalGold"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-royalDark dark:text-royalCream"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }} 
            animate={{ opacity: 1, height: 'auto' }} 
            exit={{ opacity: 0, height: 0 }} 
            className="md:hidden bg-royalCream dark:bg-royalDark border-b border-royalGold/20 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsOpen(false)} 
                  className="font-bold text-base tracking-widest hover:text-royalGold transition-colors py-2 border-b border-royalGold/5"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
