import { cn } from '../cn';

const TONES = { success: 'bg-success', warning: 'bg-warning', danger: 'bg-danger', muted: 'bg-ink-3' };

export function StatusDot({ tone, label }: { tone: keyof typeof TONES; label: string }) {
    return (
        <span className="inline-flex items-center gap-1.5 text-sm text-ink-2">
            <span aria-hidden className={cn('size-1.5 rounded-full', TONES[tone])} />
            {label}
        </span>
    );
}
