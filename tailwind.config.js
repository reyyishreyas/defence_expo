/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-base': "#0A0E1A",
        'bg-surface': "#111827",
        'bg-elevated': "#1A2235",
        'accent-green': "#00D68F",
        'accent-amber': "#FFB800",
        'text-primary': "#E8EDF5",
        'text-muted': "#8A9BB5",
        'custom-border': "#1E2D47",
      },
      fontFamily: {
        orbitron: ["Orbitron", "sans-serif"],
        rajdhani: ["Rajdhani", "sans-serif"],
        inter: ["Inter", "sans-serif"],
      },
      letterSpacing: {
        'tactical': '0.08em',
        'badge': '0.12em',
      },
      keyframes: {
        glow: {
          '0%, 100%': { boxShadow: '0 0 5px rgba(0, 214, 143, 0.2)' },
          '50%': { boxShadow: '0 0 20px rgba(0, 214, 143, 0.6)' },
        }
      },
      animation: {
        'glow-pulse': 'glow 2s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}
