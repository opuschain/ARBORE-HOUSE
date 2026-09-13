/**
 * ARBORE HOUSE — Brand Constants
 * Single source of truth for the complete brand identity system.
 * Import this wherever brand values are needed.
 */

export const brand = {
  name: 'Arboré House',
  tagline: 'Sculptural furniture from salvaged Australian timber.',
  location: 'Fleurieu Peninsula, South Australia',

  colors: {
    // Primary palette
    charcoal: '#1a1a18',    // Primary background — deep, warm black
    bone: '#f5f0e8',        // Primary text and logo — warm off-white
    timber: '#8B6944',      // Accent — muted brown from oiled redgum

    // Secondary palette
    ash: '#3a3835',         // Lighter charcoal — card backgrounds, secondary sections
    fog: '#c8c0b4',         // Warm grey — captions, metadata, secondary text
    ink: '#0d0d0c',         // True near-black — print applications only
  },

  fonts: {
    heading: {
      family: "'Cormorant Garamond', Georgia, serif",
      weight: 600,
      letterSpacing: '0.02em',
      lineHeight: 1.2,
    },
    body: {
      family: "'Inter', -apple-system, sans-serif",
      weight: 400,
      letterSpacing: 'normal',
      lineHeight: 1.65,
    },
    caption: {
      family: "'Inter', -apple-system, sans-serif",
      weight: 400,
      letterSpacing: '0.02em',
      lineHeight: 1.5,
    },
    wordmark: {
      family: "'Cormorant Garamond', Georgia, serif",
      weight: 600,
      letterSpacing: '0.14em',
      lineHeight: 1,
    },
  },

  // Type scale (px values — use rem in implementation)
  typeScale: {
    h1: { min: 42, max: 56 },     // Page titles, piece names
    h2: { min: 28, max: 36 },     // Section headings
    h3: { min: 20, max: 24 },     // Subheadings
    body: { min: 16, max: 18 },   // Body text
    caption: { min: 13, max: 14 }, // Metadata, dimensions, status labels
    wordmark: { min: 14, max: 26 }, // Logo in header
  },

  // Interaction
  transitions: {
    hover: { opacity: 0.85, duration: '250ms', easing: 'ease' },
    page: { duration: '300ms', easing: 'ease-in-out' },
  },

  // Spacing philosophy: generous. These are minimums.
  spacing: {
    sectionGap: 'clamp(4rem, 8vw, 8rem)',
    contentMaxWidth: '1200px',
    textMaxWidth: '680px',
    imageGap: 'clamp(1rem, 2vw, 2rem)',
  },
} as const

export type BrandColors = keyof typeof brand.colors
