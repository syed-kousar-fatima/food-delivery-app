/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#FF6800",
          hover: "#E55D00",
          light: "#FFF0E5",
        },
        secondary: "#FF9E2C",
        background: {
          light: "#F3F4F6",
          dark: "#020617",
        },
        surface: {
          light: "#FFFFFF",
          dark: "#0F172A",
        },
        accent: "#FBBF24",
        success: "#10B981",
        error: "#F43F5E",
        darkBorder: "#1E293B",
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Poppins', 'sans-serif'],
      },
      screens: {
        'xs': '320px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1440px',
      },
      animation: {
        'bounce-slow': 'bounce 3s infinite',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'slide-up': 'slideUp 0.4s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(100%)' },
          '100%': { transform: 'translateY(0)' },
        }
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
        '6xl': '3rem',
      },
      boxShadow: {
        'primary-glow': '0 10px 15px -3px rgba(255, 104, 0, 0.2), 0 4px 6px -2px rgba(255, 104, 0, 0.1)',
      }
    },
  },
  plugins: [],
};
