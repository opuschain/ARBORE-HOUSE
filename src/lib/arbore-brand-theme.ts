/**
 * ARBORE HOUSE — Tailwind Theme Extension
 *
 * Merge this into your existing tailwind.config.ts under `theme.extend`.
 * Usage: bg-charcoal, text-bone, text-timber, text-fog, font-heading, font-body, etc.
 */

export const arboreBrandTheme = {
  colors: {
    charcoal: '#1a1a18',
    bone: '#f5f0e8',
    timber: '#8B6944',
    ash: '#3a3835',
    fog: '#c8c0b4',
    ink: '#0d0d0c',
  },
  fontFamily: {
    heading: ["'Cormorant Garamond'", 'Georgia', 'serif'],
    body: ["'Inter'", '-apple-system', 'sans-serif'],
  },
  fontSize: {
    // [fontSize, { lineHeight, letterSpacing }]
    'display': ['clamp(2.625rem, 5vw, 3.5rem)', { lineHeight: '1.2', letterSpacing: '0.02em' }],
    'h2': ['clamp(1.75rem, 3vw, 2.25rem)', { lineHeight: '1.2', letterSpacing: '0.02em' }],
    'h3': ['clamp(1.25rem, 2vw, 1.5rem)', { lineHeight: '1.3', letterSpacing: '0.01em' }],
    'body': ['clamp(1rem, 1.2vw, 1.125rem)', { lineHeight: '1.65', letterSpacing: '0' }],
    'caption': ['clamp(0.8125rem, 1vw, 0.875rem)', { lineHeight: '1.5', letterSpacing: '0.02em' }],
    'wordmark': ['clamp(0.875rem, 1.5vw, 1.625rem)', { lineHeight: '1', letterSpacing: '0.14em' }],
  },
  spacing: {
    'section': 'clamp(4rem, 8vw, 8rem)',
  },
  maxWidth: {
    'content': '1200px',
    'text': '680px',
  },
  transitionDuration: {
    'hover': '250ms',
    'page': '300ms',
  },
  opacity: {
    'hover': '0.85',
  },
}

/**
 * Example integration in tailwind.config.ts:
 *
 * import { arboreBrandTheme } from './arbore-brand-theme'
 *
 * export default {
 *   theme: {
 *     extend: {
 *       ...arboreBrandTheme,
 *     },
 *   },
 * }
 */
