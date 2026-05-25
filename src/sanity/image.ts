import createImageUrlBuilder from '@sanity/image-url';
import type { Image } from 'sanity';

import { dataset, projectId, sanityConfigured } from './env';

const builder = sanityConfigured
  ? createImageUrlBuilder({ projectId, dataset })
  : null;

export type PieceImage = {
  // A Sanity image reference, or a plain URL when using sample content.
  asset?: Image['asset'];
  _type?: string;
  url?: string;
  alt?: string;
  lqip?: string;
};

// Returns a CDN URL at the requested width. Falls back to the raw url for
// sample content (which references static files rather than Sanity assets).
export function imageUrl(image: PieceImage, width: number): string {
  if (image.url) return image.url;
  if (builder && image.asset) {
    return builder
      .image(image as Image)
      .width(width)
      .auto('format')
      .fit('max')
      .url();
  }
  return '';
}

const SRCSET_WIDTHS = [640, 1280, 1920];

export function buildSrcSet(image: PieceImage): string | undefined {
  if (image.url) return undefined; // static sample images: single source
  if (!builder || !image.asset) return undefined;
  return SRCSET_WIDTHS.map((w) => `${imageUrl(image, w)} ${w}w`).join(', ');
}
