/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      colors: {
        cream: '#FAF9F6',
        charcoal: '#1A1A1A',
        slategray: '#5A5A5A',
        gold: {
          DEFAULT: '#C6922B',
          dark: '#A67A20',
          light: '#E4BE6E',
        },
      },
      letterSpacing: {
        widest2: '0.2em',
      },
    },
  },
  plugins: [],
};
