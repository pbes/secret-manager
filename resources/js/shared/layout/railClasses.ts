import { cn } from '../cn';

/** One sidebar row: links, tree entries and their hover/active states share it. */
export const railRowClass = (active: boolean, extra?: string): string =>
    cn(
        'flex h-8 min-w-0 items-center gap-2 rounded-control px-2 text-sm transition-colors',
        active
            ? 'bg-rail-raised font-medium text-rail-ink-strong'
            : 'text-rail-ink hover:bg-rail-raised/60 hover:text-rail-ink-strong',
        extra,
    );

export const RAIL_LABEL = 'px-2 pb-1 text-xs font-medium tracking-wide text-rail-ink-3 uppercase';
