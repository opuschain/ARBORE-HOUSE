import type { MetadataRoute } from 'next';

import { getAllPieceSlugs } from '@/lib/pieces';
import { absoluteUrl } from '@/lib/seo';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const slugs = await getAllPieceSlugs();
  const staticPaths = ['/', '/works', '/studio', '/commission', '/contact'];

  return [
    ...staticPaths.map((path) => ({
      url: absoluteUrl(path),
      lastModified: new Date(),
    })),
    ...slugs.map((slug) => ({
      url: absoluteUrl(`/works/${slug}`),
      lastModified: new Date(),
    })),
  ];
}
