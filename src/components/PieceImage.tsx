import Image from 'next/image';

import { imageUrl, type PieceImage as PieceImageType } from '@/sanity/image';

type Props = {
  image: PieceImageType;
  sizes: string;
  priority?: boolean;
  className?: string;
  // Largest width we expect to render at, used for the source.
  width?: number;
};

// Renders a piece photograph inside an aspect-ratio container to avoid layout
// shift. Sample (static SVG) images bypass the optimizer; Sanity images are
// served via Next's image optimizer (AVIF/WebP, responsive srcset) with a
// blur-up LQIP placeholder.
export function PieceImage({
  image,
  sizes,
  priority = false,
  className = '',
  width = 1920,
}: Props) {
  const src = imageUrl(image, width);
  const isStatic = Boolean(image.url);

  if (!src) {
    return <div className={`bg-charcoal-700 ${className}`} aria-hidden />;
  }

  return (
    <Image
      src={src}
      alt={image.alt || ''}
      fill
      sizes={sizes}
      priority={priority}
      loading={priority ? undefined : 'lazy'}
      unoptimized={isStatic}
      placeholder={image.lqip ? 'blur' : 'empty'}
      blurDataURL={image.lqip}
      className={`object-cover ${className}`}
    />
  );
}
