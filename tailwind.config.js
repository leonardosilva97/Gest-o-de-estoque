/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Cores principais do sistema
        brand: {
          50: "#F2F8FF",
          100: "#E6F2FF", 
          200: "#CCE5FF",
          300: "#99CCFF",
          400: "#66B2FF",
          500: "#3399FF", // Azul principal
          600: "#0080FF",
          700: "#0066CC",
          800: "#004C99",
          900: "#003366",
        },
        gold: {
          50: "#FFFDF7",
          100: "#FFF9E6",
          200: "#FFF2CC",
          300: "#FFE699",
          400: "#FFD966",
          500: "#FFCC33", // Dourado principal
          600: "#E6B800",
          700: "#CC9900",
          800: "#B38600",
          900: "#996600",
        },
        green: {
          50: "#F0FDF4",
          100: "#DCFCE7",
          200: "#BBF7D0",
          300: "#86EFAC",
          400: "#4ADE80",
          500: "#22C55E", // Verde principal
          600: "#16A34A",
          700: "#15803D",
          800: "#166534",
          900: "#14532D",
        },
        yellow: {
          50: "#FEFCE8",
          100: "#FEF9C3",
          200: "#FEF08A",
          300: "#FDE047",
          400: "#FACC15",
          500: "#EAB308", // Amarelo principal
          600: "#CA8A04",
          700: "#A16207",
          800: "#854D0E",
          900: "#713F12",
        },
        red: {
          50: "#FEF2F2",
          100: "#FEE2E2",
          200: "#FECACA",
          300: "#FCA5A5",
          400: "#F87171",
          500: "#EF4444", // Vermelho principal
          600: "#DC2626",
          700: "#B91C1C",
          800: "#991B1B",
          900: "#7F1D1D",
        },
        blue: {
          50: "#EFF6FF",
          100: "#DBEAFE",
          200: "#BFDBFE",
          300: "#93C5FD",
          400: "#60A5FA",
          500: "#3B82F6", // Azul secundário
          600: "#2563EB",
          700: "#1D4ED8",
          800: "#1E40AF",
          900: "#1E3A8A",
        },
        black: {
          DEFAULT: "#000000",
          900: "#181818",
          800: "#222222",
          700: "#2D2D2D",
        },
        gray: {
          50: "#FAFAFA",
          100: "#F5F5F5",
          200: "#E5E5E5",
          300: "#D4D4D4",
          400: "#A3A3A3",
          500: "#737373",
          600: "#525252",
          700: "#404040",
          800: "#262626",
          900: "#171717",
        },
        white: {
          DEFAULT: "#FFFFFF",
        },
      },
      fontFamily: {
        forum: ["Forum", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
