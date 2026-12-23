/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#E6FAF2',
          100: '#C2F4E1',
          200: '#8CE9C4',
          300: '#4EDEAA',
          400: '#1ED395',
          500: '#00E599',
          600: '#00C882',
          700: '#009E65',
          800: '#007A50',
          900: '#004C33',
          dark: '#07241A',
        },
        dark: {
          bg: '#0A0E10',
          sidebar: '#0D1214',
          header: '#0D1214',
          card: '#12181B',
          cardLighter: '#172024',
          cardHighlight: '#1E292E',
          border: '#1E272C',
          borderLighter: '#26343C',
          input: '#101518',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'glow-brand': '0 0 15px -2px rgba(0, 229, 153, 0.35)',
        'glow-brand-sm': '0 0 8px 0px rgba(0, 229, 153, 0.25)',
        'glow-red': '0 0 15px -2px rgba(239, 68, 68, 0.3)',
        'glow-amber': '0 0 15px -2px rgba(245, 158, 11, 0.3)',
      }
    },
  },
  plugins: [],
}
