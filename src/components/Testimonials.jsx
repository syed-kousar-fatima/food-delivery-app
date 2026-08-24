import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const reviews = [
  { name: "Rahul Sharma", role: "Wedding Host", text: "Royal Platters transformed our wedding. The Shahi Biryani was the talk of the town for weeks!" },
  { name: "Ananya Iyer", role: "Corporate Manager", text: "Impeccable timing and professional service. The mocktails were incredibly refreshing." },
  { name: "Vikram Malhotra", role: "Private Party", text: "The attention to detail in the presentation of the appetizers was world-class. Highly recommend." }
];

export default function Testimonials() {
  return (
    <section className="py-24 px-6 bg-royalCream dark:bg-royalDark transition-colors">
      <div className="max-w-[1440px] mx-auto">
        <h2 className="text-center text-royalGold text-sm font-bold tracking-[0.4em] mb-20 uppercase">Voices of Joy</h2>
        <div className="grid mobile:grid-cols-1 laptop:grid-cols-3 gap-12">
          {reviews.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="p-12 border border-royalGold/10 bg-white dark:bg-royalBlack text-center relative"
            >
              <div className="flex justify-center gap-1 mb-8 text-royalGold">
                {[...Array(5)].map((_, idx) => <Star key={idx} size={16} fill="currentColor" />)}
              </div>
              <p className="text-xl italic font-heading mb-10 leading-relaxed">"{item.text}"</p>
              <h4 className="font-bold tracking-widest uppercase text-xs mb-1">{item.name}</h4>
              <p className="text-royalGold text-[10px] uppercase tracking-widest">{item.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
