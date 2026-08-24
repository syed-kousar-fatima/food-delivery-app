import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Calendar, Users, Clock, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    eventType: '',
    eventDate: '',
    guestCount: '',
    eventTime: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const eventTypes = [
    "Wedding", "Engagement", "Corporate Event", 
    "Birthday Party", "Baby Shower", "Private Dining", 
    "Live Station", "Outdoor & BBQ"
  ];

  const validate = () => {
    let newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.match(/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/)) newErrors.email = "Valid email is required";
    if (!formData.eventType) newErrors.eventType = "Please select an event type";
    if (!formData.eventDate) newErrors.eventDate = "Date is required";
    if (!formData.eventTime) newErrors.eventTime = "Time is required";
    if (!formData.guestCount || formData.guestCount <= 0) newErrors.guestCount = "Valid guest count is required";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitted(true);
      setTimeout(() => setIsSubmitted(false), 5000);
      setFormData({ name: '', email: '', eventType: '', eventDate: '', guestCount: '', eventTime: '', message: '' });
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: null });
  };

  return (
    <section id="contact" className="py-24 px-6 bg-zinc-50 dark:bg-royalBlack transition-colors duration-500">
      <div className="max-w-[1440px] mx-auto grid laptop:grid-cols-2 gap-20">
        
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <h2 className="text-royalGold text-sm font-bold tracking-[0.4em] mb-4 uppercase">Inquiry</h2>
          <h3 className="text-5xl font-heading mb-10 text-royalDark dark:text-royalCream">Plan Your Royal Event</h3>
          <p className="text-zinc-500 dark:text-zinc-400 font-paragraph mb-12 text-lg text-justify">
            Ready to experience the finest catering? Contact us for a personalized tasting session and custom quote. Our team ensures every detail is handled with royal precision.
          </p>
          
          <div className="space-y-8">
            <div className="flex items-center gap-6">
              <div className="w-14 h-14 rounded-full bg-royalGold/10 flex items-center justify-center text-royalGold"><Phone size={24} /></div>
              <div><p className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase">Call Us</p><p className="text-xl font-bold text-royalDark dark:text-royalCream">+91 98765 43210</p></div>
            </div>
            <div className="flex items-center gap-6">
              <div className="w-14 h-14 rounded-full bg-royalGold/10 flex items-center justify-center text-royalGold"><Mail size={24} /></div>
              <div><p className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase">Email</p><p className="text-xl font-bold text-royalDark dark:text-royalCream">concierge@royalplatters.in</p></div>
            </div>
            <div className="flex items-center gap-6">
              <div className="w-14 h-14 rounded-full bg-royalGold/10 flex items-center justify-center text-royalGold"><MapPin size={24} /></div>
              <div><p className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase">Location</p><p className="text-xl font-bold text-royalDark dark:text-royalCream">Royal Estate, New Delhi, India</p></div>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }} 
          whileInView={{ opacity: 1, x: 0 }} 
          viewport={{ once: true }}
          className="bg-white dark:bg-royalDark p-8 tablet:p-12 border border-royalGold/20 shadow-2xl rounded-[2rem] md:rounded-[3rem] relative"
        >
          {isSubmitted ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-20">
              <CheckCircle size={64} className="text-green-500 mb-6" />
              <h4 className="text-3xl font-heading font-bold mb-2">Inquiry Sent!</h4>
              <p className="text-zinc-500">Our concierge will contact you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid tablet:grid-cols-2 gap-6">
                <div className="relative">
                  <input name="name" type="text" value={formData.name} onChange={handleChange} placeholder="YOUR NAME" className={`w-full bg-transparent border-b ${errors.name ? 'border-red-500' : 'border-royalGold/30'} p-4 outline-none focus:border-royalGold font-bold text-[10px] tracking-widest uppercase transition-colors`} />
                  {errors.name && <span className="text-[8px] text-red-500 absolute bottom-0 left-4">{errors.name}</span>}
                </div>
                <div className="relative">
                  <input name="email" type="email" value={formData.email} onChange={handleChange} placeholder="EMAIL ADDRESS" className={`w-full bg-transparent border-b ${errors.email ? 'border-red-500' : 'border-royalGold/30'} p-4 outline-none focus:border-royalGold font-bold text-[10px] tracking-widest uppercase transition-colors`} />
                  {errors.email && <span className="text-[8px] text-red-500 absolute bottom-0 left-4">{errors.email}</span>}
                </div>
              </div>

              <div className="grid tablet:grid-cols-2 gap-6">
                <div className="relative">
                  <select name="eventType" value={formData.eventType} onChange={handleChange} className={`w-full bg-transparent border-b ${errors.eventType ? 'border-red-500' : 'border-royalGold/30'} p-4 outline-none focus:border-royalGold font-bold text-[10px] tracking-widest uppercase transition-colors appearance-none`}>
                    <option value="" className="dark:bg-royalDark text-zinc-400">SELECT EVENT TYPE</option>
                    {eventTypes.map(type => <option key={type} value={type} className="dark:bg-royalDark text-royalDark dark:text-royalCream">{type.toUpperCase()}</option>)}
                  </select>
                  {errors.eventType && <span className="text-[8px] text-red-500 absolute bottom-0 left-4">{errors.eventType}</span>}
                </div>
                <div className="relative flex items-center">
                  <Calendar size={14} className="absolute left-0 text-royalGold" />
                  <input name="eventDate" type="date" value={formData.eventDate} onChange={handleChange} className={`w-full bg-transparent border-b ${errors.eventDate ? 'border-red-500' : 'border-royalGold/30'} p-4 pl-8 outline-none focus:border-royalGold font-bold text-[10px] tracking-widest uppercase transition-colors`} />
                  {errors.eventDate && <span className="text-[8px] text-red-500 absolute bottom-0 left-8">{errors.eventDate}</span>}
                </div>
              </div>

              <div className="grid tablet:grid-cols-2 gap-6">
                <div className="relative flex items-center">
                  <Users size={14} className="absolute left-0 text-royalGold" />
                  <input name="guestCount" type="number" value={formData.guestCount} onChange={handleChange} placeholder="ESTIMATED GUESTS" className={`w-full bg-transparent border-b ${errors.guestCount ? 'border-red-500' : 'border-royalGold/30'} p-4 pl-8 outline-none focus:border-royalGold font-bold text-[10px] tracking-widest uppercase transition-colors`} />
                  {errors.guestCount && <span className="text-[8px] text-red-500 absolute bottom-0 left-8">{errors.guestCount}</span>}
                </div>
                <div className="relative flex items-center">
                  <Clock size={14} className="absolute left-0 text-royalGold" />
                  <input name="eventTime" type="time" value={formData.eventTime} onChange={handleChange} className={`w-full bg-transparent border-b ${errors.eventTime ? 'border-red-500' : 'border-royalGold/30'} p-4 pl-8 outline-none focus:border-royalGold font-bold text-[10px] tracking-widest uppercase transition-colors`} />
                  {errors.eventTime && <span className="text-[8px] text-red-500 absolute bottom-0 left-8">{errors.eventTime}</span>}
                </div>
              </div>

              <textarea name="message" value={formData.message} onChange={handleChange} placeholder="ADDITIONAL EVENT DETAILS & SPECIAL REQUESTS" rows="3" className="w-full bg-transparent border-b border-royalGold/30 p-4 outline-none focus:border-royalGold font-bold text-[10px] tracking-widest uppercase transition-colors"></textarea>
              
              <button type="submit" className="w-full bg-royalGold text-white py-5 font-bold tracking-[0.3em] rounded-full hover:bg-royalDark dark:hover:bg-royalCream dark:hover:text-royalDark transition-all shadow-xl shadow-royalGold/20 active:scale-[0.98]">
                SEND INQUIRY
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
