/**
 * ARBORE HOUSE — Logo Component
 *
 * Two variants:
 * - "wordmark" (default): Full "ARBORÉ HOUSE" text — used in the site header and footer
 * - "monogram": "AH" ligature — used as favicon, Instagram profile, maker's mark, small applications
 *
 * Always renders in currentColor so it inherits from its parent.
 * On dark backgrounds, wrap in a light-colored container.
 *
 * Font is set via var(--font-serif) — the project's self-hosted Cormorant
 * Garamond (see src/app/layout.tsx) — with the same static fallback stack
 * the brand package specifies, so the mark renders in the real typeface
 * rather than the Georgia fallback.
 */

interface LogoProps {
  variant?: 'wordmark' | 'monogram'
  className?: string
  /** Height in pixels or CSS value. Width scales proportionally. */
  height?: number | string
}

const FONT_FAMILY = 'var(--font-serif), Cormorant Garamond, Georgia, serif';

export function Logo({ variant = 'wordmark', className = '', height }: LogoProps) {
  const style = height ? { height: typeof height === 'number' ? `${height}px` : height } : undefined

  if (variant === 'monogram') {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 64"
        fill="currentColor"
        className={className}
        style={style}
        aria-label="Arboré House"
        role="img"
      >
        <text
          x="6"
          y="48"
          fontSize="46"
          fontFamily={FONT_FAMILY}
          fontWeight="600"
          letterSpacing="0.04em"
        >
          AH
        </text>
      </svg>
    )
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 480 32"
      fill="currentColor"
      className={className}
      style={style}
      aria-label="Arboré House"
      role="img"
    >
      <text
        x="0"
        y="25"
        fontSize="26"
        fontFamily={FONT_FAMILY}
        fontWeight="600"
        letterSpacing="0.14em"
      >
        ARBORÉ
      </text>
      <text
        x="196"
        y="25"
        fontSize="26"
        fontFamily={FONT_FAMILY}
        fontWeight="600"
        letterSpacing="0.14em"
      >
        HOUSE
      </text>
    </svg>
  )
}
