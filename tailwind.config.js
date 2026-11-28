/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Sora', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        navy: {
          50: '#f0f4ff',
          100: '#e0e9ff',
          200: '#c7d6fe',
          300: '#a4bcfc',
          400: '#8198f8',
          500: '#6575f1',
          600: '#5045e5',
          700: '#4337d4',
          800: '#3830b3',
          900: '#2d2a8e',
          950: '#1b1a52',
        },
        primary: {
          50: '#f5f3ff',
          100: '#ede9fe',
          200: '#ddd6fe',
          300: '#c4b5fd',
          400: '#a78bfa',
          500: '#8b5cf6',
          600: '#7c3aed',
          700: '#6d28d9',
          800: '#5b21b6',
          900: '#4c1d95',
          950: '#2e1065',
        },
      },
      boxShadow: {
        card: '0 1px 3px 0 rgba(20, 20, 60, 0.04), 0 4px 16px -2px rgba(20, 20, 60, 0.06)',
        cardHover: '0 4px 12px -2px rgba(20, 20, 60, 0.08), 0 12px 32px -4px rgba(20, 20, 60, 0.10)',
        glow: '0 0 0 1px rgba(139, 92, 246, 0.1), 0 8px 24px -8px rgba(139, 92, 246, 0.3)',
      },
      borderRadius: {
        xl: '0.875rem',
        '2xl': '1.25rem',
        '3xl': '1.5rem',
      },
      backgroundImage: {
        'gradient-navy': 'linear-gradient(135deg, #1b1a52 0%, #3830b3 100%)',
        'gradient-primary': 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)',
        'gradient-soft': 'linear-gradient(135deg, #f5f3ff 0%, #eef2ff 100%)',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in-scale': {
          '0%': { opacity: '0', transform: 'scale(0.97)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'slide-in-right': {
          '0%': { opacity: '0', transform: 'translateX(16px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        },
        'progress': {
          '0%': { width: '0%' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.5s ease-out both',
        'fade-in-scale': 'fade-in-scale 0.4s ease-out both',
        'slide-in-right': 'slide-in-right 0.4s ease-out both',
        'pulse-soft': 'pulse-soft 2s ease-in-out infinite',
        'progress': 'progress 0.8s ease-out both',
      },
    },
  },
  plugins: [],
};
