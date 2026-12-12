/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#EAF5FF',
        cream: '#F5FAFF',
        espresso: '#183D5C',
        'espresso-light': '#1E4D6E',
        'muted-brown': '#647B8D',
        bronze: '#398BCB',
        'bronze-dark': '#2B7AB8',
        'dark-brown': '#183D5C',
        beige: '#D7E7F5',
        'light-blue': '#C7E3FA',
        white: '#FFFFFF',
      },
      fontFamily: {
        serif: ['"Plus Jakarta Sans"', 'sans-serif'],
        body: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      letterSpacing: {
        'editorial': '0.02em',
        'wide-sm': '0.08em',
      },
      maxWidth: {
        'editorial': '1400px',
      },
      borderRadius: {
        'modern': '0.75rem',
        'modern-lg': '1rem',
        'modern-xl': '1.5rem',
      },
    },
  },
  plugins: [],
};
