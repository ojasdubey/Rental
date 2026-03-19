/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Roboto', 'Arial', 'sans-serif'],
      },
      colors: {
        bg: '#0a0a0a',
        card: '#111111',
        border: '#1f1f1f',
        text: {
          primary: '#f5f5f5',
          secondary: '#a3a3a3',
        },
        accent: {
          primary: '#10b981',
          secondary: '#6366f1',
        },
      },
      boxShadow: {
        soft: '0 8px 30px rgba(0,0,0,0.35)',
      },
      borderRadius: {
        xl: '1rem',
      },
      keyframes: {
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        shimmer: 'shimmer 1.6s infinite',
      },
    },
  },
  plugins: [],
}

