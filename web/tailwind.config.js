/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Royal blue — matches original site banner
        brand: {
          50: '#EEF3FB',
          100: '#D8E2F5',
          200: '#A9BCE6',
          300: '#7793D4',
          400: '#4C6EC2',
          500: '#2E55B4',
          600: '#1E3FA8', // primary
          700: '#182F86',
          800: '#122362',
          900: '#0C1944',
        },
        // Red CTA (SHOP NOW button)
        accent: {
          500: '#D1303C',
          600: '#B4202A', // primary CTA
          700: '#8F1920',
        },
        // Surfaces
        ink: {
          900: '#0B1223',
          800: '#111827',
          700: '#1F2937',
          600: '#334155',
          500: '#475569',
          400: '#64748B',
          300: '#94A3B8',
          200: '#CBD5E1',
          100: '#E2E8F0',
          50: '#F1F5F9',
        },
        paper: '#FFFFFF',
        cloud: '#F7F9FC', // page bg on sections
        mint: '#E9FBFD',  // hero tint
        mint2: '#D8F4F8',
        // Utility
        ok: '#16A34A',
        warn: '#F59E0B',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        'display-xl': ['clamp(2.25rem, 5vw, 4rem)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(1.85rem, 3.5vw, 3rem)', { lineHeight: '1.08', letterSpacing: '-0.018em' }],
        'display-md': ['clamp(1.5rem, 2.4vw, 2rem)', { lineHeight: '1.15', letterSpacing: '-0.015em' }],
      },
      boxShadow: {
        card: '0 1px 2px rgba(15, 23, 42, 0.04), 0 4px 14px -6px rgba(15, 23, 42, 0.08)',
        'card-hover': '0 10px 30px -10px rgba(30, 63, 168, 0.25)',
        nav: '0 1px 0 rgba(15, 23, 42, 0.06)',
        pop: '0 12px 40px -12px rgba(15, 23, 42, 0.18)',
      },
      backgroundImage: {
        'hero-mint': 'linear-gradient(135deg, #E9FBFD 0%, #D8F4F8 50%, #EEF3FB 100%)',
        'brand-gradient': 'linear-gradient(135deg, #1E3FA8 0%, #2E55B4 100%)',
      },
      animation: {
        'marquee': 'marquee 30s linear infinite',
        'pulse-dot': 'pulse-dot 1.8s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-33.333%)' },
        },
        'pulse-dot': {
          '0%, 100%': { opacity: '0.5', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.4)' },
        },
      },
    },
  },
  plugins: [],
}
