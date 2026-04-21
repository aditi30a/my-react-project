/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        red: { neon: '#ff2e63', dark: '#c0001e', glow: '#ff2e6344' },
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'cursive'],
        body: ['"DM Sans"', 'sans-serif'],
        mono: ['"DM Mono"', 'monospace'],
      },
      animation: {
        'pulse-glow': 'pulseGlow 1.8s ease-in-out infinite',
        'scan-line': 'scanLine 2.5s linear infinite',
        'flicker': 'flicker 4s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%,100%': { boxShadow: '0 0 8px 2px #ff2e6344, 0 0 20px 4px #ff2e6322' },
          '50%': { boxShadow: '0 0 16px 4px #ff2e6399, 0 0 40px 8px #ff2e6355' },
        },
        scanLine: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        flicker: {
          '0%,90%,100%': { opacity: 1 },
          '92%': { opacity: 0.5 },
          '94%': { opacity: 1 },
          '96%': { opacity: 0.3 },
          '98%': { opacity: 1 },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}
