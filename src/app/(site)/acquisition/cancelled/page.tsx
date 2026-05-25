import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Cancelled',
  robots: { index: false },
};

export default function AcquisitionCancelledPage() {
  return (
    <div className="mx-auto flex min-h-svh max-w-prose flex-col items-center justify-center px-6 text-center">
      <h1 className="font-serif text-4xl text-bone md:text-5xl">No payment was taken.</h1>
      <p className="mt-6 font-sans text-body text-bone/75">
        The piece is still available. If you have any questions, please get in touch — I&rsquo;m
        happy to talk through it.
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
