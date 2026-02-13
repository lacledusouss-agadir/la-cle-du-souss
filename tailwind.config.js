/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      colors: {
        ink: "rgb(var(--brand-ink) / <alpha-value>)",
        gold: "rgb(var(--brand-gold) / <alpha-value>)",
        primary: "rgb(var(--brand-teal) / <alpha-value>)",
      },
      boxShadow: {
        soft: "0 10px 30px rgba(15,23,42,.08)",
      },
    },
  },
  plugins: [],
};
