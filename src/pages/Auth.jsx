import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiMail, FiLock, FiUser, FiEye, FiEyeOff, FiArrowLeft } from 'react-icons/fi';
import Logo from '../components/common/Logo';
const Auth = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});

  const validate = () => {
    let newErrors = {};
    if (!isLogin && !formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      console.log("Form submitted:", formData);
      alert(isLogin ? "Logged in successfully!" : "Account created successfully!");
      navigate('/');
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-950 flex items-center justify-center p-4 sm:p-6 lg:p-8 animate-fade-in">
      <button 
        onClick={() => navigate(-1)}
        className="absolute top-6 left-6 p-3 bg-white dark:bg-slate-900 rounded-2xl shadow-lg text-gray-600 dark:text-slate-400 hover:text-primary transition-all"
      >
        <FiArrowLeft size={24} />
      </button>

      <div className="max-w-md w-full bg-white dark:bg-slate-900 rounded-[3rem] shadow-2xl border border-gray-100 dark:border-slate-800 overflow-hidden">
        <div className="p-8 sm:p-10">
          <div className="flex justify-center mb-10">
            <Logo />
          </div>

          <div className="text-center mb-10">
            <h2 className="text-3xl font-black text-gray-900 dark:text-white font-display">
              {isLogin ? 'Welcome Back!' : 'Join FoodieX'}
            </h2>
            <p className="text-sm text-gray-500 dark:text-slate-400 mt-2 font-medium">
              {isLogin ? 'Please enter your details to login' : 'Create an account to start ordering'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {!isLogin && (
              <div className="space-y-1">
                <div className="relative">
                  <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input 
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full pl-12 pr-4 py-4 bg-gray-50 dark:bg-slate-800 border-2 rounded-2xl text-sm font-bold focus:ring-0 outline-none transition-all dark:text-white ${
                      errors.name ? 'border-rose-500' : 'border-transparent focus:border-primary'
                    }`}
                  />
                </div>
                {errors.name && <p className="text-[10px] text-rose-500 font-black uppercase px-2">{errors.name}</p>}
              </div>
            )}
            <div className="space-y-1">
              <div className="relative">
                <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full pl-12 pr-4 py-4 bg-gray-50 dark:bg-slate-800 border-2 rounded-2xl text-sm font-bold focus:ring-0 outline-none transition-all dark:text-white ${
                    errors.email ? 'border-rose-500' : 'border-transparent focus:border-primary'
                  }`}
                />
              </div>
              {errors.email && <p className="text-[10px] text-rose-500 font-black uppercase px-2">{errors.email}</p>}
            </div>

            <div className="space-y-1">
              <div className="relative">
                <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                  className={`w-full pl-12 pr-12 py-4 bg-gray-50 dark:bg-slate-800 border-2 rounded-2xl text-sm font-bold focus:ring-0 outline-none transition-all dark:text-white ${
                    errors.password ? 'border-rose-500' : 'border-transparent focus:border-primary'
                  }`}
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary transition-colors"
                >
                  {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                </button>
              </div>
              {errors.password && <p className="text-[10px] text-rose-500 font-black uppercase px-2">{errors.password}</p>}
            </div>

            {isLogin && (
              <div className="text-right">
                <button type="button" className="text-xs font-black text-primary hover:underline">Forgot Password?</button>
              </div>
            )}

            <button 
              type="submit"
              className="w-full bg-primary text-white py-4 rounded-2xl font-black text-base shadow-xl shadow-primary/30 hover:bg-primary-hover active:scale-[0.98] transition-all mt-4"
            >
              {isLogin ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          <div className="mt-10 text-center">
            <p className="text-sm text-gray-500 dark:text-slate-500 font-bold">
              {isLogin ? "Don't have an account?" : "Already have an account?"}
              <button 
                onClick={() => { setIsLogin(!isLogin); setErrors({}); }}
                className="ml-2 text-primary font-black hover:underline"
              >
                {isLogin ? 'Register Now' : 'Login Here'}
              </button>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Auth;
