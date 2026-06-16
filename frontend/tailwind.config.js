/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#F59E0B", // Amber 500
        secondary: "#10B981", // Emerald 500
        dark: "#1F2937", // Gray 800
      }
    },
  },
  plugins: [],
}
