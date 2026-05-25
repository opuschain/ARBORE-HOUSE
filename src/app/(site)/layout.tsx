import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { SITE_DESCRIPTION, SITE_NAME, siteUrl } from '@/lib/seo';

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const localBusiness = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: siteUrl(),
    areaServed: 'AU',
    address: {
      '@type': 'PostalAddress',
      addressRegion: 'SA',
      addressLocality: 'Fleurieu Peninsula',
      addressCountry: 'AU',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
      />
      <Header />
      <main className="fade-in">{children}</main>
      <Footer />
    </>
  );
}
