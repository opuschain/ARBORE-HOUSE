import Link from 'next/link';

import { Logo } from './Logo';

const NAV = [
  { href: '/works', label: 'Works' },
  { href: '/studio', label: 'Studio' },
  { href: '/commission', label: 'Commission' },
  { href: '/contact', label: 'Contact' },
];

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="bg-gradient-to-b from-charcoal/90 to-transparent">
        <div className="mx-auto flex max-w-content items-center justify-between px-6 py-6 md:px-10">
          <Link
            href="/"
            className="text-bone transition-opacity duration-250 hover:opacity-85"
          >
            <Logo variant="wordmark" className="h-5 w-auto md:h-6" />
          </Link>
          <nav aria-label="Primary">
            <ul className="flex items-center gap-6 font-sans text-xs uppercase tracking-[0.16em] text-bone/80 md:gap-9 md:text-sm">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-opacity duration-250 hover:opacity-85"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
