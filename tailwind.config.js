/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['index.html'],
  theme: {
    container: {
      center: true,
      padding: '16px',
    },
    extend: {
      colors: {
        primary: '#14532d',
        secondary: '#0f172a',
        dark: '#020617',
        orange: '#d97706',
        blue: '#3b82f6',
        darkred: '#4c0519',
      },
      screens: {
        '2xl': '1320px',
      },
    },
  },
  plugins: [],
}
