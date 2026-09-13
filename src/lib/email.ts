import { Resend } from 'resend';

import { brand } from '@/lib/brand';

const BONE = brand.colors.bone;
const CHARCOAL = brand.colors.charcoal;
// These two don't have exact equivalents in the brand palette (they're the
// Tailwind config's hairline-border and muted-text shades) — named here
// rather than left as unlabelled magic hex since email HTML can't reach
// Tailwind's config.
const LINE = '#34332e';
const BONE_DIM = '#9a958a';
const BONE_MUTED = '#cfc9bd';

function getResend(): Resend | null {
  const key = process.env.RESEND_API_KEY;
  return key ? new Resend(key) : null;
}

// Minimal dark, warm brand wrapper for transactional email.
function wrap(title: string, bodyHtml: string): string {
  return `<!doctype html><html><body style="margin:0;background:${CHARCOAL};padding:40px 0;font-family:Helvetica,Arial,sans-serif;color:${BONE}">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center">
    <table role="presentation" width="520" cellpadding="0" cellspacing="0" style="max-width:520px;width:100%">
      <tr><td style="padding:0 32px 28px;border-bottom:1px solid ${LINE}">
        <span style="font-family:Georgia,serif;font-size:20px;letter-spacing:3px;color:${BONE}">ARBORÉ&nbsp;HOUSE</span>
      </td></tr>
      <tr><td style="padding:32px">
        <h1 style="font-family:Georgia,serif;font-weight:400;font-size:26px;margin:0 0 20px;color:${BONE}">${title}</h1>
        ${bodyHtml}
      </td></tr>
      <tr><td style="padding:24px 32px;border-top:1px solid ${LINE};color:${BONE_DIM};font-size:12px">
        Arboré House — Fleurieu Peninsula, South Australia
      </td></tr>
    </table>
  </td></tr></table>
</body></html>`;
}

const p = (text: string) =>
  `<p style="font-size:15px;line-height:1.6;color:${BONE_MUTED};margin:0 0 16px">${text}</p>`;

type ContactPayload = {
  name: string;
  email: string;
  phone?: string;
  type: string;
  piece?: string;
  message: string;
};

export async function sendContactEmails(data: ContactPayload) {
  const resend = getResend();
  const from = process.env.EMAIL_FROM;
  const maker = process.env.MAKER_EMAIL;
  if (!resend || !from) return;

  const context = [
    `Type: ${data.type}`,
    data.piece ? `Piece: ${data.piece}` : null,
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    data.phone ? `Phone: ${data.phone}` : null,
  ]
    .filter(Boolean)
    .map((line) => p(line as string))
    .join('');

  if (maker) {
    await resend.emails.send({
      from,
      to: maker,
      replyTo: data.email,
      subject: `Enquiry${data.piece ? ` — ${data.piece}` : ''} from ${data.name}`,
      html: wrap('New enquiry', context + p(data.message.replace(/\n/g, '<br>'))),
    });
  }

  await resend.emails.send({
    from,
    to: data.email,
    subject: 'Thank you — Arboré House',
    html: wrap(
      'Thank you',
      p('Your message has reached the studio. I&rsquo;ll be in touch shortly.') +
        p(`<span style="color:${BONE_DIM}">Your message:</span><br>${data.message.replace(/\n/g, '<br>')}`)
    ),
  });
}

type AcquisitionPayload = {
  pieceTitle: string;
  amount: string;
  buyerName: string;
  buyerEmail: string;
  buyerPhone?: string;
  deliveryLocation?: string;
};

export async function sendAcquisitionEmails(data: AcquisitionPayload) {
  const resend = getResend();
  const from = process.env.EMAIL_FROM;
  const maker = process.env.MAKER_EMAIL;
  if (!resend || !from) return;

  await resend.emails.send({
    from,
    to: data.buyerEmail,
    subject: `Your piece has been secured — ${data.pieceTitle}`,
    html: wrap(
      'Your piece has been secured',
      p(`Thank you. <strong style="color:${BONE}">${data.pieceTitle}</strong> is now yours.`) +
        p(`Payment received: ${data.amount}.`) +
        p('I&rsquo;ll be in touch directly to arrange freight and delivery.')
    ),
  });

  if (maker) {
    await resend.emails.send({
      from,
      to: maker,
      replyTo: data.buyerEmail,
      subject: `SOLD — ${data.pieceTitle}`,
      html: wrap(
        'Piece acquired',
        [
          p(`Piece: ${data.pieceTitle}`),
          p(`Payment: ${data.amount}`),
          p(`Buyer: ${data.buyerName}`),
          p(`Email: ${data.buyerEmail}`),
          data.buyerPhone ? p(`Phone: ${data.buyerPhone}`) : '',
          data.deliveryLocation ? p(`Delivery: ${data.deliveryLocation}`) : '',
        ].join('')
      ),
    });
  }
}
