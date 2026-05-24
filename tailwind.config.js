/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        text: '#f4f5f6',
        background: '#07090d',
        primary: '#33425b',
        secondary: '#87dfd6',
        accent: '#38817a',
      },
    },
  },
  plugins: [],
}