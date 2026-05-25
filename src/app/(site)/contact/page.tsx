import type { Metadata } from 'next';
import { Suspense } from 'react';

import { ContactForm } from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Enquire about a piece, discuss a commission, or get in touch with Arboré House on the Fleurieu Peninsula.',
};

const EMAIL = 'studio@arborehouse.com.au';
const INSTAGRAM_URL = 'https://instagram.com/arborehouse';

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-content px-6 pb-24 pt-36 md:px-10 md:pt-44">
      <div className="grid grid-cols-1 gap-16 lg:grid-cols-[minmax(0,32rem)_1fr]">
        <div>
          <h1 className="font-serif text-5xl text-bone md:text-6xl">Contact</h1>
          <div className="mt-10 space-y-6 font-sans text-body text-bone/70">
            <p>
              For enquiries about an available piece, a commission, or editorial press,
              please use the form. Every message reaches the studio directly.
            </p>
            <dl className="space-y-4 border-t border-line/60 pt-6">
              <div>
                <dt className="text-xs uppercase tracking-[0.16em] text-bone/45">Studio</dt>
                <dd className="mt-1">Fleurieu Peninsula, South Australia</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.16em] text-bone/45">Email</dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${EMAIL}`}
                    className="transition-opacity duration-250 hover:opacity-85"
                  >
                    {EMAIL}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.16em] text-bone/45">
                  Instagram
                </dt>
                <dd className="mt-1">
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-opacity duration-250 hover:opacity-85"
                  >
                    @arborehouse
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div>
          <Suspense fallback={null}>
            <ContactForm />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
