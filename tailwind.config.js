/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        mint: {
          50: '#f0fdf4',
          100: '#dcfce7',
          500: '#22c55e',
          800: '#166534',
          950: '#052e16'
        }
      }
    },
  },
  plugins: [],
}