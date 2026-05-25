import type { Metadata } from 'next';
import Link from 'next/link';

import { PortableText } from '@/components/PortableText';
import { getPageContent } from '@/lib/pieces';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Commission',
  description:
    'How a commission with Arboré House works — from first conversation to delivery and installation.',
};

const STEPS = [
  { n: '01', label: 'Initial conversation' },
  { n: '02', label: 'Site visit or brief' },
  { n: '03', label: 'Concept and timber selection' },
  { n: '04', label: 'Build — twelve to twenty weeks' },
  { n: '05', label: 'Delivery and installation' },
];

export default async function CommissionPage() {
  const content = await getPageContent();
  return (
    <div className="mx-auto max-w-content px-6 pb-24 pt-36 md:px-10 md:pt-44">
      <header className="mb-16 max-w-prose">
        <h1 className="font-serif text-5xl text-bone md:text-6xl">Commission</h1>
      </header>

      <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
        <div className="prose-bone max-w-prose">
          <PortableText value={content.commissionBody} />
          <div className="mt-10">
            <Link href="/contact?type=commission" className="btn-quiet">
              Start a Conversation
            </Link>
          </div>
        </div>

        <ol className="space-y-px self-start border-t border-line/60">
          {STEPS.map((step) => (
            <li
              key={step.n}
              className="flex items-baseline gap-6 border-b border-line/60 py-6"
            >
              <span className="font-serif text-xl text-bone/40">{step.n}</span>
              <span className="font-sans text-body text-bone/85">{step.label}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
