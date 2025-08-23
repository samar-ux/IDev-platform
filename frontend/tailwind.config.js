/****************** Tailwind CSS Configuration ******************/
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef2ff',
          100: '#e0e7ff',
          500: '#6366f1',
          600: '#5458e0',
          700: '#4f46e5'
        },
      },
      boxShadow: {
        glow: '0 0 40px 0 rgba(99, 102, 241, 0.25)'
      },
    },
  },
  plugins: [],
}