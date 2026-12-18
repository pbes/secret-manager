import { cn } from '../cn';

/** Shared look of text inputs and selects: 6 px radius, thin border, red when invalid. */
export function inputClass(error?: string, extra?: string): string {
    return cn(
        'w-full rounded-control border bg-card px-2.5 text-base text-ink placeholder:text-ink-3 focus:outline-2 focus:outline-focus',
        error ? 'border-danger' : 'border-line',
        extra ?? 'h-8',
    );
}
