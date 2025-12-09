/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      screens: {
        '425': "425px",
        '576': "576px", // custom breakpoint
      },
    },
  },
  plugins: [],
};
