/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        rap: {
          bg: '#0d0d0d',
          surface: '#181818',
          card: '#1e1e1e',
          border: '#2a2a2a',
          bar: '#d4d4d4',
          accent: '#4a8fe8',
          muted: '#6b7280',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'spin-slow': 'spin 8s linear infinite',
      },
    },
  },
  plugins: [],
}

