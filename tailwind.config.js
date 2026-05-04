/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#C9A84C',
          light: '#E8C96A',
          bright: '#F5D980',
          dark: '#A07830',
          muted: '#8B6914',
        },
        // Light theme — logo-derived palette
        cream: {
          DEFAULT: '#FAF8F4',
          dark: '#F4EFE6',
        },
        navy: {
          DEFAULT: '#1B2B4B',
          light: '#2E4A76',
          muted: '#5B6B80',
          faint: '#8896A5',
        },
        warm: {
          DEFAULT: '#E5DDD0',
          light: '#EEE8DF',
        },
        // Keep dark for admin sections
        dark: {
          DEFAULT: '#0A0A0B',
          card: '#111113',
          elevated: '#1A1A1E',
          border: '#2D2D35',
          surface: '#161618',
        },
        luxury: {
          white: '#F8F6F0',
          cream: '#F5EDD8',
          silver: '#C0C0C0',
        }
      },
      fontFamily: {
        heading: ['Playfair Display', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Cormorant Garamond', 'Georgia', 'serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #C9A84C 0%, #F5D980 50%, #C9A84C 100%)',
        'gold-radial': 'radial-gradient(ellipse at center, #E8C96A 0%, #C9A84C 60%, #8B6914 100%)',
        'dark-gradient': 'linear-gradient(180deg, #0A0A0B 0%, #111113 50%, #0A0A0B 100%)',
        'hero-gradient': 'linear-gradient(to bottom, rgba(10,10,11,0) 0%, rgba(10,10,11,0.7) 60%, rgba(10,10,11,1) 100%)',
        'card-gradient': 'linear-gradient(135deg, rgba(201,168,76,0.1) 0%, rgba(255,255,255,0.03) 100%)',
        'glass': 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)',
      },
      boxShadow: {
        'gold': '0 0 30px rgba(201,168,76,0.3)',
        'gold-lg': '0 0 60px rgba(201,168,76,0.4)',
        'gold-sm': '0 0 15px rgba(201,168,76,0.2)',
        'card': '0 4px 20px rgba(27,43,75,0.06)',
        'card-hover': '0 12px 40px rgba(27,43,75,0.1), 0 0 20px rgba(201,168,76,0.08)',
        'luxury': '0 20px 60px rgba(27,43,75,0.12)',
        'nav': '0 2px 20px rgba(27,43,75,0.08)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        'float-reverse': 'float-reverse 7s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
        'pulse-gold': 'pulse-gold 3s ease-in-out infinite',
        'ticker': 'ticker 30s linear infinite',
        'fade-up': 'fade-up 0.8s ease-out forwards',
        'fade-in': 'fade-in 1s ease-out forwards',
        'scale-in': 'scale-in 0.6s ease-out forwards',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'float-reverse': {
          '0%, 100%': { transform: 'translateY(-15px)' },
          '50%': { transform: 'translateY(5px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'pulse-gold': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(201,168,76,0.2)' },
          '50%': { boxShadow: '0 0 40px rgba(201,168,76,0.5)' },
        },
        ticker: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(40px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'scale-in': {
          from: { opacity: '0', transform: 'scale(0.9)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
        glow: {
          from: { textShadow: '0 0 10px rgba(201,168,76,0.3)' },
          to: { textShadow: '0 0 20px rgba(201,168,76,0.8), 0 0 40px rgba(201,168,76,0.4)' },
        },
      },
      screens: {
        'xs': '480px',
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
}
