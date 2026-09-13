import type { Config } from 'tailwindcss';

// Brand tokens (see src/lib/brand.ts / src/lib/arbore-brand-theme.ts) are
// merged in below field-by-field rather than spread wholesale, because the
// site already has richer nested `charcoal`/`bone` shades and a `line`
// hairline-border color in active use (bg-charcoal-700/800/900,
// border-line, etc.) that a flat overwrite of `colors` would clobber.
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
        // Brand accent + secondary tones.
        timber: '#8B6944',
        ash: '#3a3835',
        fog: '#c8c0b4',
        ink: '#0d0d0c',
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'Inter', 'Helvetica Neue', 'sans-serif'],
        // Brand aliases — same self-hosted fonts, brand-package naming.
        heading: ['var(--font-serif)', 'Cormorant Garamond', 'Georgia', 'serif'],
        body: ['var(--font-sans)', 'Inter', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        'wide-heading': '0.04em',
      },
      maxWidth: {
        content: '1400px',
        prose: '40rem',
        // Brand package's narrower measure for long-form body copy.
        text: '680px',
      },
      transitionDuration: {
        250: '250ms',
        hover: '250ms',
        page: '300ms',
      },
      opacity: {
        hover: '0.85',
      },
      spacing: {
        section: 'clamp(4rem, 8vw, 8rem)',
      },
      fontSize: {
        body: ['clamp(1rem, 1.2vw, 1.125rem)', { lineHeight: '1.65', letterSpacing: '0' }],
        display: ['clamp(2.625rem, 5vw, 3.5rem)', { lineHeight: '1.2', letterSpacing: '0.02em' }],
        h2: ['clamp(1.75rem, 3vw, 2.25rem)', { lineHeight: '1.2', letterSpacing: '0.02em' }],
        h3: ['clamp(1.25rem, 2vw, 1.5rem)', { lineHeight: '1.3', letterSpacing: '0.01em' }],
        caption: ['clamp(0.8125rem, 1vw, 0.875rem)', { lineHeight: '1.5', letterSpacing: '0.02em' }],
        wordmark: ['clamp(0.875rem, 1.5vw, 1.625rem)', { lineHeight: '1', letterSpacing: '0.14em' }],
      },
    },
  },
  plugins: [],
};

export default config;
