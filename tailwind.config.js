/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        poppins: ['Poppins', 'sans-serif'],
      },
      animation: {
        // Original animations
        'glow': 'glow 2s ease-in-out infinite',
        'shimmer': 'shimmer 3s infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        
        // High-fidelity badge animations
        'stroke-draw': 'stroke-draw 3s ease-in-out infinite',
        'orbit': 'orbit 4s linear infinite',
        'float-y': 'float-y 2s ease-in-out infinite',
      },
      keyframes: {
        glow: {
          '0%, 100%': { filter: 'drop-shadow(0 0 8px #3b82f6cc)', transform: 'scale(1)' },
          '50%': { filter: 'drop-shadow(0 0 16px #3b82f6)', transform: 'scale(1.1)' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        'stroke-draw': {
          '0%': { strokeDashoffset: '1', opacity: '0' },
          '15%': { opacity: '1' },
          '85%': { opacity: '1' },
          '100%': { strokeDashoffset: '0', opacity: '0' },
        },
        'orbit': {
          // Creates a perfect circular path around the center
          '0%': { transform: 'rotate(0deg) translateX(18px) rotate(0deg) scale(1)' },
          '50%': { transform: 'rotate(180deg) translateX(18px) rotate(-180deg) scale(0.5)' },
          '100%': { transform: 'rotate(360deg) translateX(18px) rotate(-360deg) scale(1)' },
        },
        'float-y': {
          '0%, 100%': { transform: 'scaleY(0)', opacity: '0' },
          '50%': { transform: 'scaleY(1)', opacity: '0.6' },
        }
        
      }
    },
  },
  plugins: [],
}
