/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./index.html', './app.js', './data.js'],
  theme: {
    extend: {
      colors: {
        sybg: '#060913',
        sycard: '#0b1120',
        sycyan: '#00d2ff'
      }
    }
  },
  plugins: []
};
