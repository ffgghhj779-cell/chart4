/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
      colors: {
        bg: {
          primary: '#0d0f12',
          card: '#161b22',
          border: '#21262d',
          muted: '#1e2530',
        },
        accent: {
          green: '#2ecc71',
          'green-dim': '#1a7a44',
          orange: '#f39c12',
          'orange-dark': '#e67e22',
          red: '#e74c3c',
          yellow: '#f1c40f',
        },
      },
      boxShadow: {
        'card-hover': '0 0 30px rgba(46, 204, 113, 0.08)',
        'glow-green': '0 0 20px rgba(46, 204, 113, 0.25)',
      },
      backgroundImage: {
        'card-gradient': 'linear-gradient(135deg, #161b22 0%, #1a2030 100%)',
      },
      animation: {
        'bar-grow': 'barGrow 1.2s cubic-bezier(0.4, 0, 0.2, 1) forwards',
        'fade-in': 'fadeIn 0.6s ease forwards',
        'needle-swing': 'needleSwing 1.2s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        'pulse-dot': 'pulseDot 2s ease-in-out infinite',
      },
      keyframes: {
        barGrow: {
          from: { width: '0%' },
          to: { width: 'var(--bar-width)' },
        },
        fadeIn: {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        needleSwing: {
          from: { transform: 'rotate(-85deg)' },
          to: { transform: 'rotate(var(--needle-rot))' },
        },
        pulseDot: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.4', transform: 'scale(0.8)' },
        },
      },
    },
  },
  plugins: [],
};
