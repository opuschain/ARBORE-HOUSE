import Link from 'next/link';

import { PieceCard } from '@/components/PieceCard';
import { PieceImage } from '@/components/PieceImage';
import { getFeaturedPieces, getPageContent } from '@/lib/pieces';

export const revalidate = 60;

export default async function HomePage() {
  const [featured, content] = await Promise.all([
    getFeaturedPieces(),
    getPageContent(),
  ]);

  // Lead with the signature root work: the hero is the first available
  // sculpture, falling back to the first featured piece.
  const hero =
    featured.find((p) => p.category === 'sculpture' && p.status === 'available') ??
    featured[0];

  return (
    <>
      <section className="relative h-svh min-h-[600px] w-full">
        {hero?.images?.[0] && (
          <PieceImage
            image={hero.images[0]}
            sizes="100vw"
            priority
            width={2400}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/10 to-charcoal/30" />
      </section>

      <section className="mx-auto max-w-prose px-6 py-28 text-center md:py-36">
        <p className="font-serif text-3xl leading-snug tracking-wide text-bone md:text-4xl">
          {content.homeBrandStatement}
        </p>
      </section>

      {featured.length > 0 && (
        <section className="mx-auto max-w-content px-6 pb-24 md:px-10">
          <div className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2">
            {featured.map((piece, i) => (
              <PieceCard key={piece._id} piece={piece} priority={i < 2} />
            ))}
          </div>
          <div className="mt-20 text-center">
            <Link href="/works" className="btn-quiet">
              View All Works
            </Link>
          </div>
        </section>
      )}
    </>
  );
}
