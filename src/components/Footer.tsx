import Link from 'next/link';

import { Logo } from './Logo';

const INSTAGRAM_URL = 'https://instagram.com/arborehouse';
const EMAIL = 'studio@arborehouse.com.au';

export function Footer() {
  return (
    <footer className="border-t border-line/60 mt-32">
      <div className="mx-auto flex max-w-content flex-col gap-6 px-6 py-12 md:flex-row md:items-center md:justify-between md:px-10">
        <Link
          href="/"
          className="text-bone/90 transition-opacity duration-250 hover:opacity-85"
        >
          <Logo variant="wordmark" className="h-4 w-auto" />
        </Link>
        <div className="flex flex-col gap-2 font-sans text-sm text-bone/60 md:flex-row md:items-center md:gap-8">
          <a
            href={`mailto:${EMAIL}`}
            className="transition-opacity duration-250 hover:opacity-85"
          >
            {EMAIL}
          </a>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className="transition-opacity duration-250 hover:opacity-85"
          >
            Instagram
          </a>
          <span className="text-bone/40">
            © {new Date().getFullYear()} Arboré House
          </span>
        </div>
      </div>
    </footer>
  );
}
