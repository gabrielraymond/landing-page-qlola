import type { Config } from 'tailwindcss'

const config: Config = {
  prefix: 'lp-',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0066CC',
          50: '#E6F2FF',
          100: '#CCE5FF',
          200: '#99CCFF',
          300: '#66B2FF',
          400: '#3399FF',
          500: '#0066CC',
          600: '#0052A3',
          700: '#003D7A',
          800: '#002952',
          900: '#001429',
        },
        secondary: {
          DEFAULT: '#FFFFFF',
          50: '#FFFFFF',
          100: '#F9F9F9',
          200: '#F3F3F3',
          300: '#EDEDED',
          400: '#E7E7E7',
          500: '#E1E1E1',
          600: '#B4B4B4',
          700: '#878787',
          800: '#5A5A5A',
          900: '#2D2D2D',
        },
      },
      spacing: {
        '128': '32rem',
        '144': '36rem',
      },
      fontSize: {
        'xxs': '0.625rem',
        'hero': '3.5rem',
      },
      fontWeight: {
        'extra-bold': '800',
      },
      lineHeight: {
        'extra-tight': '1.1',
        'extra-loose': '2',
      },
    },
    // Responsive breakpoints (explicitly documented for reference)
    // sm: 640px, md: 768px, lg: 1024px, xl: 1280px, 2xl: 1536px
  },
  plugins: [],
}
export default config
