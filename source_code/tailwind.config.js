/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Cormorant Garamond', 'Noto Serif SC', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        'off-white': '#F6F4F1',
        'light-pink': '#F4A5B2',
        'sea-blue': '#B8C9D9',
        'soft-green': '#A8D5BA',
        'warm-beige': '#E8E4E0',
        'muted-gold': '#D4C4B8',
      },
      animation: {
        'float-slow': 'float-slow 8s ease-in-out infinite',
        'fade-in': 'fade-in 0.5s ease-out forwards',
        'flower-bloom': 'flower-bloom 0.6s ease-out forwards',
        'subtle-pulse': 'subtle-pulse 2s ease-in-out infinite',
        'gentle-float': 'gentle-float 4s ease-in-out infinite',
      },
      keyframes: {
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)', opacity: '0.4' },
          '50%': { transform: 'translateY(-30px) rotate(180deg)', opacity: '0.6' },
        },
        'fade-in': {
          from: { opacity: '0', transform: 'translateY(10px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'flower-bloom': {
          '0%': { transform: 'scale(0)', opacity: '0' },
          '50%': { transform: 'scale(1.2)', opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '0.85' },
        },
        'subtle-pulse': {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.2)' },
        },
        'gentle-float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
