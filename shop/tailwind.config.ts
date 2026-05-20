import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          rose:  '#c9848a',
          blush: '#f0d5d7',
          pale:  '#fdf0f1',
          cream: '#fdf5f0',
          dark:  '#3d2b2b',
          muted: '#9a7878',
          sage:  '#8a9e88',
        },
      },
      fontFamily: {
        display: ['var(--font-cormorant)', 'Georgia', 'serif'],
        sans:    ['var(--font-jost)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 2px 4px rgba(201,132,138,0.06), 0 8px 20px rgba(61,43,43,0.06)',
        'card-hover': '0 4px 8px rgba(201,132,138,0.1), 0 16px 40px rgba(61,43,43,0.12)',
        'soft': '0 1px 3px rgba(61,43,43,0.06), 0 4px 12px rgba(61,43,43,0.06)',
      },
      backgroundImage: {
        'hero-gradient': `
          radial-gradient(ellipse at 18% 38%, rgba(233,176,182,0.5) 0%, transparent 52%),
          radial-gradient(ellipse at 82% 22%, rgba(240,213,215,0.4) 0%, transparent 48%),
          radial-gradient(ellipse at 52% 82%, rgba(201,132,138,0.22) 0%, transparent 42%)
        `,
      },
      animation: {
        'marquee': 'marquee 28s linear infinite',
        'fade-up': 'fadeUp 0.6s ease both',
        'bobble': 'bobble 2.2s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to:   { transform: 'translateX(-50%)' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        bobble: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%':      { transform: 'translateY(6px)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
