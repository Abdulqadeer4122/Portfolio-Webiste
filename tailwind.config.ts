import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0a0e1a',
          card: '#111827',
          hover: '#1a2035',
          border: '#1e293b',
        },
        gold: {
          DEFAULT: '#d4a853',
          dark: '#c9952e',
        },
      },
      fontFamily: {
        heading: ['var(--font-space-grotesk)', 'sans-serif'],
        body: ['var(--font-inter)', 'sans-serif'],
      },
      animation: {
        'spin-slow': 'spin 20s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
      boxShadow: {
        'gold-sm': '0 0 15px rgba(212,168,83,0.08)',
        'gold-md': '0 0 30px rgba(212,168,83,0.12)',
        'gold-lg': '0 0 50px rgba(212,168,83,0.18)',
      },
    },
  },
  plugins: [],
}

export default config
