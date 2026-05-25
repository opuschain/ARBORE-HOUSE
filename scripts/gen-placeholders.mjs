// Generates warm-charcoal SVG placeholders so the site renders with sample
// content before real photography is loaded into Sanity. Not used in production.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = resolve(here, '../public/sample');
mkdirSync(outDir, { recursive: true });

const pieces = [
  { slug: 'root-table-i', label: 'Root Table I', tone: '#2a2620' },
  { slug: 'root-table-ii', label: 'Root Table II', tone: '#262722' },
  { slug: 'the-willunga-stump', label: 'The Willunga Stump', tone: '#2c2620' },
  { slug: 'root-console', label: 'Root Console', tone: '#24221d' },
  { slug: 'slab-dining-i', label: 'Slab Dining I', tone: '#23211c' },
  { slug: 'slab-coffee-i', label: 'Slab Coffee I', tone: '#26231e' },
  { slug: 'studio-1', label: 'The Workshop', tone: '#211f1a' },
  { slug: 'studio-2', label: 'Salvaged Redgum', tone: '#252019' },
  { slug: 'studio-3', label: 'Fleurieu Peninsula', tone: '#1f1d18' },
];

const svg = (label, tone, w, h, idx) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <radialGradient id="g" cx="42%" cy="38%" r="80%">
      <stop offset="0%" stop-color="${tone}"/>
      <stop offset="100%" stop-color="#15140f"/>
    </radialGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#g)"/>
  <text x="50%" y="50%" fill="#cfc9bd" font-family="Georgia, serif" font-size="${Math.round(w / 26)}" letter-spacing="2" text-anchor="middle" dominant-baseline="middle" opacity="0.55">${label}</text>
  <text x="50%" y="${h - 28}" fill="#9a958a" font-family="Georgia, serif" font-size="${Math.round(w / 60)}" letter-spacing="3" text-anchor="middle" opacity="0.4">ARBORÉ HOUSE — view ${idx}</text>
</svg>`;

for (const p of pieces) {
  for (let i = 1; i <= 4; i++) {
    writeFileSync(resolve(outDir, `${p.slug}-${i}.svg`), svg(p.label, p.tone, 1600, 1100, i));
  }
}

console.log(`Wrote placeholders for ${pieces.length} pieces to public/sample`);
