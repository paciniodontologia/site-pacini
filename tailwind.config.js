/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#FDF8F0',
          100: '#F9EDD8',
          200: '#F0D9A8',
          300: '#E5C078',
          400: '#D4A94D',
          500: '#B8892E',
          600: '#9A7025',
          700: '#7A581D',
          800: '#5C4218',
          900: '#3D2E10',
        },
        warm: {
          50: '#FAFAF8',
          100: '#F5F4F0',
          200: '#ECEAE4',
          300: '#D8D4CA',
          400: '#B8B3A6',
          500: '#8A8578',
          600: '#6B665A',
          700: '#4D4A40',
          800: '#33312A',
          900: '#1C1B17',
        }
      },
      fontFamily: {
        display: ['"Sora"', 'sans-serif'],
        body: ['"DM Sans"', 'sans-serif'],
      },
      letterSpacing: {
        'wider-custom': '0.08em',
      }
    },
  },
  plugins: [],
}
