import React from 'react';
import { FiCheckCircle, FiArrowRight } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

const OrderConfirmation = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6">
      <div className="w-32 h-32 bg-emerald-100 dark:bg-emerald-500/10 rounded-full flex items-center justify-center mb-8 animate-bounce-slow">
        <FiCheckCircle size={64} className="text-emerald-500" />
      </div>
      
      <h1 className="text-4xl sm:text-5xl font-black text-gray-900 dark:text-white mb-4">
        Yay! Order Confirmed
      </h1>
      <p className="text-gray-500 dark:text-slate-400 text-lg mb-10 max-w-md">
        Your order #FDX12345678 has been placed successfully. We'll notify you when it's on the way!
      </p>

      <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
        <button 
          onClick={() => navigate('/track')}
          className="flex-1 bg-primary text-white py-4 rounded-2xl font-bold shadow-lg shadow-primary/30 hover:bg-primary-hover transition-all flex items-center justify-center gap-2"
        >
          Track Order <FiArrowRight />
        </button>
        <button 
          onClick={() => navigate('/')}
          className="flex-1 bg-gray-100 dark:bg-slate-800 text-gray-900 dark:text-white py-4 rounded-2xl font-bold hover:bg-gray-200 dark:hover:bg-slate-700 transition-all"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default OrderConfirmation;
