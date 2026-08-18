import React from 'react';
import { Link } from 'react-router-dom';

const Logo = ({ className = "" }) => {
  return (
    <Link to="/" className={`flex items-center gap-3 group shrink-0 ${className}`}>
   
      <div className="bg-primary p-2 sm:p-2.5 rounded-[1rem] sm:rounded-[1.2rem] shadow-lg shadow-primary/20 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="sm:w-7 sm:h-7"
        >
          <path d="M18 20V10" />
          <path d="M15 2v11a3 3 0 0 0 6 0V2" />
          <path d="M18 2v3" />
          <path d="M8 15V20" />
          <path d="M9 11c0-3.87-1.34-7-4-7S2 10.13 2 14c0 1.66.89 3 2 3s2-1.34 2-3" />
        </svg>
      </div>
      <div className="flex flex-col">
        <h1 className="text-xl sm:text-2xl font-black font-display text-gray-900 dark:text-white leading-none tracking-tight">
          Foodie<span className="text-primary">X</span>
        </h1>
        <p className="text-[8px] sm:text-[10px] font-bold text-gray-400 dark:text-slate-500 mt-1 uppercase tracking-wider whitespace-nowrap">
     Order. Eat. Enjoy.
        </p>
      </div>
    </Link>
  );
};

export default Logo;
