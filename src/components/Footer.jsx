import React from "react";
import { ChefHat, Phone, Mail, MapPin, ArrowRight } from "lucide-react";
import {
  FaInstagram,
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";

export default function Footer() {
  const quickLinks = ["Home", "About Us", "Services", "Menu", "Gallery"];
  const serviceLinks = ["Wedding Catering", "Corporate Events", "Private Parties", "Live Stations", "Dessert Tables"];

  return (
    <footer className="relative bg-white dark:bg-[#0A0A0A] border-t border-royalGold/20 pt-20 pb-10 transition-colors duration-500 overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-royalGold/5 rounded-full blur-[100px] -mr-32 -mt-32" />
      
      <div className="max-w-[1440px] mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <ChefHat className="text-royalGold w-10 h-10" />
              <div>
                <h2 className="text-2xl font-bold tracking-tighter font-heading text-royalDark dark:text-royalCream leading-none">
                  ROYAL PLATTERS
                </h2>
                <p className="text-[8px] uppercase tracking-[0.3em] text-royalGold font-bold mt-1">
                  Savor Moments
                </p>
              </div>
            </div>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed font-paragraph">
              Elevating your celebrations with gourmet excellence. From intimate gatherings to grand weddings, we bring royal flavors to your table.
            </p>
            <div className="flex gap-4">
              {[
                { icon: <FaInstagram />, href: "#" },
                { icon: <FaFacebookF />, href: "#" },
                { icon: <FaTwitter />, href: "#" },
                { icon: <FaLinkedinIn />, href: "#" }
              ].map((social, i) => (
                <a 
                  key={i} 
                  href={social.href}
                  className="w-9 h-9 rounded-full bg-zinc-100 dark:bg-royalDark border border-royalGold/10 flex items-center justify-center text-zinc-600 dark:text-zinc-400 hover:bg-royalGold hover:text-white transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-lg font-bold font-heading mb-6 text-royalDark dark:text-royalCream border-l-4 border-royalGold pl-3">
              Quick Links
            </h4>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a 
                    href={`#${link.toLowerCase().replace(" ", "")}`} 
                    className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-royalGold flex items-center group transition-colors"
                  >
                    <ArrowRight size={12} className="mr-2 opacity-0 group-hover:opacity-100 -ml-4 group-hover:ml-0 transition-all" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h4 className="text-lg font-bold font-heading mb-6 text-royalDark dark:text-royalCream border-l-4 border-royalGold pl-3">
              Our Services
            </h4>
            <ul className="space-y-4">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <a 
                    href="#services" 
                    className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-royalGold flex items-center group transition-colors"
                  >
                    <ArrowRight size={12} className="mr-2 opacity-0 group-hover:opacity-100 -ml-4 group-hover:ml-0 transition-all" />
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h4 className="text-lg font-bold font-heading mb-6 text-royalDark dark:text-royalCream border-l-4 border-royalGold pl-3">
              Get In Touch
            </h4>
            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="mt-1 text-royalGold"><MapPin size={18} /></div>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed font-paragraph">
                  123 Royal Estate, Luxury Lane,<br />New Delhi, India - 110001
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-royalGold"><Phone size={18} /></div>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 font-paragraph">+91 98765 43210</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-royalGold"><Mail size={18} /></div>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 font-paragraph">concierge@royalplatters.in</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-royalGold/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] tracking-[0.2em] uppercase text-zinc-400 dark:text-zinc-500 text-center md:text-left">
            © 2026 ROYAL PLATTERS CATERING INDIA. ALL RIGHTS RESERVED.
          </p>
          
          <div className="flex gap-8">
            <a href="#" className="text-[10px] font-bold tracking-widest text-zinc-400 hover:text-royalGold uppercase transition-colors">Privacy Policy</a>
            <a href="#" className="text-[10px] font-bold tracking-widest text-zinc-400 hover:text-royalGold uppercase transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
