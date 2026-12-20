/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#1F06AC',
          primary: '#1F06AC',
          light: '#5882E8',
          surface: '#FFFFFF',
          50: '#f0f3ff',
          100: '#e0e7fe',
          200: '#c7d5fd',
          300: '#a3bcfc',
          400: '#5882E8',
          500: '#3b60de',
          600: '#1F06AC',
          700: '#19058e',
          800: '#140473',
          900: '#10035a',
        },
        atlas: {
          bg: '#0B1020',
          surface: '#121A2B',
          card: '#0F1626',
          border: '#1E293B',
          borderSubtle: '#162238',
          violet: '#8B7CFF',
          violetLight: '#A78BFA',
          teal: '#55D6BE',
          text: '#F8FAFC',
          muted: '#94A3B8',
          subtle: '#64748B',
        }
      }
    },
  },
  plugins: [],
}
