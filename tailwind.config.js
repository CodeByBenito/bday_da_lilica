/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        liz: {
          pink: {
            50: '#FAF0F4',
            100: '#F8E2EA',
            200: '#F7DDE7',
            300: '#F4CBDC',
            400: '#ECA5C1',
            500: '#D86B93',
            600: '#C97A94',
            700: '#B05372',
            800: '#8A3B56',
          },
          beige: {
            50: '#FAF5EE',
            100: '#F5EBE1',
            200: '#EBDCCB',
            300: '#E6D4C2',
            400: '#D9BEAA',
            500: '#C6A48D',
          },
          offwhite: {
            DEFAULT: '#FFFDF9',
            soft: '#FAF7F2',
            warm: '#F7F3EC',
          },
          accent: {
            gold: '#D4AF37',
            brown: '#5C4540',
            dark: '#2C1D1A',
            rose: '#A3485E',
          }
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'serif'],
        sans: ['Inter', 'Poppins', 'sans-serif'],
        script: ['"Great Vibes"', 'cursive'],
      },
      boxShadow: {
        'soft-pink': '0 8px 25px -5px rgba(244, 203, 220, 0.5)',
        'soft-card': '0 8px 25px rgba(92, 69, 64, 0.04)',
        'polaroid': '0 15px 35px rgba(92, 69, 64, 0.08), 0 5px 15px rgba(244, 203, 220, 0.2)',
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'float-medium': 'float 4s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 3s ease-in-out infinite',
        'spin-slow': 'spin 14s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-12px) rotate(3deg)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.88', transform: 'scale(1.02)' },
        }
      }
    },
  },
  plugins: [],
}
