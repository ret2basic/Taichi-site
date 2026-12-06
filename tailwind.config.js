/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#effbf6',
          100: '#d8f4eb',
          200: '#b0ebd5',
          300: '#86dfbe',
          400: '#4ab894',
          500: '#006953',
          600: '#005e4a',
          700: '#005341',
          800: '#104b40',
          900: '#10382f',
        },
        accent: {
          DEFAULT: '#006953',
          dim: '#005e4a',
          bright: '#76e3bc',
        },
      },
      fontFamily: {
        sans: ['var(--font-manrope)', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['var(--font-fira-code)', 'ui-monospace', 'SFMono-Regular', 'Monaco', 'Consolas', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 6s cubic-bezier(0.4,0,0.6,1) infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        'scan': 'scan 7s linear infinite',
        'fade-up': 'fade-up .7s cubic-bezier(.2,.8,.2,1) both',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)', opacity: '0' },
          '10%, 85%': { opacity: '.55' },
          '100%': { transform: 'translateY(650%)', opacity: '0' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
