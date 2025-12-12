/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
        display: ['"Playfair Display"', 'serif']
      },
      colors: {
        brand: {
          50: "#f3fbff",
          100: "#e9f7fb",
          200: "#d7f0fb",
          300: "#bfe9ff",
          500: "#5fbfff",
          700: "#1f76c8"
        },
        card: "#f3fbfd"
      },
      borderRadius: {
        'xl-3': '36px',
        'lg-2': '28px'
      },
      boxShadow: {
        'soft-lg': '0 30px 60px rgba(31,118,200,0.08)',
        'glow-2': '0 20px 60px rgba(95,191,255,0.14)'
      }
    }
  },
  plugins: [],
};
