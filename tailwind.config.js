/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "sans-serif"],
      },
      colors: {
        brand: {
          navy: "#0E1A35",
          dark: "#0A1329",
          red: "#D11D27",
          redHover: "#B3151E",
          surface: "#F4F6F9",
        },
      },
      boxShadow: {
        navbar: "0 10px 35px -5px rgba(10, 19, 41, 0.28)",
        card: "0 25px 60px -15px rgba(0, 0, 0, 0.45)",
      },
    },
  },
  plugins: [],
};