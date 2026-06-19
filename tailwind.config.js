/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#269D6A',
          dark: '#14503A',
          tint: '#E8F5EF',
          tint2: '#F0F8F4',
          50: '#F0F8F4',
          100: '#E8F5EF',
          200: '#C9E9D7',
          300: '#9CD5B5',
          400: '#5FBC8A',
          500: '#269D6A',
          600: '#1f8559',
          700: '#196E4A',
          800: '#14503A',
          900: '#0E3D2B',
        },
        canvas: '#F5F8F6',
        surface: '#FFFFFF',
        ink: {
          DEFAULT: '#16201C',
          secondary: '#5A6B64',
          muted: '#9AA8A2',
        },
        line: '#E2EAE6',
        success: '#269D6A',
        warning: '#C8841C',
        danger: '#C0432F',
        info: '#2B6CB0',
        neutral: '#64748B',
      },
      fontFamily: {
        sans: ['IBM Plex Sans', 'system-ui', 'sans-serif'],
        arabic: ['IBM Plex Sans Arabic', 'IBM Plex Sans', 'sans-serif'],
      },
      borderRadius: {
        xl: '0.75rem',
        '2xl': '1rem',
      },
      boxShadow: {
        card: '0 1px 2px rgba(20,32,28,0.04), 0 1px 3px rgba(20,32,28,0.06)',
        pop: '0 8px 24px rgba(20,32,28,0.10), 0 2px 6px rgba(20,32,28,0.06)',
      },
      spacing: {
        18: '4.5rem',
      },
    },
  },
  plugins: [],
};
