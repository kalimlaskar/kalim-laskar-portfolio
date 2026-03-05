/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'space-dark': '#050510',
        'space-accent': '#7aa2ff',
        'space-text': '#cfcfe8',
      },
      fontFamily: {
        'cinematic': ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
