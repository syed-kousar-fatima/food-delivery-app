
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: 'class', 
  theme: {
    extend: {
      fontFamily: {
        heading: ['"Cormorant Garamond"', 'serif'],
        paragraph: ['Manrope', 'sans-serif'],
        body: ['Cinzel', 'serif'],
      },
      colors: {
        royalGold: '#D4AF37',
        royalCream: '#FDFBF7',
        royalDark: '#0A0A0A',
        royalBlack: '#121212',
      },
      screens: {
        'mobile': '320px',
        'tablet': '768px',
        'laptop': '1024px',
        'desktop': '1440px',
      },
    },
  },
  plugins: [],
}
