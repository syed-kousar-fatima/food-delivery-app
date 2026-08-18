import { FiFacebook, FiTwitter, FiInstagram, FiShoppingBag } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-gray-100 dark:border-slate-800 pt-16 pb-8 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-primary p-2 rounded-xl">
                <FiShoppingBag className="text-white text-xl" />
              </div>
              <span className="text-2xl font-bold font-display text-gray-900 dark:text-white">
                Foodie<span className="text-primary">X</span>
              </span>
            </div>
            <p className="text-gray-500 dark:text-slate-400 leading-relaxed">
              Delicious food delivered fast to your doorstep. The best restaurants in your city at your fingertips.
            </p>
            <div className="flex gap-4">
              {[FiFacebook, FiTwitter, FiInstagram].map((Icon, i) => (
                <a key={i} href="#" className="p-2 rounded-full bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-slate-400 hover:text-primary transition-colors">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-gray-900 dark:text-white mb-6">Company</h4>
            <ul className="space-y-4 text-gray-500 dark:text-slate-400">
              <li><a href="#" className="hover:text-primary">About Us</a></li>
              <li><a href="#" className="hover:text-primary">Careers</a></li>
              <li><a href="#" className="hover:text-primary">Blog</a></li>
              <li><a href="#" className="hover:text-primary">Contact</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-bold text-gray-900 dark:text-white mb-6">Legal</h4>
            <ul className="space-y-4 text-gray-500 dark:text-slate-400">
              <li><a href="#" className="hover:text-primary">Terms of Service</a></li>
              <li><a href="#" className="hover:text-primary">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary">Cookie Policy</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-bold text-gray-900 dark:text-white mb-6">Newsletter</h4>
            <p className="text-gray-500 dark:text-slate-400 mb-4">Subscribe for the latest offers.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="flex-1 bg-gray-100 dark:bg-slate-800 border-none rounded-xl px-4 py-2 text-sm dark:text-white focus:ring-1 focus:ring-primary"
              />
              <button className="bg-primary text-white p-2 rounded-xl">
                <FiTwitter />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-100 dark:border-slate-800 text-center text-gray-500 dark:text-slate-500 text-sm">
          © 2026 FoodieX. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
