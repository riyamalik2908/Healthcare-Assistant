/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
    theme: {
      extend: {
        colors: {
          brand: "#3E4B35",
          brandLite: "#C8D2BE",
          brandLite2: "#F0F5EB"
        }
      }
    },
    plugins: [],
  };
  