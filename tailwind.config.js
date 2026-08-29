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
        bg: {
          primary: '#050509',
          secondary: '#080B18',
          navy: '#0A1024',
          card: 'rgba(12, 18, 38, 0.65)',
          'card-hover': 'rgba(18, 26, 56, 0.8)',
        },
        brand: {
          violet: '#8B5CF6',
          'violet-dark': '#6D28D9',
          blue: '#3B82F6',
          'blue-dark': '#1D4ED8',
          cyan: '#06B6D4',
        },
        dark: {
          border: 'rgba(255, 255, 255, 0.08)',
          'border-hover': 'rgba(139, 92, 246, 0.3)',
          text: '#94A3B8',
          muted: '#64748B',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'hero-radial': 'radial-gradient(circle at 50% -20%, rgba(109, 40, 217, 0.18) 0%, rgba(59, 130, 246, 0.12) 35%, rgba(5, 5, 9, 0) 70%)',
        'glow-violet': 'radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, rgba(139, 92, 246, 0) 70%)',
        'glow-blue': 'radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, rgba(59, 130, 246, 0) 70%)',
        'glass-gradient': 'linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)',
      },
      animation: {
        'pulse-subtle': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        }
      }
    },
  },
  plugins: [],
}
