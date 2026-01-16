import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
      },
      colors: {
        neon: '#00D4FF',
        dark: '#050505',
        'glass-border': 'rgba(0, 212, 255, 0.2)',
        'glass-bg': 'rgba(10, 10, 10, 0.6)',
      },
      animation: {
        'spin-slow': 'spin 12s linear infinite',
      },
    },
  },
  plugins: [],
} satisfies Config;
