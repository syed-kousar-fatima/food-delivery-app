import React from 'react';
import { motion } from 'framer-motion';

const images = [
  "https://i.pinimg.com/736x/6b/2f/9f/6b2f9f7c56806ebf5656d3a4406df45e.jpg",
  "https://i.pinimg.com/736x/ce/3c/fb/ce3cfb6b672a3fe525f11345566f482d.jpg",
  "https://i.pinimg.com/736x/04/50/f8/0450f8079c705e0257c80e1f93169c3e.jpg",
  "https://i.pinimg.com/736x/d1/eb/97/d1eb97e1095732a9ed5ce68781f74858.jpg",
  "https://i.pinimg.com/736x/7f/d5/bb/7fd5bb5cdc861b4b044b6e9770d66fb8.jpg",
  "https://i.pinimg.com/736x/77/d5/e0/77d5e0f09374df2cd3157d9b5cc899d7.jpg"
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 px-6">
      <div className="max-w-[1440px] mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-royalGold text-sm font-bold tracking-[0.4em] mb-4">OUR PORTFOLIO</h2>
          <h3 className="text-5xl font-heading">Visual Feast</h3>
        </div>
        
        <div className="grid mobile:grid-cols-1 tablet:grid-cols-2 laptop:grid-cols-3 gap-6">
          {images.map((img, i) => (
            <motion.div 
              key={i}
              whileHover={{ scale: 0.98 }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="relative aspect-square overflow-hidden group cursor-pointer"
            >
              <img src={img} alt="Gallery" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-royalDark/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <p className="text-white font-bold tracking-widest border-b-2 border-royalGold">VIEW EVENT</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
