import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import type Stripe from 'stripe';

import { sendAcquisitionEmails } from '@/lib/email';
import { formatPrice } from '@/lib/format';
import { getStripe } from '@/lib/stripe';
import { getWriteClient } from '@/sanity/client';

export const runtime = 'nodejs';
// Stripe signature verification requires the raw, unparsed body.
export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  const stripe = getStripe();
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!stripe || !secret) {
    return NextResponse.json({ error: 'Webhook not configured.' }, { status: 503 });
  }

  const signature = request.headers.get('stripe-signature');
  if (!signature) {
    return NextResponse.json({ error: 'Missing signature.' }, { status: 400 });
  }

  const payload = await request.text();
  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(payload, signature, secret);
  } catch (err) {
    console.error('Webhook signature verification failed', err);
    return NextResponse.json({ error: 'Invalid signature.' }, { status: 400 });
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session;
    const meta = session.metadata ?? {};
    const pieceId = meta.pieceId;
    const pieceSlug = meta.pieceSlug;

    // Mark the piece sold in Sanity (skipped automatically for sample content).
    const writeClient = getWriteClient();
    if (writeClient && pieceId) {
      try {
        await writeClient.patch(pieceId).set({ status: 'sold' }).commit();
      } catch (err) {
        console.error('Failed to mark piece sold in Sanity', err);
      }
    }

    // Reflect the new status across the site within seconds.
    if (pieceSlug) revalidatePath(`/works/${pieceSlug}`);
    revalidatePath('/works');
    revalidatePath('/');

    const amountPaid =
      typeof session.amount_total === 'number'
        ? formatPrice(Math.round(session.amount_total / 100))
        : '';

    try {
      await sendAcquisitionEmails({
        pieceTitle: meta.pieceTitle || 'Your piece',
        amount: amountPaid,
        buyerName: meta.buyerName || session.customer_details?.name || '',
        buyerEmail: session.customer_details?.email || meta.buyerEmail || '',
        buyerPhone: meta.buyerPhone || session.customer_details?.phone || '',
        deliveryLocation: meta.deliveryLocation || '',
      });
    } catch (err) {
      console.error('Failed to send acquisition emails', err);
    }

    console.log('Piece acquired', {
      piece: meta.pieceTitle,
      buyer: meta.buyerName,
      delivery: meta.deliveryLocation,
    });
  }

  return NextResponse.json({ received: true });
}
