/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // ── Brand Palette ──────────────────────────────────────────────────────
      colors: {
        // Deep space base
        space: {
          50:  '#f0f4ff',
          100: '#e1e8ff',
          900: '#060911',
          950: '#040609',
        },
        slate: {
          925: '#0b0f1c',
          950: '#0f172a',
        },
        // NovaSync accent teal
        nova: {
          50:  '#f0fdfb',
          100: '#ccfbf5',
          300: '#5eead4',
          400: '#2dd4bf',
          500: '#14b8a6',
          600: '#0d9488',
        },
        // Indigo / violet
        iris: {
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
        },
        // Violet accent
        violet: {
          400: '#a78bfa',
          500: '#8b5cf6',
          600: '#7c3aed',
        },
      },

      // ── Typography ─────────────────────────────────────────────────────────
      fontFamily: {
        sans:    ['Inter',  'system-ui', '-apple-system', 'sans-serif'],
        display: ['Outfit', 'Inter',     'system-ui', 'sans-serif'],
        serif:   ['"Cormorant Garamond"', '"Playfair Display"', 'serif'],
      },

      // ── Animations ─────────────────────────────────────────────────────────
      animation: {
        'float':          'float 7s ease-in-out infinite',
        'pulse-glow':     'pulse-glow 6s ease-in-out infinite',
        'gradient-shift': 'gradient-shift 18s ease infinite',
        'text-shimmer':   'text-shimmer 4s linear infinite',
        'spin':           'spin 0.85s linear infinite',
        'bg-drift':       'bg-drift 22s ease-in-out infinite alternate',
      },

      // ── Keyframes ──────────────────────────────────────────────────────────
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-18px)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.5',  transform: 'scale(1)' },
          '50%':      { opacity: '0.85', transform: 'scale(1.07)' },
        },
        'gradient-shift': {
          '0%':   { backgroundPosition: '0% 50%' },
          '50%':  { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        'text-shimmer': {
          '0%':   { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition:  '200% center' },
        },
        'bg-drift': {
          '0%':   { backgroundPosition: '0% 0%, 100% 100%, 50% 50%, 0% 50%' },
          '100%': { backgroundPosition: '100% 100%, 0% 0%, 50% 50%, 100% 50%' },
        },
      },

      // ── Custom Box Shadows ─────────────────────────────────────────────────
      boxShadow: {
        'glass':       '0 20px 60px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.10)',
        'glass-lg':    '0 30px 80px rgba(0,0,0,0.65), inset 0 1px 0 rgba(255,255,255,0.12)',
        'glow-nova':   '0 0 30px rgba(45,212,191,0.45)',
        'glow-iris':   '0 0 30px rgba(99,102,241,0.45)',
        'glow-violet': '0 0 30px rgba(167,139,250,0.40)',
        'card-hover':  '0 24px 64px rgba(0,0,0,0.60), 0 0 0 1px rgba(255,255,255,0.10)',
      },

      // ── Backdrop Blur ──────────────────────────────────────────────────────
      backdropBlur: {
        xs: '2px',
        '2xl': '40px',
        '3xl': '64px',
      },

      // ── Background Opacity ─────────────────────────────────────────────────
      backgroundOpacity: {
        '3': '0.03',
        '7': '0.07',
        '12': '0.12',
        '15': '0.15',
      },
    },
  },
  plugins: [],
};
