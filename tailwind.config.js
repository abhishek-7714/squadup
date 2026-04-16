/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          base: '#070711',
          surface: '#0D0D1C',
          elevated: '#141428',
          card: '#0F0F20',
        },
        urgent: {
          DEFAULT: '#EF4444',
          dim: 'rgba(239,68,68,0.15)',
          glow: 'rgba(239,68,68,0.35)',
        },
        warning: {
          DEFAULT: '#F59E0B',
          dim: 'rgba(245,158,11,0.15)',
        },
        success: {
          DEFAULT: '#10B981',
          dim: 'rgba(16,185,129,0.15)',
          glow: 'rgba(16,185,129,0.3)',
        },
        accent: {
          DEFAULT: '#818CF8',
          dim: 'rgba(129,140,248,0.15)',
          bright: '#6366F1',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-urgent': 'pulseUrgent 2s ease-in-out infinite',
        'pulse-success': 'pulseSuccess 1.5s ease-in-out infinite',
        'slide-up': 'slideUp 0.35s cubic-bezier(0.34,1.56,0.64,1)',
        'slide-down': 'slideDown 0.3s ease-in',
        'fade-in': 'fadeIn 0.2s ease-out',
        'scale-in': 'scaleIn 0.25s cubic-bezier(0.34,1.56,0.64,1)',
        'slot-fill': 'slotFill 0.4s cubic-bezier(0.34,1.56,0.64,1)',
        'float': 'float 3s ease-in-out infinite',
        'shimmer': 'shimmer 1.5s ease-in-out infinite',
      },
      keyframes: {
        pulseUrgent: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(239,68,68,0)' },
          '50%': { boxShadow: '0 0 25px 6px rgba(239,68,68,0.25)' },
        },
        pulseSuccess: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(16,185,129,0)' },
          '50%': { boxShadow: '0 0 20px 5px rgba(16,185,129,0.2)' },
        },
        slideUp: {
          from: { transform: 'translateY(20px)', opacity: '0' },
          to: { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          from: { transform: 'translateY(-10px)', opacity: '0' },
          to: { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        scaleIn: {
          from: { transform: 'scale(0.8)', opacity: '0' },
          to: { transform: 'scale(1)', opacity: '1' },
        },
        slotFill: {
          from: { transform: 'scale(0)', opacity: '0' },
          to: { transform: 'scale(1)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
