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
          DEFAULT: '#F5EFE6',
          50: '#FDFAF6',
          100: '#F5EFE6',
          200: '#EAE0D2',
          300: '#D9C8B4',
          400: '#C4AE94',
        },
        terracotta: {
          light: '#E8C49E',
          DEFAULT: '#C98F5B',
          hover: '#B57B47',
          dark: '#8E572A',
          deep: '#6E401B',
        },
        sage: {
          light: '#B5C4A5',
          soft: '#8B9D77',
          DEFAULT: '#5D704C',
          hover: '#4D5E3E',
          dark: '#435336',
          deep: '#2F3B26',
        },
        rose: {
          light: '#F3D6D9',
          DEFAULT: '#E5B3B7',
          hover: '#D2969B',
          dark: '#9A555C',
        },
        earth: {
          light: '#6E5445',
          DEFAULT: '#533C2F',
          hover: '#432F24',
          dark: '#38261D',
          deep: '#241812',
        },
        offwhite: {
          DEFAULT: '#FAF7F2',
          pure: '#FFFDF9',
        },
      },
      fontFamily: {
        dancing: ['"Dancing Script"', 'cursive'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      animation: {
        'float-slow': 'float 7s ease-in-out infinite',
        'float-reverse': 'floatReverse 8s ease-in-out infinite',
        'ken-burns': 'kenBurns 24s ease-in-out infinite alternate',
        'shimmer': 'shimmer 2.2s infinite linear',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        floatReverse: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(8px)' },
        },
        kenBurns: {
          '0%': { transform: 'scale(1.12) translateX(-1.5%)' },
          '100%': { transform: 'scale(1.18) translateX(-2.5%)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(56, 38, 29, 0.06), 0 2px 6px -1px rgba(56, 38, 29, 0.04)',
        'card': '0 10px 28px -6px rgba(56, 38, 29, 0.09), 0 4px 10px -3px rgba(56, 38, 29, 0.04)',
        'medium': '0 12px 32px -6px rgba(56, 38, 29, 0.12), 0 4px 12px -2px rgba(56, 38, 29, 0.06)',
        'lift': '0 22px 44px -12px rgba(56, 38, 29, 0.16), 0 8px 16px -4px rgba(56, 38, 29, 0.07)',
        'glow-terracotta': '0 8px 24px -4px rgba(142, 87, 42, 0.28)',
        'glow-sage': '0 8px 24px -4px rgba(67, 83, 54, 0.28)',
      },
    },
  },
  plugins: [],
};
