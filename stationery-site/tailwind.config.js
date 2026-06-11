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
        deepcharcoal: '#1A1A1A',
        warmcream: '#F9F7F4',
        richslate: '#3D4856',
        burntorange: '#C65D3A',
        forestgreen: '#2D5F46',
        softgold: '#D4A574',
        charcoalsgray: '#555555',
        neutral: '#E8E5E0',
        success: '#4A7C59',
        alert: '#D9534F',
        info: '#5B8DBE',
      },
      fontFamily: {
        display: ['Inter Tight', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['Courier Prime', 'monospace'],
      },
      boxShadow: {
        'light': '0 2px 8px rgba(26,26,26,0.08)',
        'medium': '0 8px 16px rgba(26,26,26,0.12)',
        'heavy': '0 12px 24px rgba(26,26,26,0.15)',
      },
      animation: {
        'ink-drop': 'inkDrop 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        'pulse-slow': 'pulse 1.5s ease-in-out infinite',
      },
      keyframes: {
        inkDrop: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
