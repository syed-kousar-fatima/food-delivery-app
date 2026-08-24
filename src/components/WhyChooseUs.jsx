import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Zap, Utensils, Award } from 'lucide-react';

const reasons = [
  { icon: <ShieldCheck size={40} />, title: "Hygiene First", desc: "We follow strict ISO safety standards in every preparation." },
  { icon: <Zap size={40} />, title: "Prompt Service", desc: "Punctuality is our hallmark, ensuring your event flows perfectly." },
  { icon: <Utensils size={40} />, title: "Custom Menus", desc: "Tailor-made culinary experiences to match your event theme." },
  { icon: <Award size={40} />, title: "Expert Chefs", desc: "Our culinary team brings years of experience from luxury hotels." }
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 px-6 bg-zinc-50 dark:bg-royalBlack transition-colors">
      <div className="max-w-[1440px] mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-royalGold text-sm font-bold tracking-[0.4em] mb-4">THE ROYAL EDGE</h2>
          <h3 className="text-5xl font-heading">Why Choose Royal Platters</h3>
        </div>
        
        <div className="grid mobile:grid-cols-1 tablet:grid-cols-2 laptop:grid-cols-4 gap-10">
          {reasons.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="p-10 bg-royalCream dark:bg-royalDark border border-royalGold/10 hover:border-royalGold transition-all group rounded-sm"
            >
              <div className="text-royalGold mb-6 group-hover:scale-110 transition-transform">{item.icon}</div>
              <h4 className="text-xl font-bold mb-4">{item.title}</h4>
              <p className="text-zinc-500 dark:text-zinc-400 font-paragraph text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
