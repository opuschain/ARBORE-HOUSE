import Link from 'next/link';

import type { Piece } from '@/sanity/types';

import { PieceImage } from './PieceImage';
import { StatusBadge } from './StatusBadge';

type Props = {
  piece: Piece;
  priority?: boolean;
  sizes?: string;
};

export function PieceCard({
  piece,
  priority = false,
  sizes = '(min-width: 768px) 50vw, 100vw',
}: Props) {
  const cover = piece.images?.[0];
  return (
    <Link
      href={`/works/${piece.slug}`}
      className="group block transition-opacity duration-250 hover:opacity-85"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-charcoal-700">
        {cover && <PieceImage image={cover} sizes={sizes} priority={priority} />}
      </div>
      <div className="mt-5 flex items-baseline justify-between gap-4">
        <div>
          <h3 className="font-serif text-2xl text-bone">{piece.title}</h3>
          {piece.timberSpecies && (
            <p className="mt-1 font-sans text-sm text-bone/50">{piece.timberSpecies}</p>
          )}
        </div>
        <StatusBadge status={piece.status} />
      </div>
    </Link>
  );
}
