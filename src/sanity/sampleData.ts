import type { PortableTextBlock } from '@portabletext/react';

import type { PageContent, Piece } from './types';

// Built-in content used when no Sanity project is configured, so the design
// can be developed and reviewed before real photography and copy are loaded.

function block(text: string): PortableTextBlock {
  return {
    _type: 'block',
    _key: Math.random().toString(36).slice(2),
    style: 'normal',
    markDefs: [],
    children: [{ _type: 'span', _key: 'a', text, marks: [] }],
  } as PortableTextBlock;
}

function images(slug: string, count: number, altBase: string) {
  return Array.from({ length: count }, (_, i) => ({
    url: `/sample/${slug}-${i + 1}.svg`,
    alt: `${altBase} — view ${i + 1}`,
  }));
}

export const samplePieces: Piece[] = [
  {
    _id: 'sample-root-i',
    title: 'Root Table I',
    slug: 'root-table-i',
    category: 'sculpture',
    status: 'available',
    price: 14500,
    paymentModel: 'deposit',
    depositPercentage: 30,
    description: [
      block(
        'A single redgum root system salvaged from a fallen tree near Willunga, hand-shaped over several months and finished to a deep lustre. The tempered glass top floats above the form, leaving the structure fully visible from every angle.'
      ),
      block(
        'The piece is one of one. Its shape is dictated entirely by the root it was made from and cannot be repeated.'
      ),
    ],
    timberSpecies: 'Eucalyptus camaldulensis (River Redgum)',
    dimensions: '1300 × 800 × 420mm (L × W × H)',
    materials: 'Salvaged redgum root, hand-finished oil and wax',
    baseDetails: '15mm tempered glass top, polished edge',
    images: images('root-table-i', 4, 'Root Table I'),
    order: 1,
    featured: true,
  },
  {
    _id: 'sample-root-ii',
    title: 'Root Table II',
    slug: 'root-table-ii',
    category: 'sculpture',
    status: 'available',
    price: 16800,
    paymentModel: 'full',
    description: [
      block(
        'A larger root form with a pronounced architectural cavity, salvaged from the Fleurieu Peninsula. The finish follows the grain into the deepest recesses of the structure.'
      ),
    ],
    timberSpecies: 'Eucalyptus camaldulensis (River Redgum)',
    dimensions: '1500 × 900 × 440mm (L × W × H)',
    materials: 'Salvaged redgum root, hand-finished oil and wax',
    baseDetails: '19mm tempered glass top, polished edge',
    images: images('root-table-ii', 4, 'Root Table II'),
    order: 2,
    featured: true,
  },
  {
    _id: 'sample-willunga',
    title: 'The Willunga Stump',
    slug: 'the-willunga-stump',
    category: 'sculpture',
    status: 'sold',
    paymentModel: 'full',
    description: [
      block(
        'A dense stump section with a dramatic outward flare, finished as a sculptural side table. Salvaged from a property near Willunga and acquired privately in 2024.'
      ),
    ],
    timberSpecies: 'Eucalyptus camaldulensis (River Redgum)',
    dimensions: '650 × 600 × 480mm (L × W × H)',
    materials: 'Salvaged redgum stump, hand-finished oil and wax',
    baseDetails: '12mm tempered glass top',
    images: images('the-willunga-stump', 4, 'The Willunga Stump'),
    order: 3,
    featured: true,
  },
  {
    _id: 'sample-root-console',
    title: 'Root Console',
    slug: 'root-console',
    category: 'sculpture',
    status: 'commission',
    paymentModel: 'deposit',
    depositPercentage: 30,
    description: [
      block(
        'A console-height root form commissioned for a private residence in Adelaide. Shown here as part of the body of work; it was never publicly available.'
      ),
    ],
    timberSpecies: 'Eucalyptus camaldulensis (River Redgum)',
    dimensions: '1700 × 400 × 850mm (L × W × H)',
    materials: 'Salvaged redgum root, hand-finished oil and wax',
    baseDetails: 'Shaped redgum top, oiled',
    images: images('root-console', 4, 'Root Console'),
    order: 4,
  },
  {
    _id: 'sample-slab-dining',
    title: 'Slab Dining I',
    slug: 'slab-dining-i',
    category: 'slab',
    status: 'available',
    price: 9800,
    paymentModel: 'deposit',
    depositPercentage: 30,
    description: [
      block(
        'A single redgum slab with a dark, muted resin edge on an angular black powder-coated steel base. The cross-brace geometry of the base is drawn from the line of the live edge above it.'
      ),
    ],
    timberSpecies: 'Eucalyptus camaldulensis (River Redgum)',
    dimensions: '2400 × 1050 × 740mm (L × W × H)',
    materials: 'Redgum slab, dark epoxy resin edge',
    baseDetails: 'Black powder-coated steel, angular cross-brace',
    images: images('slab-dining-i', 4, 'Slab Dining I'),
    order: 1,
    featured: true,
  },
  {
    _id: 'sample-slab-coffee',
    title: 'Slab Coffee I',
    slug: 'slab-coffee-i',
    category: 'slab',
    status: 'sold',
    paymentModel: 'full',
    description: [
      block(
        'A low slab coffee table with a muted resin edge on a compact steel base. Acquired privately.'
      ),
    ],
    timberSpecies: 'Eucalyptus camaldulensis (River Redgum)',
    dimensions: '1200 × 700 × 380mm (L × W × H)',
    materials: 'Redgum slab, dark epoxy resin edge',
    baseDetails: 'Black powder-coated steel',
    images: images('slab-coffee-i', 4, 'Slab Coffee I'),
    order: 2,
  },
];

export const samplePageContent: PageContent = {
  homeBrandStatement:
    'Sculptural furniture from salvaged Eucalyptus camaldulensis. Made by hand on the Fleurieu Peninsula.',
  studioBody: [
    block(
      'I make furniture from salvaged redgum on the Fleurieu Peninsula, south of Adelaide. Most of what I work with comes from trees that have already fallen — root systems and stumps that would otherwise be burnt or buried.'
    ),
    block(
      'The root tables begin with the form that is already there. I spend weeks reading a root system before I cut anything, working out how it wants to sit and where the glass should float. No two are alike, because no two roots are alike.'
    ),
    block(
      'The slab work is more deliberate — selecting grain, setting a muted resin edge, building a steel base that holds the timber without competing with it. Both lines come from the same place: a respect for the material and a dislike of waste.'
    ),
  ],
  studioImages: [
    { url: '/sample/studio-1-1.svg', alt: 'The workshop on the Fleurieu Peninsula' },
    { url: '/sample/studio-2-1.svg', alt: 'Salvaged redgum root before finishing' },
    { url: '/sample/studio-3-1.svg', alt: 'The Fleurieu Peninsula landscape' },
  ],
  commissionBody: [
    block(
      'Most pieces begin with a conversation. If you have seen something here, or have a space in mind, the first step is simply to get in touch and tell me about it.'
    ),
    block(
      'From there the process is usually: an initial conversation, a site visit or brief, concept and timber selection, the build — typically twelve to twenty weeks — and finally delivery and installation.'
    ),
    block(
      'Commissions generally require a thirty percent deposit to begin, with the balance invoiced on completion. There is no fixed catalogue and no configurator; each piece is worked out in conversation.'
    ),
  ],
};
