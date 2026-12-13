/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          green: '#10B981',
          greenDark: '#059669',
          teal: '#0D9488',
          blue: '#2563EB',
          mint: '#ECFDF5',
          slate: '#0F172A',
        },
      },
      boxShadow: {
        soft: '0 10px 30px -10px rgba(15, 23, 42, 0.08)',
        card: '0 4px 20px -2px rgba(15, 23, 42, 0.06)',
        glow: '0 12px 32px -8px rgba(16, 185, 129, 0.35)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
    },
  },
  plugins: [],
};
