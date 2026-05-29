/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        fire: {
          50: "#fff1f1",
          100: "#ffe0e0",
          500: "#e11d2e",
          600: "#c91523",
          700: "#a80f1a",
          900: "#32070a",
        },
        rescue: {
          gold: "#f7b733",
          ink: "#16181d",
          smoke: "#f4f6f8",
        },
      },
      boxShadow: {
        command: "0 20px 60px rgba(50, 7, 10, 0.18)",
      },
    },
  },
  plugins: [],
};
