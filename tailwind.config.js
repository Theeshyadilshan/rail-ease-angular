/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
    './components/**/*.{html,ts}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#800000', // Replace with your primary color hex code
        secondary:'#6b7280'
        // Add more global colors as needed
      },
    },
  },
  plugins: [],
}

