import type { Metadata } from 'next';

import { PieceImage } from '@/components/PieceImage';
import { StatusBadge } from '@/components/StatusBadge';
import { getAllPieces } from '@/lib/pieces';
import type { Piece } from '@/sanity/types';
import Link from 'next/link';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Works',
  description:
    'Sculptural root tables and live edge slab work from Arboré House. Each piece is one of one.',
};

function WorkRow({ piece, priority }: { piece: Piece; priority: boolean }) {
  const cover = piece.images?.[0];
  return (
    <Link
      href={`/works/${piece.slug}`}
      className="group block transition-opacity duration-250 hover:opacity-85"
    >
      <div className="relative aspect-[3/2] w-full overflow-hidden bg-charcoal-700">
        {cover && (
          <PieceImage
            image={cover}
            sizes="(min-width: 1024px) 50vw, 100vw"
            priority={priority}
          />
        )}
      </div>
      <div className="mt-5 flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <div>
          <h3 className="font-serif text-3xl text-bone">{piece.title}</h3>
          <dl className="mt-2 space-y-0.5 font-sans text-sm text-bone/50">
            {piece.timberSpecies && <dd>{piece.timberSpecies}</dd>}
            {piece.dimensions && <dd>{piece.dimensions}</dd>}
          </dl>
        </div>
        <div className="md:pt-2">
          <StatusBadge status={piece.status} />
        </div>
      </div>
    </Link>
  );
}

export default async function WorksPage() {
  const pieces = await getAllPieces();
  const sculptures = pieces.filter((p) => p.category === 'sculpture');
  const slabs = pieces.filter((p) => p.category === 'slab');

  const sections: { title: string; subtitle: string; items: Piece[] }[] = [
    {
      title: 'Sculptural Root Tables',
      subtitle: 'Redgum root systems, hand-shaped, supporting tempered glass.',
      items: sculptures,
    },
    {
      title: 'Live Edge Slab Tables',
      subtitle: 'Redgum slabs with muted resin edges on steel bases.',
      items: slabs,
    },
  ];

  return (
    <div className="mx-auto max-w-content px-6 pb-24 pt-36 md:px-10 md:pt-44">
      {sections.map(
        (section) =>
          section.items.length > 0 && (
            <section key={section.title} className="mb-28 last:mb-0">
              <header className="mb-12 border-b border-line/60 pb-6">
                <h2 className="font-serif text-4xl text-bone md:text-5xl">
                  {section.title}
                </h2>
                <p className="mt-3 font-sans text-body text-bone/55">
                  {section.subtitle}
                </p>
              </header>
              <div className="grid grid-cols-1 gap-x-12 gap-y-20 lg:grid-cols-2">
                {section.items.map((piece, i) => (
                  <WorkRow key={piece._id} piece={piece} priority={i < 2} />
                ))}
              </div>
            </section>
          )
      )}
    </div>
  );
}
