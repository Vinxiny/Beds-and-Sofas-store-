/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#FCE4EC',
          100: '#F8BBD9',
          200: '#F48FB1',
          300: '#F06292',
          400: '#EC407A',
          500: '#E91E63',
          600: '#C2185B',
          700: '#AD1457',
          800: '#880E4F',
          900: '#4A0D2E',
        },
        cream: {
          50: '#FDFCFA',
          100: '#FAF8F6',
          200: '#F5F1EC',
          300: '#EDE7DF',
        },
        ink: {
          900: '#1A1A1A',
          700: '#3D3A37',
          500: '#6B6560',
          300: '#A39E99',
        }
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Outfit', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 4px 20px -4px rgba(26, 26, 26, 0.08)',
        card: '0 2px 12px -2px rgba(26, 26, 26, 0.06)',
      }
    },
  },
  plugins: [],
}
