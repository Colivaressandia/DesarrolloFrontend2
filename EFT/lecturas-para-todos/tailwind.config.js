/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#effaf6',
          100: '#d7f3e8',
          200: '#b1e6d3',
          300: '#7fd2b8',
          400: '#4bb899',
          500: '#289c80',
          600: '#1b7c67',
          700: '#186354',
          800: '#164f44',
          900: '#144239',
        },
      },
      fontFamily: {
        serif: ['Georgia', 'Cambria', '"Times New Roman"', 'serif'],
      },
    },
  },
  plugins: [],
};
