import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { PieceActions } from '@/components/PieceActions';
import { PieceImage } from '@/components/PieceImage';
import { PortableText } from '@/components/PortableText';
import { StatusBadge } from '@/components/StatusBadge';
import { acquisitionAmount, formatPrice, statusLabel } from '@/lib/format';
import { getAllPieceSlugs, getPieceBySlug } from '@/lib/pieces';
import { absoluteUrl } from '@/lib/seo';
import { imageUrl } from '@/sanity/image';

export const revalidate = 60;

export async function generateStaticParams() {
  const slugs = await getAllPieceSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const piece = await getPieceBySlug(params.slug);
  if (!piece) return {};
  const cover = piece.images?.[0];
  const ogImage = cover ? imageUrl(cover, 1200) : undefined;
  return {
    title: piece.title,
    description: `${piece.title} — ${piece.timberSpecies ?? 'Redgum'}. ${statusLabel(piece.status)}.`,
    alternates: { canonical: absoluteUrl(`/works/${piece.slug}`) },
    openGraph: {
      title: piece.title,
      images: ogImage ? [{ url: ogImage }] : undefined,
    },
  };
}

function DetailRow({ label, value }: { label: string; value?: string }) {
  if (!value) return null;
  return (
    <div className="flex flex-col gap-1 border-b border-line/50 py-4 sm:flex-row sm:gap-8">
      <dt className="font-sans text-xs uppercase tracking-[0.16em] text-bone/45 sm:w-44 sm:shrink-0">
        {label}
      </dt>
      <dd className="font-sans text-body text-bone/85">{value}</dd>
    </div>
  );
}

export default async function PiecePage({ params }: { params: { slug: string } }) {
  const piece = await getPieceBySlug(params.slug);
  if (!piece) notFound();

  const charge = acquisitionAmount(piece);
  const cover = piece.images?.[0];

  const productJsonLd =
    piece.status === 'available' && piece.price != null
      ? {
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: piece.title,
          description: piece.timberSpecies,
          image: cover ? imageUrl(cover, 1600) : undefined,
          material: piece.timberSpecies,
          offers: {
            '@type': 'Offer',
            priceCurrency: 'AUD',
            price: piece.price,
            availability: 'https://schema.org/InStock',
            url: absoluteUrl(`/works/${piece.slug}`),
          },
        }
      : null;

  return (
    <article className="pt-28 md:pt-32">
      {productJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
        />
      )}

      {/* Vertical scroll gallery — the work is never hidden behind a click. */}
      <section className="space-y-2 md:space-y-3">
        {piece.images?.map((image, i) => (
          <div
            key={i}
            className="relative aspect-[3/2] w-full overflow-hidden bg-charcoal-700"
          >
            <PieceImage
              image={image}
              sizes="100vw"
              priority={i === 0}
              width={2400}
            />
          </div>
        ))}
      </section>

      <div className="mx-auto max-w-prose px-6 py-20 md:py-28">
        <div className="mb-6">
          <Link
            href="/works"
            className="font-sans text-xs uppercase tracking-[0.16em] text-bone/45 transition-opacity duration-250 hover:opacity-85"
          >
            ← Works
          </Link>
        </div>

        <div className="flex items-start justify-between gap-6">
          <h1 className="font-serif text-4xl text-bone md:text-5xl">{piece.title}</h1>
          <div className="pt-3">
            <StatusBadge status={piece.status} />
          </div>
        </div>

        <div className="prose-bone mt-10">
          <PortableText value={piece.description} />
        </div>

        <dl className="mt-12">
          <DetailRow label="Timber species" value={piece.timberSpecies} />
          <DetailRow label="Dimensions" value={piece.dimensions} />
          <DetailRow label="Materials" value={piece.materials} />
          <DetailRow label="Base" value={piece.baseDetails} />
        </dl>

        {piece.status === 'available' && piece.price != null && (
          <p className="mt-12 font-serif text-3xl text-bone">{formatPrice(piece.price)}</p>
        )}

        <PieceActions
          pieceId={piece._id}
          slug={piece.slug}
          title={piece.title}
          status={piece.status}
          price={piece.price ?? null}
          paymentModel={piece.paymentModel}
          depositPercentage={piece.depositPercentage ?? 30}
          chargeAmount={charge}
          coverImageSrc={cover ? imageUrl(cover, 1200) : ''}
          coverImageAlt={cover?.alt ?? piece.title}
        />
      </div>
    </article>
  );
}
