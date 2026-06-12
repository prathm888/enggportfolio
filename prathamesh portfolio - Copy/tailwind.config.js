/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ["'Instrument Serif'", 'serif'],
        body:    ["'Inter'", 'sans-serif'],
        serif:   ['"Instrument Serif"', 'serif'],
      },
      colors: {
        primary: '#DEDBC8',
      },
      keyframes: {
        'fade-rise': {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-rise':   'fade-rise 0.8s ease-out both',
        'fade-rise-1': 'fade-rise 0.8s ease-out 0.2s both',
        'fade-rise-2': 'fade-rise 0.8s ease-out 0.4s both',
        'fade-rise-3': 'fade-rise 0.8s ease-out 0.6s both',
      },
    },
  },
  plugins: [],
};
