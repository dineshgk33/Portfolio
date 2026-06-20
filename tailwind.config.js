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
        bgDark: '#0D0D0D',
        cardDark: '#141414',
        surfaceDark: '#1A1A1A',
        bgLight: '#F8F9FA',
        cardLight: '#FFFFFF',
        surfaceLight: '#F1F3F5',
        primaryAccent: '#6C63FF',
        secondaryAccent: '#00D9FF',
        textPrimaryDark: '#F0F0F0',
        textMutedDark: '#888888',
        textPrimaryLight: '#1A1A1A',
        textMutedLight: '#6C757D',
        borderDark: '#2A2A2A',
        borderLight: '#E9ECEF',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        glowPrimary: '0 0 20px rgba(108, 99, 255, 0.2)',
        glowSecondary: '0 0 20px rgba(0, 217, 255, 0.2)',
      },
      borderRadius: {
        'btn': '10px',
        'card': '16px',
      }
    },
  },
  plugins: [],
}
