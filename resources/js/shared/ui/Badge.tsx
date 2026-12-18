import type { ReactNode } from 'react';

import { cn } from '../cn';

export function Badge({ children, tone = 'neutral' }: { children: ReactNode; tone?: 'neutral' | 'primary' }) {
    return (
        <span
            className={cn(
                'inline-flex h-5 items-center gap-1 rounded-full px-2 text-xs font-medium',
                tone === 'primary' ? 'bg-primary/10 text-primary' : 'bg-zone text-ink-2',
            )}
        >
            {children}
        </span>
    );
}
