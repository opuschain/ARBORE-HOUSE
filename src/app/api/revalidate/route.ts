import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

// Called by a Sanity webhook when content is published so the live site
// reflects edits within seconds. Protected by a shared secret.
export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  const provided =
    request.headers.get('x-revalidate-secret') ||
    new URL(request.url).searchParams.get('secret');

  if (!secret || provided !== secret) {
    return NextResponse.json({ error: 'Unauthorised.' }, { status: 401 });
  }

  let slug: string | undefined;
  try {
    const body = (await request.json()) as { slug?: string };
    slug = body.slug;
  } catch {
    // No body — revalidate the listing pages only.
  }

  if (slug) revalidatePath(`/works/${slug}`);
  revalidatePath('/works');
  revalidatePath('/');

  return NextResponse.json({ revalidated: true });
}
