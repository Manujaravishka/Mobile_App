/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./App.{js,ts,tsx}', './src/**/*.{js,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        premium: {
          bg: '#0B0B0C',
          surface: '#151517',
          surfaceSecondary: '#1D1D20',
          border: '#2A2A2F',
          text: '#F7F4EE',
          textSecondary: '#A3A3A8',
          gold: '#D4A72C',
          cream: '#F3E6C6',
        },
      },
      fontFamily: {
        sans: ['Inter', 'System'],
      },
      borderRadius: {
        '2xl': '18px',
        '3xl': '24px',
      },
    },
  },
  plugins: [],
};
