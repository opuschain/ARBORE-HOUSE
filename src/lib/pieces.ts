import { client } from '@/sanity/client';
import { sanityConfigured } from '@/sanity/env';
import {
  allPiecesQuery,
  featuredPiecesQuery,
  pageContentQuery,
  pieceBySlugQuery,
  pieceSlugsQuery,
} from '@/sanity/queries';
import { samplePageContent, samplePieces } from '@/sanity/sampleData';
import type { PageContent, Piece } from '@/sanity/types';

// Revalidate CMS-driven content periodically; the Stripe webhook also triggers
// on-demand revalidation when a piece is marked sold.
const REVALIDATE = 60;

const sortPieces = (pieces: Piece[]): Piece[] => {
  const categoryRank = (p: Piece) => (p.category === 'sculpture' ? 0 : 1);
  const statusRank = (p: Piece) =>
    p.status === 'available' ? 0 : p.status === 'sold' ? 1 : 2;
  return [...pieces].sort(
    (a, b) =>
      categoryRank(a) - categoryRank(b) ||
      statusRank(a) - statusRank(b) ||
      a.order - b.order
  );
};

export async function getAllPieces(): Promise<Piece[]> {
  if (sanityConfigured && client) {
    return client.fetch(allPiecesQuery, {}, { next: { revalidate: REVALIDATE } });
  }
  return sortPieces(samplePieces);
}

export async function getFeaturedPieces(): Promise<Piece[]> {
  if (sanityConfigured && client) {
    return client.fetch(featuredPiecesQuery, {}, { next: { revalidate: REVALIDATE } });
  }
  return sortPieces(samplePieces.filter((p) => p.featured)).slice(0, 6);
}

export async function getPieceBySlug(slug: string): Promise<Piece | null> {
  if (sanityConfigured && client) {
    return client.fetch(pieceBySlugQuery, { slug }, { next: { revalidate: REVALIDATE } });
  }
  return samplePieces.find((p) => p.slug === slug) ?? null;
}

export async function getAllPieceSlugs(): Promise<string[]> {
  if (sanityConfigured && client) {
    return client.fetch(pieceSlugsQuery, {}, { next: { revalidate: REVALIDATE } });
  }
  return samplePieces.map((p) => p.slug);
}

export async function getPageContent(): Promise<PageContent> {
  if (sanityConfigured && client) {
    const content = await client.fetch<PageContent | null>(
      pageContentQuery,
      {},
      { next: { revalidate: REVALIDATE } }
    );
    return content ?? samplePageContent;
  }
  return samplePageContent;
}
