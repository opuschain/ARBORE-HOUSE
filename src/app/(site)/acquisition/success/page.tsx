import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Secured',
  robots: { index: false },
};

export default function AcquisitionSuccessPage() {
  return (
    <div className="mx-auto flex min-h-svh max-w-prose flex-col items-center justify-center px-6 text-center">
      <h1 className="font-serif text-4xl text-bone md:text-5xl">Thank you.</h1>
      <p className="mt-6 font-sans text-body text-bone/75">
        Your piece has been secured. I&rsquo;ll be in touch directly to arrange freight
        and delivery — pieces of this scale are quoted and handled individually.
      </p>
      <p className="mt-3 font-sans text-body text-bone/55">
        A confirmation has been sent to your email.
      </p>
      <div className="mt-12 flex flex-col gap-4 sm:flex-row">
        <Link href="/works" className="btn-quiet">
          Return to Works
        </Link>
        <Link href="/contact" className="btn-quiet">
          Contact the Studio
        </Link>
      </div>
    </div>
  );
}
