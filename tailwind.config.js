/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: "#16325B",
          green: "#46B978",
          orange: "#F78F28",
          lightblue: "#BBDAEB",
          yellow: "#FCD700",
        },
      },
    },
  },
  plugins: [],
};
