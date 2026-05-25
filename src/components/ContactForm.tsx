'use client';

import { useSearchParams } from 'next/navigation';
import { useMemo, useState } from 'react';

const ENQUIRY_TYPES = [
  { value: 'general', label: 'General' },
  { value: 'piece', label: 'Piece Enquiry' },
  { value: 'commission', label: 'Commission' },
  { value: 'press', label: 'Press' },
];

export function ContactForm() {
  const params = useSearchParams();
  const presetType = params.get('type') ?? 'general';
  const piece = params.get('piece') ?? '';

  const initialType = useMemo(
    () => (ENQUIRY_TYPES.some((t) => t.value === presetType) ? presetType : 'general'),
    [presetType]
  );

  const initialMessage = piece
    ? `I'm writing about "${piece}". `
    : '';

  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('sending');
    setError(null);
    const form = new FormData(event.currentTarget);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.get('name'),
          email: form.get('email'),
          phone: form.get('phone'),
          type: form.get('type'),
          piece,
          message: form.get('message'),
        }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error || 'Unable to send your message.');
      }
      setStatus('sent');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <div className="border border-line p-8">
        <p className="font-serif text-2xl text-bone">Thank you.</p>
        <p className="mt-3 font-sans text-body text-bone/70">
          Your message has reached the studio. I&apos;ll be in touch shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="name" className="field-label">
          Name
        </label>
        <input id="name" name="name" required className="field-input" />
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="field-label">
            Email
          </label>
          <input id="email" name="email" type="email" required className="field-input" />
        </div>
        <div>
          <label htmlFor="phone" className="field-label">
            Phone (optional)
          </label>
          <input id="phone" name="phone" className="field-input" />
        </div>
      </div>
      <div>
        <label htmlFor="type" className="field-label">
          Type of enquiry
        </label>
        <select
          id="type"
          name="type"
          defaultValue={initialType}
          className="field-input appearance-none"
        >
          {ENQUIRY_TYPES.map((t) => (
            <option key={t.value} value={t.value} className="bg-charcoal-800">
              {t.label}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="message" className="field-label">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          defaultValue={initialMessage}
          className="field-input resize-none"
        />
      </div>

      {error && (
        <p className="font-sans text-sm text-bone/80" role="alert">
          {error}
        </p>
      )}

      <button type="submit" disabled={status === 'sending'} className="btn-quiet">
        {status === 'sending' ? 'Sending…' : 'Send Enquiry'}
      </button>
    </form>
  );
}
