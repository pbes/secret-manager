import { cn } from '../cn';

const TONES = {
    success: 'bg-success/12 ring-success/25 [--dot:var(--success)]',
    warning: 'bg-warning/12 ring-warning/25 [--dot:var(--warning)]',
    danger: 'bg-danger/10 ring-danger/25 [--dot:var(--danger)]',
    muted: 'bg-zone ring-line-strong [--dot:var(--ink-3)]',
};

export type StatusTone = keyof typeof TONES;

/** A tinted pill with a coloured dot; the word carries the meaning, the colour only backs it up. */
export function StatusChip({ tone, label }: { tone: StatusTone; label: string }) {
    const look =
        'inline-flex h-5 items-center gap-1.5 rounded-full px-2 text-xs font-medium text-ink ring-1 ring-inset';
    return (
        <span className={cn(look, TONES[tone])}>
            <span aria-hidden className="size-1.5 rounded-full bg-(--dot)" />
            {label}
        </span>
    );
}
