import { ImageResponse } from 'next/og';

// Renders the "AH" monogram on the brand charcoal ground as the site
// favicon — avoids depending on an external favicon generator. See
// apple-icon.tsx for the larger touch-icon variant.
export const size = { width: 64, height: 64 };
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#1a1a18',
          color: '#f5f0e8',
          fontFamily: 'Georgia, serif',
          fontWeight: 600,
          fontSize: 34,
          letterSpacing: 1,
        }}
      >
        AH
      </div>
    ),
    { ...size }
  );
}
