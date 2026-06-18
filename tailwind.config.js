/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Original brand palette, preserved
        brand: {
          DEFAULT: "#ff4d29",
          dark: "#d64022",
          light: "#ff7a5c",
        },
        // Navy from the original (--dark)
        dark: "#092032",
        // Dark-theme surface scale derived from the navy
        surface: {
          DEFAULT: "#071a27",
          900: "#040f18",
          800: "#071a27",
          700: "#0a2435",
          600: "#0f3145",
        },
        // Body / muted text on dark backgrounds
        muted: "#9fb0bf",
      },
      fontFamily: {
        sans: ["var(--font-barlow)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0px 6px 30px rgba(0, 0, 0, 0.35)",
        glow: "0 0 45px -8px rgba(255, 77, 41, 0.45)",
        "glow-sm": "0 0 22px -6px rgba(255, 77, 41, 0.5)",
      },
      maxWidth: {
        review: "768px",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-18px)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.45" },
          "50%": { opacity: "0.85" },
        },
        shine: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        "pulse-glow": "pulse-glow 5s ease-in-out infinite",
        shine: "shine 6s linear infinite",
      },
    },
  },
  plugins: [],
};
