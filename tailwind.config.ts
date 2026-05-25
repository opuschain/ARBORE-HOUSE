import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/app/**/*.{ts,tsx,mdx}',
    './src/components/**/*.{ts,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // The palette of the timber itself — deep charcoal and warm off-white.
        charcoal: {
          DEFAULT: '#1a1a18',
          900: '#141412',
          800: '#1a1a18',
          700: '#242420',
          600: '#2f2e2a',
        },
        bone: {
          DEFAULT: '#f5f0e8',
          muted: '#cfc9bd',
          dim: '#9a958a',
        },
        line: '#34332e',
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'Inter', 'Helvetica Neue', 'sans-serif'],
      },
      letterSpacing: {
        'wide-heading': '0.04em',
      },
      maxWidth: {
        content: '1400px',
        prose: '40rem',
      },
      transitionDuration: {
        250: '250ms',
      },
      fontSize: {
        body: ['1.0625rem', { lineHeight: '1.65' }],
      },
    },
  },
  plugins: [],
};

export default config;
