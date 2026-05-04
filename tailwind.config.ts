import type { Config } from 'tailwindcss';

export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#F7F9FC',
        text: '#10233E',
        primary: '#17A2B8',
        secondary: '#2ECC71',
        premium: '#C9A227',
        danger: '#E74C3C'
      }
    }
  },
  plugins: []
} satisfies Config;
