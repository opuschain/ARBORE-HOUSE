export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2024-10-01';

export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '';

// When no project is configured the site serves built-in sample content so
// design and layout work can proceed without a live Sanity backend.
export const sanityConfigured = Boolean(projectId);
