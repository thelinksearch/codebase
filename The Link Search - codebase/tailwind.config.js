/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: "#004C97",
          orange: "#E9721C",
          charcoal: "#2B2F33",
          ink: "#1a1d20",
          cream: "#F5F1EA",
        },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ['"Playfair Display"', "Georgia", "serif"],
      },
      letterSpacing: {
        eyebrow: "0.25em",
      },
    },
  },
  plugins: [],
};
