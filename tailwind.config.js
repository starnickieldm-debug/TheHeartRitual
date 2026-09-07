/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        beige: {
          DEFAULT: '#F5F0E8',
          50: '#FCFAF7',
          100: '#F5F0E8',
          200: '#EBDDCF',
          300: '#DEC4AD',
        },
        terracotta: {
          light: '#E5BF94',
          DEFAULT: '#D4A574',
          hover: '#C4935F',
          dark: '#B37F4B',
          deep: '#8A5D32',
        },
        sage: {
          light: '#A7B795',
          DEFAULT: '#8B9D77',
          hover: '#7A8C66',
          dark: '#627350',
          deep: '#47543A',
        },
        rose: {
          light: '#F2CDD1',
          DEFAULT: '#E8B4B8',
          hover: '#DD9DA2',
          dark: '#C88389',
        },
        earth: {
          light: '#856450',
          DEFAULT: '#6B4E3D',
          hover: '#5B4132',
          dark: '#483327',
          deep: '#30221A',
        },
        offwhite: {
          DEFAULT: '#FAF8F5',
          pure: '#FFFDFB',
        },
      },
      fontFamily: {
        dancing: ['"Dancing Script"', 'cursive'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'float-reverse': 'floatReverse 7s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2.5s infinite linear',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-10px) rotate(1deg)' },
        },
        floatReverse: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(10px) rotate(-1deg)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.92', transform: 'scale(1.03)' },
        },
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(107, 78, 61, 0.07), 0 2px 6px -1px rgba(107, 78, 61, 0.04)',
        'medium': '0 10px 30px -5px rgba(107, 78, 61, 0.12), 0 4px 12px -2px rgba(107, 78, 61, 0.06)',
        'lift': '0 20px 40px -10px rgba(107, 78, 61, 0.18), 0 8px 16px -4px rgba(107, 78, 61, 0.08)',
        'glow-terracotta': '0 0 25px rgba(212, 165, 116, 0.35)',
        'glow-sage': '0 0 25px rgba(139, 157, 119, 0.35)',
      },
    },
  },
  plugins: [],
}
