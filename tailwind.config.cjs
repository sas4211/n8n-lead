/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          gold: {
            light: '#F5C542',
            DEFAULT: '#FFDF70',
            dark: '#C0C0C0',
          },
          zinc: {
            950: '#0A0A0A',
            900: 'rgba(255,255,255,0.04)',
            800: '#27272a',
          },
          borderGlow: 'rgba(245,197,66,0.25)',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
      boxShadow: {
        'gold-glow': '0 0 15px -3px rgba(212, 175, 55, 0.3)',
      },
    },
  },
  plugins: [
    require('tailwind-scrollbar-hide'),
  ],
};
