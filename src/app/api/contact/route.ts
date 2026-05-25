import { NextResponse } from 'next/server';

import { sendContactEmails } from '@/lib/email';

export const runtime = 'nodejs';

function isEmail(value: unknown): value is string {
  return typeof value === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }

  const { name, email, phone, type, piece, message } = body;

  if (typeof name !== 'string' || !name.trim()) {
    return NextResponse.json({ error: 'Please enter your name.' }, { status: 400 });
  }
  if (!isEmail(email)) {
    return NextResponse.json({ error: 'Please enter a valid email.' }, { status: 400 });
  }
  if (typeof message !== 'string' || !message.trim()) {
    return NextResponse.json({ error: 'Please enter a message.' }, { status: 400 });
  }

  try {
    await sendContactEmails({
      name: name.trim(),
      email,
      phone: typeof phone === 'string' ? phone : undefined,
      type: typeof type === 'string' ? type : 'general',
      piece: typeof piece === 'string' ? piece : undefined,
      message: message.trim(),
    });
  } catch (err) {
    console.error('Contact email failed', err);
    return NextResponse.json({ error: 'Unable to send your message.' }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
