import { cn } from '../cn';

export type ButtonVariant = 'primary' | 'solid' | 'secondary' | 'ghost' | 'danger' | 'link';

const VARIANTS: Record<ButtonVariant, string> = {
    primary: 'bg-primary text-primary-ink hover:brightness-110',
    solid: 'bg-solid text-solid-ink hover:opacity-90',
    secondary: 'border border-line bg-card text-ink shadow-control hover:bg-zone',
    ghost: 'text-ink-2 hover:bg-zone hover:text-ink',
    danger: 'border border-line bg-card text-danger shadow-control hover:bg-danger-soft',
    link: 'text-primary hover:underline',
};

const BASE =
    'inline-flex shrink-0 items-center justify-center rounded-control font-medium whitespace-nowrap transition disabled:cursor-not-allowed disabled:opacity-50';

/** Shared by `<Button>` and `<ActionLink>` so links that act look exactly like buttons. */
export function buttonClass(variant: ButtonVariant, size: 'sm' | 'md', extra?: string): string {
    if (variant === 'link') return cn('inline-flex items-center gap-1.5 text-sm font-medium', VARIANTS.link, extra);
    const sizing = size === 'sm' ? 'h-7 gap-1.5 px-2.5 text-sm' : 'h-8 gap-2 px-3 text-base';
    return cn(BASE, sizing, VARIANTS[variant], extra);
}
