/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Fraunces', 'Georgia', 'serif'],
      },
      colors: {
        ink: {
          50: '#f4f5f7',
          100: '#e6e8ec',
          200: '#ccd0d8',
          300: '#a7adb9',
          400: '#7c8494',
          500: '#5b6477',
          600: '#475266',
          700: '#3a4356',
          800: '#2d3447',
          900: '#1f2535',
          950: '#141828',
        },
        gold: {
          50: '#fdf8ef',
          100: '#f9ecd2',
          200: '#f3d7a3',
          300: '#ecbe6e',
          400: '#e5a846',
          500: '#d9902a',
          600: '#bd7020',
          700: '#96531d',
          800: '#7c421e',
          900: '#67381e',
        },
      },
      boxShadow: {
        card: '0 2px 8px -2px rgba(20, 24, 40, 0.08), 0 4px 16px -4px rgba(20, 24, 40, 0.06)',
        'card-hover': '0 8px 24px -6px rgba(20, 24, 40, 0.16), 0 16px 48px -12px rgba(20, 24, 40, 0.12)',
        'soft': '0 1px 3px rgba(20, 24, 40, 0.06), 0 1px 2px rgba(20, 24, 40, 0.04)',
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'shimmer': 'shimmer 1.5s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
      },
    },
  },
  plugins: [],
};
