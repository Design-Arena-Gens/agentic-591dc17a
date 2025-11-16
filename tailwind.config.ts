import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Playfair Display'", "serif"],
        body: ["'Inter'", "sans-serif"]
      },
      colors: {
        forest: {
          50: "#f2f8f4",
          100: "#dceee2",
          200: "#bae0c8",
          300: "#8dceaa",
          400: "#54b57f",
          500: "#359761",
          600: "#287549",
          700: "#215d3b",
          800: "#1c4a30",
          900: "#0f291a"
        }
      }
    }
  },
  plugins: []
};

export default config;
