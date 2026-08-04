/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        sage: {
          50: '#f2f5f0',
          100: '#e0e8db',
          200: '#c2d1b7',
          300: '#9db48e',
          400: '#7a9768',
          500: '#3B5940',
          600: '#2f4733',
          700: '#253828',
          800: '#1e2d20',
          900: '#1a251b',
        },
        dark: '#0B0B0C',
        cream: '#F6F6F4',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 2px 20px rgba(0, 0, 0, 0.3)',
        'glow': '0 0 20px rgba(59, 89, 64, 0.15)',
      },
    },
  },
  plugins: [],
}