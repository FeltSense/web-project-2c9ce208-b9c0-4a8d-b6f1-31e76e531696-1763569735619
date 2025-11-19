/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#fefcf3',
          100: '#fef7e0',
          200: '#fdecc2',
          300: '#fbdc94',
          400: '#f9c654',
          500: '#f7b32b',
          600: '#d4941d',
          700: '#b17818',
          800: '#8f5f19',
          900: '#764f18',
        },
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'monospace'],
      },
    },
  },
  plugins: [],
}
