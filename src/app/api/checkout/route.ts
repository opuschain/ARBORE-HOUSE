import { NextResponse } from 'next/server';

import { acquisitionAmount, formatPrice } from '@/lib/format';
import { siteUrl } from '@/lib/seo';
import { getStripe } from '@/lib/stripe';
import { client } from '@/sanity/client';
import { sanityConfigured } from '@/sanity/env';
import { pieceByIdQuery } from '@/sanity/queries';
import type { Piece } from '@/sanity/types';

export const runtime = 'nodejs';

// Look a piece up by its document id (Sanity) or synthetic id (sample content).
async function findPiece(pieceId: string): Promise<Piece | null> {
  if (sanityConfigured && client) {
    return client.fetch<Piece | null>(pieceByIdQuery, { id: pieceId });
  }
  const { samplePieces } = await import('@/sanity/sampleData');
  return samplePieces.find((p) => p._id === pieceId) ?? null;
}

export async function POST(request: Request) {
  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json(
      { error: 'Payments are not configured in this environment.' },
      { status: 503 }
    );
  }

  let body: {
    pieceId?: string;
    name?: string;
    email?: string;
    phone?: string;
    deliveryLocation?: string;
  };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }

  const { pieceId, name, email, phone, deliveryLocation } = body;
  if (!pieceId || !name || !email || !deliveryLocation) {
    return NextResponse.json({ error: 'Missing required details.' }, { status: 400 });
  }

  const piece = await findPiece(pieceId);
  if (!piece) {
    return NextResponse.json({ error: 'Piece not found.' }, { status: 404 });
  }
  if (piece.status !== 'available') {
    return NextResponse.json({ error: 'This piece is no longer available.' }, { status: 409 });
  }

  const amount = acquisitionAmount(piece);
  if (amount == null) {
    return NextResponse.json({ error: 'This piece cannot be acquired online.' }, { status: 409 });
  }

  const isDeposit = piece.paymentModel === 'deposit';
  const base = siteUrl();

  const lineItem: import('stripe').Stripe.Checkout.SessionCreateParams.LineItem =
    piece.stripePriceId
      ? { price: piece.stripePriceId, quantity: 1 }
      : {
          quantity: 1,
          price_data: {
            currency: 'aud',
            unit_amount: amount * 100,
            product_data: {
              name: isDeposit ? `${piece.title} — Deposit` : piece.title,
              description: isDeposit
                ? `${piece.depositPercentage ?? 30}% deposit to secure. Full price ${formatPrice(
                    piece.price ?? amount
                  )}.`
                : undefined,
            },
          },
        };

  try {
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      currency: 'aud',
      line_items: [lineItem],
      customer_email: email,
      phone_number_collection: { enabled: true },
      success_url: `${base}/acquisition/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${base}/acquisition/cancelled`,
      metadata: {
        pieceId: piece._id,
        pieceSlug: piece.slug,
        pieceTitle: piece.title,
        buyerName: name,
        buyerPhone: phone ?? '',
        deliveryLocation,
        paymentModel: piece.paymentModel,
        fullPrice: String(piece.price ?? ''),
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error('Stripe checkout error', err);
    return NextResponse.json({ error: 'Unable to start checkout.' }, { status: 500 });
  }
}
