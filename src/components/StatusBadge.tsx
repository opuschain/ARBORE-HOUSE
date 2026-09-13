import { statusLabel } from '@/lib/format';
import type { PieceStatus } from '@/sanity/types';

export function StatusBadge({ status }: { status: PieceStatus }) {
  const isAvailable = status === 'available';
  return (
    <span
      className={`inline-flex items-center font-sans text-[0.7rem] uppercase tracking-[0.18em] ${
        isAvailable ? 'text-timber' : 'text-fog'
      }`}
    >
      {isAvailable && (
        <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-timber" aria-hidden />
      )}
      {statusLabel(status)}
    </span>
  );
}
