import type { ReactNode } from 'react';

/** A label on the left, its value on the right: the canvas card row. */
export function DetailRow({ label, children }: { label: string; children: ReactNode }) {
    return (
        <div className="grid gap-1 px-4 py-3 sm:grid-cols-[10rem_1fr] sm:items-center sm:gap-4">
            <dt className="text-sm text-ink-3">{label}</dt>
            <dd className="min-w-0 text-ink">{children}</dd>
        </div>
    );
}
