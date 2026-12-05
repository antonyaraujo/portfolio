/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#86adff',
        secondary: '#3268ef',
        background: '#08090c',
        'light-background': '#111927',
        text: '#f3f5fa',
        accent: '#3268ef',
      },
      fontFamily: {
        sans: ['Inter', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      keyframes: {
        flicker: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.5 },
        },
      },
      animation: {
        flicker: 'flicker 1.5s infinite',
      },
    },
  },
  plugins: [],
};
