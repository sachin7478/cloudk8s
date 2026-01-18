// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Sora', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: {
          light: '#2196f3', // Light blue
          DEFAULT: '#1976d2', // Deep blue
          dark: '#0d47a1', // Darker blue
        },
      },
      backgroundImage: {
        'blue-gradient': 'linear-gradient(90deg, #1976d2 0%, #2196f3 100%)',
      },
    },
  },
  plugins: [],
}