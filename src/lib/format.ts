import type { Piece } from '@/sanity/types';

// "AU $14,500" — clean, no cents, Australian dollars explicit.
export function formatPrice(amount: number): string {
  return `AU $${amount.toLocaleString('en-AU', { maximumFractionDigits: 0 })}`;
}

export function statusLabel(status: Piece['status']): string {
  switch (status) {
    case 'available':
      return 'Available';
    case 'sold':
      return 'Sold';
    case 'commission':
      return 'Private Commission';
  }
}

// The amount actually charged at checkout, in whole dollars.
export function acquisitionAmount(piece: Piece): number | null {
  if (piece.price == null) return null;
  if (piece.paymentModel === 'deposit') {
    const pct = piece.depositPercentage ?? 30;
    return Math.round((piece.price * pct) / 100);
  }
  return piece.price;
}
