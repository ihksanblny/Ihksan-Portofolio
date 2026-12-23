/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Figtree"', 'sans-serif'],
        figtree: ['"Figtree"', 'sans-serif'],
        archivo: ['"Archivo"', 'sans-serif'],
      },
      colors: {
        space: '#07090F',
        surface: '#0F131C',
        cream: '#F5F4EE',
        gold: '#E6B94C',
        cyan: '#5EEAD4',
        muted: '#9AA3B2',
        cocoa: '#18191B',
      },
      transitionTimingFunction: {
        tour: 'cubic-bezier(.2,.7,.2,1)',
      },
    },
  },
  plugins: [],
};
