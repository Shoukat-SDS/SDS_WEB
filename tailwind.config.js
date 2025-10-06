/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#4A6CF7',
        dark: '#1D2144', // Dark background
        black: '#090E34', // Deep black
        'body-color': '#959CB1', // Gray text
        yellow: '#FBB040', // Accent yellow
        'dark-bg': '#242B51', // Dark mode bg
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Google font Inter
      },
      boxShadow: {
        signUp: '0px 5px 10px rgba(4, 10, 34, 0.2)', // Custom shadow
        one: '0px 2px 3px rgba(7, 7, 77, 0.05)', // Another shadow
        lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)', // Default lg shadow extend
      },
      screens: {
        // Default breakpoints hi kaafi hain, but agar custom chahiye to yeh add karo
        '2xl': '1320px',
      },
      transitionProperty: {
        'top': 'top', // Custom transition for menus
      },
    },
  },
  plugins: [
    // Agar animate.css integrate kar rahe ho to plugin add karo, lekin yeh optional hai
    // require('tailwindcss-animate'),
  ],
}