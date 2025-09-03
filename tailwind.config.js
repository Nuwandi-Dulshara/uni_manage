import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
    './storage/framework/views/*.php',
    './resources/views/**/*.blade.php',
    './resources/js/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // === Brand palette you used earlier ===
        brand:   { DEFAULT: '#005763', 700: '#00424a' },
        primary: { DEFAULT: '#2E86C1', 700: '#25649b' },
        neutral: { 50: '#f8fafc', 100: '#EAEAEA', 900: '#1C1C1C' },
        success: '#16a34a',
        danger:  '#dc2626',
        warning: '#f59e0b',

        // === Newer layered palette ===
        primary: {
          50:  '#e6f5f7',
          100: '#cfecef',
          200: '#9fdade',
          300: '#6fc7ce',
          400: '#3fb5bd',
          500: '#2aa2aa',   // optional mid
          600: '#005763',   // topbar brand
          700: '#004852',
          800: '#003a43',
          900: '#012b31',
        },
        accent: {
          600: '#2E86C1',   // buttons
          700: '#226fa4',
        },
        base: {
          50:  '#EAEAEA',   // background
          900: '#1C1C1C',   // text
        }
      },
      boxShadow: {
        soft: '0 10px 20px rgba(0,0,0,0.06)',
        card: '0 8px 24px rgba(0,0,0,0.08)',
      },
      borderRadius: {
        '2xl': '1rem',
      },
      fontFamily: {
        sans: ['Inter', ...defaultTheme.fontFamily.sans],
      },
    },
  },
  plugins: [forms],
};
