
import type { Config } from 'tailwindcss';

export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],

  theme: {
    extend: {
      colors: {
        ivory: '#EAF5FF',
        espresso: '#183D5C',
        bronze: '#F97316',
      },

      maxWidth: {
        editorial: '1440px',
      },

      fontFamily: {
        sans: ['var(--font-sans)', 'sans-serif'],
        display: ['var(--font-display)', 'sans-serif'],
        body: ['var(--font-sans)', 'sans-serif'],
        serif: ['var(--font-display)', 'sans-serif'],
      },

      fontWeight: {
        light: '300',
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
      },
    },
  },

  plugins: [],
} satisfies Config;
