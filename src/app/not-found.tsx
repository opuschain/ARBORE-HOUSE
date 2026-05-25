import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-svh max-w-prose flex-col items-center justify-center px-6 text-center">
      <h1 className="font-serif text-5xl text-bone">Not found</h1>
      <p className="mt-6 font-sans text-body text-bone/70">
        The page you&rsquo;re looking for isn&rsquo;t here.
      </p>
      <div className="mt-10">
        <Link href="/works" className="btn-quiet">
          View the Works
        </Link>
      </div>
    </div>
  );
}
