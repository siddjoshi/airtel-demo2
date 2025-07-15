/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'airtel-red': '#E31E24',
        'airtel-dark': '#333333',
      }
    },
  },
  plugins: [],
}
