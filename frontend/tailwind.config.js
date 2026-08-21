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
        darkBg: '#0D1B2A',
        cardBg: '#1B263B',
        cardBorder: '#2E3D52',
        cardHover: '#223048',
        brandPrimary: '#14B8A6',
        brandAccent: '#2DD4BF',
        brandDark: '#0F766E',
        statusGreen: '#10B981',
        statusRed: '#EF4444',
        statusYellow: '#F59E0B',
        statusBlue: '#3B82F6',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'glow-teal': '0 0 20px -3px rgba(45, 212, 191, 0.25)',
        'glow-card': '0 10px 25px -5px rgba(0, 0, 0, 0.5), 0 8px 10px -6px rgba(0, 0, 0, 0.5)',
      }
    },
  },
  plugins: [],
}
