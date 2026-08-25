/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Alpha Kappa Rho brand — gold
        akr: {
          50: "#fdf9ed",
          100: "#faf0cc",
          200: "#f4df95",
          300: "#eec95d",
          400: "#e9b437",
          500: "#d4a017", // primary gold
          600: "#b8830f",
          700: "#936010",
          800: "#7a4d14",
          900: "#684115",
          950: "#3d2308",
        },
        // Dark surfaces / chrome
        ink: {
          950: "#09090b", // page background
          900: "#0f0f11",
          850: "#151518",
          800: "#1a1a1d", // card surface
          750: "#212126",
          700: "#2a2a30", // borders
          600: "#3a3a42",
          500: "#52525b",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "sans-serif",
        ],
      },
      boxShadow: {
        card: "0 1px 2px 0 rgba(0,0,0,0.4), 0 1px 3px 0 rgba(0,0,0,0.3)",
        glow: "0 0 0 1px rgba(212,160,23,0.35), 0 8px 24px -8px rgba(212,160,23,0.25)",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "slide-in": {
          "0%": { opacity: "0", transform: "translateX(-12px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.3s ease-out",
        "slide-in": "slide-in 0.25s ease-out",
      },
    },
  },
  plugins: [],
}
