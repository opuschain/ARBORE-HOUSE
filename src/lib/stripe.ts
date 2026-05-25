import Stripe from 'stripe';

let cached: Stripe | null = null;

// Lazily constructed so the app builds and runs in design mode without keys.
export function getStripe(): Stripe | null {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return null;
  if (!cached) {
    cached = new Stripe(key, { apiVersion: '2024-06-20' });
  }
  return cached;
}
