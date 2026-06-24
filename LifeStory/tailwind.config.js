/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ethereal: {
          pearl: '#FDFBF7',
          mist: '#F4EFEB',
        },
        magic: {
          gold: '#C5A059',
          sage: '#9CAF88',
          indigo: '#6B7A8F',
          text: '#2C3539'
        },
        glass: {
          light: 'rgba(255, 255, 255, 0.4)',
          border: 'rgba(255, 255, 255, 0.6)',
        }
      },
      fontFamily: {
        sans: ['"Inter"', 'sans-serif'],
        serif: ['"Lora"', 'serif'],
        display: ['"Playfair Display"', 'serif'],
        cinzel: ['"Cinzel"', 'serif'],
      },
      backgroundImage: {
        'light-gradient': 'linear-gradient(135deg, #FDFBF7 0%, #F4EFEB 100%)',
        'storybook-texture': 'url("/paper-texture.png")',
      },
      boxShadow: {
        'glass-glow': '0 8px 32px 0 rgba(197, 160, 89, 0.15)',
        'btn-glow': '0 0 20px rgba(197, 160, 89, 0.4)',
        'input-focus': '0 4px 15px rgba(197, 160, 89, 0.2)',
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2.5s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: 1, filter: 'brightness(1)' },
          '50%': { opacity: .7, filter: 'brightness(1.2)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        }
      }
    },
  },
  plugins: [],
};
