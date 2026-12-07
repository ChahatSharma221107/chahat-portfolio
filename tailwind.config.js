import plugin from 'tailwindcss/plugin';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dark: {
          950: '#030712',
          900: '#070d1d',
          850: '#0b1329',
          800: '#111c38',
          750: '#18254b',
          700: '#1f2e5b',
          600: '#2b3f7a',
        },
        cyan: {
          DEFAULT: '#00f2fe',
          glow: '#06b6d4',
          dim: '#0891b2',
        },
        electric: {
          DEFAULT: '#3b82f6',
          bright: '#60a5fa',
          dark: '#1d4ed8',
        },
        violet: {
          DEFAULT: '#8b5cf6',
          neon: '#a855f7',
          dark: '#6d28d9',
        },
        amber: {
          accent: '#f59e0b',
          glow: '#fbbf24',
        },
      },
      fontFamily: {
        heading: ['"Space Grotesk"', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'grid-pattern': "radial-gradient(rgba(59, 130, 246, 0.12) 1px, transparent 1px)",
        'cyber-gradient': 'linear-gradient(135deg, rgba(6, 182, 212, 0.15) 0%, rgba(139, 92, 246, 0.15) 100%)',
        'radial-glow': 'radial-gradient(circle at center, rgba(6, 182, 212, 0.18) 0%, rgba(3, 7, 18, 0) 70%)',
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float-slow': 'float 6s ease-in-out infinite',
        'scanline': 'scanline 8s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(1000%)' },
        },
      },
      boxShadow: {
        'glow-cyan': '0 0 25px -5px rgba(6, 182, 212, 0.4)',
        'glow-violet': '0 0 25px -5px rgba(139, 92, 246, 0.4)',
        'glow-blue': '0 0 25px -5px rgba(59, 130, 246, 0.4)',
      },
    },
  },
  plugins: [
    plugin(({ addVariant }) => {
      addVariant('light', 'html.light &');
    }),
  ],
};
