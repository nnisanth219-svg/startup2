/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'bg-primary': '#0a0e1a',
        'bg-card': '#151923',
        'bg-card-hover': '#1a1f2a',
        'purple': '#8b5cf6',
        'purple-dim': 'rgba(139, 92, 246, 0.15)',
        'amber': '#f59e0b',
        'amber-dim': 'rgba(245, 158, 11, 0.15)',
        'white-brand': '#f8fafc',
        'white-muted': 'rgba(248, 250, 252, 0.5)',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['Space Mono', 'monospace'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '3rem',
      },
      animation: {
        'purple-pulse': 'purplePulse 2.5s ease-in-out infinite',
        'dot-pulse': 'dotPulse 2s ease-in-out infinite',
        'marquee': 'marqueeScroll 25s linear infinite',
      },
    },
  },
  plugins: [],
};