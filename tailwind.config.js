/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#070d1a',
          900: '#0b1426',
          800: '#111f3a',
          700: '#162847',
        },
        parchment: {
          50:  '#faf6ee',
          100: '#f5edd8',
          200: '#eddfc0',
        },
        brass: {
          300: '#d4a843',
          400: '#c49a30',
          500: '#b08820',
        },
        bronze: {
          400: '#cd7f32',
          500: '#b87333',
        },
        ravenclaw: '#1e3a5f',
        'ravenclaw-light': '#2e5490',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      animation: {
        'candle-flicker': 'candleFlicker 3s ease-in-out infinite',
      },
      keyframes: {
        candleFlicker: {
          '0%, 100%': { textShadow: '0 0 8px #d4a843, 0 0 20px #b0881080' },
          '25%': { textShadow: '0 0 12px #d4a843, 0 0 30px #d4a84380' },
          '50%': { textShadow: '0 0 6px #d4a843, 0 0 16px #b0881060' },
          '75%': { textShadow: '0 0 10px #d4a843, 0 0 24px #d4a84370' },
        },
      },
    },
  },
  plugins: [],
}
