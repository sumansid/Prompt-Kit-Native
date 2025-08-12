/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./App.{js,ts,tsx}', './components/**/*.{js,ts,tsx}'],

  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      keyframes: {
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        shimmer: 'shimmer 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
  animation: {
    'background-shine': 'background-shine 2s linear infinite',
  },
  keyframes: {
    'background-shine': {
      from: {
        backgroundPosition: '0 0',
      },
      to: {
        backgroundPosition: '-200% 0',
      },
    },
  },
};
