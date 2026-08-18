import React, { useState, useEffect } from 'react';
import { 
  FiCheck, 
  FiClock, 
  FiPhone, 
  FiMessageCircle, 
  FiMapPin, 
  FiArrowLeft, 
  FiHome, 
  FiAlertCircle,
  FiX 
} from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

const OrderTracking = () => {
  const navigate = useNavigate();
  const [isCancelled, setIsCancelled] = useState(false);

  const [orderTime] = useState(() => {
    const savedTime = localStorage.getItem('orderPlacementTime');
   
    return savedTime ? new Date(savedTime) : new Date(); 
  });

  const steps = [
    { label: 'Order Confirmed', time: '11:30 PM', done: true, active: false },
    { label: 'Preparing Food', time: '11:35 PM', done: true, active: false },
    { label: 'On the Way', time: '11:45 PM', done: false, active: true },
    { label: 'Delivered', time: '12:05 AM', done: false, active: false },
  ];

  const handleCancelOrder = () => {
    const currentTime = new Date();
    const diffInMinutes = Math.floor((currentTime - orderTime) / 60000);

    if (diffInMinutes <= 15) {
      setIsCancelled(true);
      alert("Order Cancelled Successfully. Your refund will be processed shortly.");
      localStorage.removeItem('orderPlacementTime');
    } else {
      alert("Cannot cancel order. It has been more than 15 minutes since placement and your food is already being prepared.");
    }
  };

  if (isCancelled) {
    return (
      <div className="pt-32 pb-24 max-w-3xl mx-auto px-4 text-center animate-fade-in">
        <div className="w-20 h-20 bg-rose-100 dark:bg-rose-500/10 rounded-full flex items-center justify-center mb-6 mx-auto">
          <FiX className="text-rose-500" size={40} />
        </div>
        <h1 className="text-3xl font-black text-gray-900 dark:text-white font-display mb-4">Order Cancelled</h1>
        <p className="text-gray-500 dark:text-slate-400 font-bold mb-10">We've processed your request. Hope to serve you again soon!</p>
        <button 
          onClick={() => navigate('/')} 
          className="bg-primary text-white px-10 py-4 rounded-2xl font-black shadow-lg shadow-primary/20 hover:bg-primary-hover transition-all active:scale-95"
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="pt-24 lg:pt-32 pb-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in">
      
      <div className="flex items-center justify-between mb-10">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate(-1)}
            className="p-2.5 bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 text-gray-600 dark:text-slate-400 hover:text-primary transition-all shadow-sm"
          >
            <FiArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white font-display">Track Order</h1>
            <p className="text-[10px] font-black text-primary uppercase tracking-widest">ID: #FDX92837465</p>
          </div>
        </div>
        
        <div className="hidden sm:flex items-center gap-3 bg-orange-50 dark:bg-orange-500/10 px-5 py-3 rounded-2xl border border-orange-100 dark:border-orange-500/20">
          <FiClock className="text-primary" size={20} />
          <div className="flex flex-col">
            <span className="text-[10px] font-black text-gray-400 uppercase leading-none mb-1">Est. Arrival</span>
            <span className="text-sm font-black text-gray-900 dark:text-white leading-none">15-20 Mins</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        <div className="lg:col-span-5 space-y-6 flex flex-col">
          
          <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-gray-100 dark:border-slate-800 shadow-sm flex-1">
            <h3 className="text-lg font-black text-gray-900 dark:text-white font-display mb-10 uppercase tracking-tight">Delivery Status</h3>
            <div className="space-y-10 relative">
          
              <div className="absolute left-[15px] top-2 bottom-2 w-0.5 bg-gray-100 dark:bg-slate-800" />
              
              {steps.map((step, index) => (
                <div key={index} className={`flex items-center gap-6 relative z-10 ${!step.done && !step.active ? 'opacity-40' : ''}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center border-4 border-white dark:border-slate-900 shadow-sm transition-all duration-500 ${
                    step.done ? 'bg-emerald-500 text-white' : 
                    step.active ? 'bg-primary text-white animate-pulse scale-110' : 'bg-gray-200 dark:bg-slate-800 text-transparent'
                  }`}>
                    {step.done && <FiCheck size={16} />}
                  </div>
                  <div className="flex-1 flex justify-between items-center">
                    <p className={`text-sm sm:text-base font-bold transition-colors ${step.active ? 'text-primary' : 'text-gray-900 dark:text-white'}`}>
                      {step.label}
                    </p>
                    <p className="text-xs font-black text-gray-400 dark:text-slate-500">
                      {step.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 p-6 rounded-[2rem] border border-gray-100 dark:border-slate-800 shadow-sm flex items-center justify-between group">
            <div className="flex items-center gap-4">
              <div className="relative">
                <img src="https://i.pravatar.cc/100?img=12" className="w-14 h-14 rounded-2xl object-cover border-2 border-primary/20" alt="Rider" />
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 border-2 border-white dark:border-slate-900 rounded-full" />
              </div>
              <div>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-0.5">Your Delivery Partner</p>
                <p className="font-black text-gray-900 dark:text-white text-lg">Mike Johnson</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="p-3.5 bg-gray-50 dark:bg-slate-800 rounded-xl text-primary hover:bg-primary hover:text-white transition-all active:scale-90">
                <FiMessageCircle size={20} />
              </button>
              <button className="p-3.5 bg-emerald-500 rounded-xl text-white shadow-lg shadow-emerald-500/20 hover:bg-emerald-600 transition-all active:scale-90">
                <FiPhone size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 min-h-[450px] bg-gray-100 dark:bg-slate-800 rounded-[3rem] overflow-hidden relative border border-gray-100 dark:border-slate-800">
          <div className="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/light-v10/static/80.324,12.971,13/1000x1000?access_token=mock')] bg-cover opacity-60 dark:invert dark:opacity-30 mix-blend-multiply" />
          
          <div className="absolute inset-0 p-8 pointer-events-none">
            <div className="absolute bottom-1/3 left-1/3">
              <div className="relative">
                <div className="w-12 h-12 bg-primary/20 rounded-full animate-ping absolute -top-2 -left-2" />
                <div className="bg-primary p-3 rounded-2xl shadow-2xl relative z-10 border-4 border-white dark:border-slate-900">
                  <FiMapPin className="text-white" size={24} />
                </div>
              </div>
            </div>
          </div>

          <div className="absolute bottom-8 left-8 right-8 space-y-4">
            <button 
              onClick={() => navigate('/')} 
              className="w-full bg-white dark:bg-slate-900 text-gray-900 dark:text-white py-5 rounded-[1.5rem] font-black text-sm shadow-2xl hover:bg-gray-50 dark:hover:bg-slate-800 transition-all border border-gray-100 dark:border-slate-700 flex items-center justify-center gap-3 active:scale-[0.98]"
            >
              <FiHome size={18} /> Back to Home
            </button>
            
            <button 
              onClick={handleCancelOrder}
              className="w-full bg-rose-500/10 text-rose-500 py-4 rounded-[1.5rem] font-black text-xs uppercase tracking-widest hover:bg-rose-500 hover:text-white transition-all active:scale-[0.98] border border-rose-500/20"
            >
              Cancel Order
            </button>
            
            <p className="text-[10px] text-center text-gray-400 font-bold uppercase">
              <FiAlertCircle className="inline mr-1" /> Cancellation only allowed within 15 mins
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderTracking;
