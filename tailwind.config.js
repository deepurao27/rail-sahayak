/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        rail: {
          950: '#060b18',
          900: '#0a142c',
          850: '#0e1c3e',
          800: '#142754',
          700: '#1d3674',
          600: '#274797',
          500: '#345dbf',
          400: '#527ee7',
          300: '#85a4ff',
          200: '#b8ccff',
          100: '#dce6ff',
          50: '#f0f4ff',
        },
        ir: {
          primary: '#1e3a8a',
          secondary: '#f97316',
          amber: '#f59e0b',
          emerald: '#10b981',
          crimson: '#ef4444',
          cyan: '#06b6d4',
          slate: '#0f172a',
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      boxShadow: {
        'glow-blue': '0 0 20px -5px rgba(59, 130, 246, 0.5)',
        'glow-amber': '0 0 20px -5px rgba(245, 158, 11, 0.5)',
        'glow-green': '0 0 20px -5px rgba(16, 185, 129, 0.5)',
        'glow-red': '0 0 20px -5px rgba(239, 68, 68, 0.5)',
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'ping-slow': 'ping 2s cubic-bezier(0, 0, 0.2, 1) infinite',
        'radar-sweep': 'spin 8s linear infinite',
      }
    },
  },
  plugins: [],
}
