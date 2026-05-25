export const SITE_NAME = 'Arboré House';
export const SITE_DESCRIPTION =
  'Sculptural furniture from salvaged Eucalyptus camaldulensis. Made by hand on the Fleurieu Peninsula, South Australia.';

export function siteUrl(): string {
  return (
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'https://arborehouse.com.au'
  );
}

export function absoluteUrl(path: string): string {
  return `${siteUrl()}${path.startsWith('/') ? path : `/${path}`}`;
}
