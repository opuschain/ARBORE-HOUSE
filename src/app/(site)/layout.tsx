import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { businessJsonLd } from '@/lib/brand-metadata';

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd) }}
      />
      <Header />
      <main className="fade-in">{children}</main>
      <Footer />
    </>
  );
}
