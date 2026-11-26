/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1B6B44',
          dark: '#145234',
          light: '#E8F3ED',
        },
        secondary: {
          DEFAULT: '#D4A017',
          dark: '#B38610',
          light: '#FEF7E0',
        },
        background: '#F8FAFC',
        surface: '#FFFFFF',
        ink: '#0F172A',
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        serif: ['Lora', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
