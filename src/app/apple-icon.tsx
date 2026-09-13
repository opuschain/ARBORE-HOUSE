import { ImageResponse } from 'next/og';

// Apple touch icon — same monogram mark, larger canvas with safe-area
// padding per Apple's guidance (icon art shouldn't touch the edges).
export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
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
          fontSize: 88,
          letterSpacing: 2,
        }}
      >
        AH
      </div>
    ),
    { ...size }
  );
}
