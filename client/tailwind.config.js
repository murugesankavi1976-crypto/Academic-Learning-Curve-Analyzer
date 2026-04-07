/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef8ff",
          100: "#d8ecff",
          200: "#b8ddff",
          300: "#8bc8ff",
          400: "#53a9ff",
          500: "#2c86f5",
          600: "#1768d9",
          700: "#1453b0",
          800: "#16498f",
          900: "#183f76"
        }
      },
      boxShadow: {
        soft: "0 8px 30px rgba(11, 38, 64, 0.12)"
      },
      backgroundImage: {
        grid:
          "linear-gradient(to right, rgba(25,40,65,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(25,40,65,0.08) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};
