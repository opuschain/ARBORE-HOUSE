'use client';

import Link from 'next/link';
import { useState } from 'react';

import { formatPrice } from '@/lib/format';

type PieceActionsProps = {
  pieceId: string;
  slug: string;
  title: string;
  status: 'available' | 'sold' | 'commission';
  price: number | null;
  paymentModel: 'full' | 'deposit';
  depositPercentage: number;
  chargeAmount: number | null;
  coverImageSrc: string;
  coverImageAlt: string;
};

function enquireHref(slug: string, type: string) {
  return `/contact?piece=${encodeURIComponent(slug)}&type=${type}`;
}

export function PieceActions(props: PieceActionsProps) {
  const { slug, status } = props;
  const [open, setOpen] = useState(false);

  if (status === 'sold') {
    return (
      <div className="mt-12">
        <Link href={enquireHref(slug, 'commission')} className="btn-quiet">
          Commission a Similar Piece
        </Link>
      </div>
    );
  }

  if (status === 'commission') {
    return (
      <div className="mt-12">
        <Link href={enquireHref(slug, 'commission')} className="btn-quiet">
          Discuss a Commission
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="mt-12 flex flex-col gap-4 sm:flex-row">
        <button type="button" className="btn-quiet" onClick={() => setOpen(true)}>
          Acquire This Piece
        </button>
        <Link href={enquireHref(slug, 'piece')} className="btn-quiet">
          Enquire About This Piece
        </Link>
      </div>
      {open && <AcquisitionOverlay {...props} onClose={() => setOpen(false)} />}
    </>
  );
}

function AcquisitionOverlay({
  pieceId,
  title,
  price,
  paymentModel,
  depositPercentage,
  chargeAmount,
  coverImageSrc,
  coverImageAlt,
  onClose,
}: PieceActionsProps & { onClose: () => void }) {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError(null);
    const form = new FormData(event.currentTarget);
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pieceId,
          name: form.get('name'),
          email: form.get('email'),
          phone: form.get('phone'),
          deliveryLocation: form.get('deliveryLocation'),
        }),
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        throw new Error(data.error || 'Unable to start checkout.');
      }
      window.location.assign(data.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
      setSubmitting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-charcoal-900/90 px-4 py-10 fade-in"
      role="dialog"
      aria-modal="true"
      aria-label={`Acquire ${title}`}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg border border-line bg-charcoal-800 p-8 md:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-5 top-5 font-sans text-sm text-bone/50 transition-opacity duration-250 hover:opacity-85"
        >
          Close
        </button>

        {coverImageSrc && (
          <div className="relative mb-6 aspect-[3/2] w-full overflow-hidden bg-charcoal-700">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={coverImageSrc}
              alt={coverImageAlt}
              className="h-full w-full object-cover"
            />
          </div>
        )}

        <h2 className="font-serif text-3xl text-bone">{title}</h2>

        {price != null && (
          <div className="mt-3 font-sans text-sm text-bone/70">
            {paymentModel === 'deposit' ? (
              <p>
                {formatPrice(price)} — secure with a {depositPercentage}% deposit of{' '}
                <span className="text-bone">{formatPrice(chargeAmount ?? 0)}</span>.
                The balance is invoiced separately on completion.
              </p>
            ) : (
              <p>
                Full payment of{' '}
                <span className="text-bone">{formatPrice(chargeAmount ?? price)}</span>.
              </p>
            )}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label htmlFor="name" className="field-label">
              Full name
            </label>
            <input id="name" name="name" required className="field-input" />
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="email" className="field-label">
                Email
              </label>
              <input id="email" name="email" type="email" required className="field-input" />
            </div>
            <div>
              <label htmlFor="phone" className="field-label">
                Phone
              </label>
              <input id="phone" name="phone" className="field-input" />
            </div>
          </div>
          <div>
            <label htmlFor="deliveryLocation" className="field-label">
              Delivery location
            </label>
            <input
              id="deliveryLocation"
              name="deliveryLocation"
              required
              placeholder="Suburb, state — freight is quoted individually"
              className="field-input"
            />
          </div>

          {error && (
            <p className="font-sans text-sm text-bone/80" role="alert">
              {error}
            </p>
          )}

          <button type="submit" disabled={submitting} className="btn-quiet w-full">
            {submitting ? 'Connecting…' : 'Proceed to Payment'}
          </button>
          <p className="font-sans text-xs leading-relaxed text-bone/40">
            Payment is handled securely by Stripe. Freight for pieces of this scale is
            quoted separately after your details are received.
          </p>
        </form>
      </div>
    </div>
  );
}
