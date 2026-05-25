import type { Metadata } from 'next';

import { PieceImage } from '@/components/PieceImage';
import { PortableText } from '@/components/PortableText';
import { getPageContent } from '@/lib/pieces';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Studio',
  description:
    'Arboré House is a furniture studio on the Fleurieu Peninsula, South Australia, working in salvaged redgum.',
};

export default async function StudioPage() {
  const content = await getPageContent();
  return (
    <div className="mx-auto max-w-content px-6 pb-24 pt-36 md:px-10 md:pt-44">
      <header className="mb-16 max-w-prose">
        <h1 className="font-serif text-5xl text-bone md:text-6xl">Studio</h1>
        <p className="mt-4 font-sans text-body text-bone/55">
          Fleurieu Peninsula, South Australia
        </p>
      </header>

      <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1fr_minmax(0,38rem)]">
        <div className="prose-bone order-2 max-w-prose lg:order-1">
          <PortableText value={content.studioBody} />
        </div>

        {content.studioImages?.[0] && (
          <div className="order-1 lg:order-2">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-charcoal-700">
              <PieceImage
                image={content.studioImages[0]}
                sizes="(min-width: 1024px) 38rem, 100vw"
                priority
              />
            </div>
          </div>
        )}
      </div>

      {content.studioImages && content.studioImages.length > 1 && (
        <div className="mt-16 grid grid-cols-1 gap-3 md:grid-cols-2">
          {content.studioImages.slice(1).map((image, i) => (
            <div
              key={i}
              className="relative aspect-[3/2] w-full overflow-hidden bg-charcoal-700"
            >
              <PieceImage image={image} sizes="(min-width: 768px) 50vw, 100vw" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
