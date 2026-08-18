import React, { useState, useEffect } from 'react';
import { FiStar, FiHeart, FiArrowLeft, FiMinus, FiPlus, FiHome, FiShoppingBag } from 'react-icons/fi';
import { useNavigate, useParams } from 'react-router-dom';
import Badge from '../ui/Badge';
import { menuItems } from '../../data/mockData';
import { useCart } from '../../context/CartContext';

/**
 * FoodDetails Page Component
 * Formatted as a full-page layout (not a modal).
 * Features:
 * - Size-based dynamic pricing
 * - Indian Rupee (₹) currency
 * - Quantity controls
 * - Responsive split-screen design
 */
const FoodDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { addToCart } = useCart();
  
  // State management
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('Medium');
  const [isFavorite, setIsFavorite] = useState(false);

  // Find item from mockData
  const item = menuItems.find(m => String(m.id) === String(id)) || {
    name: "Margherita Pizza",
    price: 399,
    rating: 4.6,
    reviews: 320,
    isVeg: true,
    description: "Classic delight with 100% real mozzarella cheese, fresh tomatoes, and basil. Prepared fresh in our traditional wood-fired ovens with premium ingredients.",
    image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=1200"
  };

  // Pricing Logic based on Size
  const getSizeAdjustedPrice = () => {
    switch (selectedSize) {
      case 'Small': return item.price - 50;
      case 'Large': return item.price + 100;
      default: return item.price; // Medium is base
    }
  };

  const currentUnitPrice = getSizeAdjustedPrice();
  const totalPrice = (currentUnitPrice * quantity).toFixed(2);

  const handleQuantityChange = (delta) => {
    setQuantity(prev => Math.max(1, prev + delta));
  };

  const handleAddToCart = () => {
    addToCart({
      ...item,
      price: currentUnitPrice,
      quantity: quantity,
      size: selectedSize
    });
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 animate-fade-in">
      {/* --- PAGE CONTENT --- */}
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row min-h-screen">
        
        {/* --- LEFT SECTION: LARGE PRODUCT IMAGE --- */}
        <div className="relative w-full lg:w-3/5 h-[50vh] lg:h-screen lg:sticky lg:top-0">
          <img 
            src={item.image} 
            alt={item.name} 
            className="w-full h-full object-cover"
          />
          
          {/* Floating Navigation Actions */}
          <div className="absolute top-6 left-6 right-6 flex justify-between items-center">
            <div className="flex gap-4">
              <button 
                onClick={() => navigate(-1)}
                className="p-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl rounded-2xl shadow-xl hover:bg-primary hover:text-white transition-all text-gray-900 dark:text-white border border-white/20 active:scale-90"
              >
                <FiArrowLeft size={24} />
              </button>
              <button 
                onClick={() => navigate('/')}
                className="hidden sm:flex items-center gap-2 p-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl rounded-2xl shadow-xl hover:bg-primary hover:text-white transition-all text-gray-900 dark:text-white border border-white/20 font-bold active:scale-90"
              >
                <FiHome size={20} />
                <span>Go to Home</span>
              </button>
            </div>
            
            <button 
              onClick={() => setIsFavorite(!isFavorite)}
              className={`p-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl rounded-2xl shadow-xl hover:scale-110 transition-all border border-white/20 ${
                isFavorite ? 'text-rose-500' : 'text-gray-400'
              }`}
            >
              <FiHeart size={24} fill={isFavorite ? "currentColor" : "none"} />
            </button>
          </div>

          {/* Mobile Home Button (Only visible on smallest screens) */}
          <button 
            onClick={() => navigate('/')}
            className="sm:hidden absolute bottom-6 left-6 p-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl rounded-2xl shadow-xl text-gray-900 dark:text-white border border-white/20"
          >
            <FiHome size={24} />
          </button>
        </div>

        {/* --- RIGHT SECTION: PRODUCT DETAILS --- */}
        <div className="w-full lg:w-2/5 p-6 sm:p-10 lg:p-16 flex flex-col justify-center bg-white dark:bg-slate-950">
          
          <div className="max-w-md mx-auto w-full space-y-10">
            {/* 1. Brand & Title */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Badge type={item.isVeg ? 'veg' : 'nonveg'} label={item.isVeg ? 'Veg' : 'Non-Veg'} className="scale-110" />
                <span className="text-xs font-black text-primary uppercase tracking-[0.2em]">Best Seller</span>
              </div>
              
              <h1 className="text-4xl sm:text-6xl font-black text-gray-900 dark:text-white font-display leading-tight">
                {item.name}
              </h1>
              
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2 bg-orange-50 dark:bg-orange-500/10 px-3 py-1.5 rounded-xl border border-orange-100 dark:border-orange-500/20">
                  <FiStar className="text-yellow-400 fill-yellow-400" size={20} />
                  <span className="text-lg font-black text-gray-900 dark:text-white">{item.rating}</span>
                </div>
                <span className="text-gray-400 font-bold text-sm">({item.reviews} verified reviews)</span>
              </div>
            </div>

            {/* 2. Description */}
            <div className="space-y-2">
              <h3 className="text-xs font-black text-gray-400 dark:text-slate-500 uppercase tracking-widest">Description</h3>
              <p className="text-gray-600 dark:text-slate-300 text-lg leading-relaxed font-medium">
                {item.description}
              </p>
            </div>

            {/* 3. Size Customization */}
            <div className="space-y-6">
              <div className="flex justify-between items-end">
                <h3 className="text-xs font-black text-gray-400 dark:text-slate-500 uppercase tracking-[0.3em]">
                  Select Size
                </h3>
                <span className="text-sm font-bold text-primary">₹{currentUnitPrice} / unit</span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {['Small', 'Medium', 'Large'].map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-5 rounded-3xl font-black text-sm transition-all border-2 flex flex-col items-center gap-1 ${
                      selectedSize === size
                        ? 'bg-primary border-primary text-white shadow-2xl shadow-primary/30 scale-105'
                        : 'bg-gray-50 dark:bg-slate-900 border-gray-100 dark:border-slate-800 text-gray-500 dark:text-slate-400 hover:border-primary/40'
                    }`}
                  >
                    <span>{size}</span>
                    <span className="text-[10px] opacity-70 font-bold">
                      ₹ {size === 'Small' ? item.price - 50 : size === 'Large' ? item.price + 100 : item.price}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Quantity & Total */}
            <div className="space-y-6 pt-4">
              <h3 className="text-xs font-black text-gray-400 dark:text-slate-500 uppercase tracking-widest">Quantity</h3>
              <div className="flex items-center justify-between bg-gray-50 dark:bg-slate-900 rounded-[2.5rem] p-3 border border-gray-100 dark:border-slate-800 shadow-inner">
                <button 
                  onClick={() => handleQuantityChange(-1)}
                  className="w-14 h-14 flex items-center justify-center bg-white dark:bg-slate-800 rounded-2xl shadow-md text-primary hover:bg-primary hover:text-white transition-all active:scale-90 border border-gray-100 dark:border-slate-700"
                >
                  <FiMinus size={24} />
                </button>
                <span className="text-4xl font-black text-gray-900 dark:text-white font-display">
                  {quantity}
                </span>
                <button 
                  onClick={() => handleQuantityChange(1)}
                  className="w-14 h-14 flex items-center justify-center bg-white dark:bg-slate-800 rounded-2xl shadow-md text-primary hover:bg-primary hover:text-white transition-all active:scale-90 border border-gray-100 dark:border-slate-700"
                >
                  <FiPlus size={24} />
                </button>
              </div>
            </div>

            {/* 5. Add to Cart CTA */}
            <div className="pt-6">
              <button 
                onClick={handleAddToCart}
                className="w-full bg-primary text-white py-7 rounded-[2.5rem] font-black text-2xl shadow-2xl shadow-primary/40 hover:bg-primary-hover active:scale-[0.98] transition-all flex items-center justify-center gap-4 group"
              >
                <FiShoppingBag size={28} />
                <span>Add to Cart — ₹ {totalPrice}</span>
              </button>
              <p className="text-center text-[10px] text-gray-400 dark:text-slate-600 font-bold uppercase tracking-widest mt-6">
                Free Delivery • Secure Checkout • 100% Fresh
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default FoodDetails;
