import { FiFacebook, FiTwitter, FiInstagram, FiTwitter as FiTwitterIcon } from 'react-icons/fi';
import Logo from './Logo';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-gray-100 dark:border-slate-800 pt-16 pb-8 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          <div className="space-y-6">
            <Logo />
            <p className="text-sm text-gray-500 dark:text-slate-400 leading-relaxed max-w-xs">
              Delicious food delivered fast to your doorstep. The best restaurants in your city at your fingertips.
            </p>
            <div className="flex gap-4">
              {[FiFacebook, FiTwitter, FiInstagram].map((Icon, i) => (
                <a 
                  key={i} 
                  href="#" 
                  className="p-2.5 rounded-xl bg-gray-50 dark:bg-slate-800 text-gray-400 hover:text-primary hover:bg-primary/10 transition-all active:scale-90"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-widest mb-6">Company</h4>
            <ul className="space-y-4 text-sm font-bold text-gray-500 dark:text-slate-400">
              <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-widest mb-6">Legal</h4>
            <ul className="space-y-4 text-sm font-bold text-gray-500 dark:text-slate-400">
              <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Cookie Policy</a></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-widest mb-6">Newsletter</h4>
            <p className="text-sm text-gray-500 dark:text-slate-400">Subscribe to get the latest offers and discounts.</p>
            <div className="flex gap-2 p-1.5 bg-gray-50 dark:bg-slate-800 rounded-2xl border border-gray-100 dark:border-slate-700">
              <input 
                type="email" 
                placeholder="Email address" 
                className="flex-1 bg-transparent border-none text-xs font-bold px-3 focus:ring-0 dark:text-white outline-none"
              />
              <button className="bg-primary text-white p-3 rounded-xl shadow-lg shadow-primary/20 hover:bg-primary-hover transition-all active:scale-95">
                <FiTwitterIcon size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-100 dark:border-slate-800 text-center">
          <p className="text-[10px] font-black text-gray-400 dark:text-slate-600 uppercase tracking-[0.2em]">
            © 2026 FoodieX. All rights reserved. Made with ❤️ for food lovers.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
