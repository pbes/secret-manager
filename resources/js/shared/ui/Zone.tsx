import type { ReactNode } from 'react';

import { cn } from '../cn';

export interface ZoneProps {
    label: ReactNode;
    aside?: ReactNode;
    children: ReactNode;
    className?: string;
}

/** Translucent grey region on the canvas with a small label: groups related cards. */
export function Zone({ label, aside, children, className }: ZoneProps) {
    return (
        <section className={cn('rounded-zone border border-zone-line bg-zone p-2.5', className)}>
            <header className="flex min-h-7 items-center justify-between gap-3 px-1.5 pb-2 text-sm text-ink-2">
                <div className="flex min-w-0 items-center gap-2">{label}</div>
                {aside}
            </header>
            {children}
        </section>
    );
}
