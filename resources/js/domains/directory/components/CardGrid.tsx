import type { ReactNode } from 'react';

import { cn } from '@/shared/cn';

/** Cards in a row share one height; secret cards get two columns so their value controls have room. */
export function CardGrid({ children, columns = 3 }: { children: ReactNode; columns?: 2 | 3 }) {
    return <div className={cn('grid gap-2 sm:grid-cols-2', columns === 3 && 'lg:grid-cols-3')}>{children}</div>;
}
