import { statusLabel } from '@/lib/format';
import type { PieceStatus } from '@/sanity/types';

export function StatusBadge({ status }: { status: PieceStatus }) {
  return (
    <span className="inline-flex items-center font-sans text-[0.7rem] uppercase tracking-[0.18em] text-bone/55">
      {status === 'available' && (
        <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-bone/55" aria-hidden />
      )}
      {statusLabel(status)}
    </span>
  );
}
