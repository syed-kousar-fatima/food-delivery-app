import React from 'react';
import { FiCheck, FiClock, FiPhone, FiMessageCircle, FiMapPin } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

const OrderTracking = () => {
  const navigate = useNavigate();

  const steps = [
    { title: 'Order Confirmed', time: '10:30 AM', completed: true, active: false },
    { title: 'Preparing Food', time: '10:32 AM', completed: true, active: false },
    { title: 'On the Way', time: '10:45 AM', completed: false, active: true },
    { title: 'Delivered', time: '--:--', completed: false, active: false },
  ];

  return (
    <div className="max-w-5xl mx-auto py-8 sm:py-12 animate-fade-in">
      <div className="flex flex-col lg:flex-row gap-10">
        
        {/* Left Side: Status & Timeline */}
        <div className="flex-1 space-y-8">
          <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-gray-100 dark:border-slate-800 shadow-sm">
            <div className="flex justify-between items-start mb-10">
              <div>
                <h1 className="text-3xl font-black text-gray-900 dark:text-white mb-2">Order Tracking</h1>
                <p className="text-primary font-bold">Order ID: #FDX12345678</p>
              </div>
              <div className="bg-orange-50 dark:bg-orange-500/10 p-4 rounded-2xl text-center">
                <FiClock className="text-primary mx-auto mb-1" size={20} />
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Est. Arrival</p>
                <p className="text-lg font-black text-primary">30-35 min</p>
              </div>
            </div>

            {/* Timeline */}
            <div className="space-y-8 relative">
              <div className="absolute left-[15px] top-2 bottom-2 w-0.5 bg-gray-100 dark:bg-slate-800" />
              {steps.map((step, index) => (
                <div key={index} className="flex items-center gap-6 relative z-10">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center border-4 border-white dark:border-slate-900 shadow-sm ${
                    step.completed ? 'bg-emerald-500 text-white' : 
                    step.active ? 'bg-primary text-white animate-pulse' : 'bg-gray-200 dark:bg-slate-800 text-transparent'
                  }`}>
                    {step.completed && <FiCheck size={16} />}
                  </div>
                  <div className="flex-1 flex justify-between items-center">
                    <p className={`font-bold ${step.active ? 'text-primary' : 'text-gray-900 dark:text-white'} ${!step.completed && !step.active && 'opacity-40'}`}>
                      {step.title}
                    </p>
                    <p className="text-xs font-bold text-gray-400">{step.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Rider Details */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-[2rem] border border-gray-100 dark:border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img 
                src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=100" 
                className="w-14 h-14 rounded-2xl object-cover"
                alt="Rider"
              />
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Your Rider</p>
                <p className="font-black text-gray-900 dark:text-white">Mike Delivery</p>
              </div>
            </div>
            <div className="flex gap-3">
              <button className="p-3 bg-gray-100 dark:bg-slate-800 rounded-xl text-gray-600 dark:text-slate-400 hover:text-primary transition-all">
                <FiMessageCircle size={20} />
              </button>
              <button className="p-3 bg-emerald-500 rounded-xl text-white hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20">
                <FiPhone size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: Map Mockup */}
        <div className="flex-1 min-h-[400px] lg:min-h-full bg-gray-200 dark:bg-slate-800 rounded-[2.5rem] overflow-hidden relative border border-gray-100 dark:border-slate-800">
          {/* Mock Map UI */}
          <div className="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/light-v10/static/80.324,12.971,13/1000x1000?access_token=mock')] bg-cover bg-center opacity-60 dark:invert dark:opacity-40" />
          
          {/* Map Overlays */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="relative">
              <div className="w-12 h-12 bg-primary/20 rounded-full animate-ping absolute -top-2 -left-2" />
              <div className="bg-primary p-3 rounded-full shadow-2xl relative z-10 border-4 border-white">
                <FiMapPin className="text-white" size={24} />
              </div>
            </div>
          </div>

          <div className="absolute bottom-8 left-8 right-8 space-y-4">
            <button 
              onClick={() => navigate('/')}
              className="w-full bg-white dark:bg-slate-900 text-gray-900 dark:text-white py-4 rounded-2xl font-black shadow-xl hover:bg-gray-50 transition-all border border-gray-100 dark:border-slate-800"
            >
              Back to Home
            </button>
            <button className="w-full bg-rose-500/10 text-rose-500 py-4 rounded-2xl font-black hover:bg-rose-500 hover:text-white transition-all">
              Cancel Order
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default OrderTracking;
