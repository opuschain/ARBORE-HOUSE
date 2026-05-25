import { createClient } from 'next-sanity';

import { apiVersion, dataset, projectId, sanityConfigured } from './env';

export const client = sanityConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: true,
      perspective: 'published',
    })
  : null;

// A write-enabled client for the Stripe webhook (status -> sold).
export function getWriteClient() {
  const token = process.env.SANITY_API_WRITE_TOKEN;
  if (!sanityConfigured || !token) return null;
  return createClient({
    projectId,
    dataset,
    apiVersion,
    token,
    useCdn: false,
  });
}
