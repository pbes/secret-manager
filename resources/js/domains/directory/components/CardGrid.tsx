import type { ReactNode } from 'react';

import { cn } from '@/shared/cn';

const COLUMN_CLASSES = { 2: '', 3: 'lg:grid-cols-3' } as const;

/** Cards in a row share one height; secret cards get two columns so their value controls have room. */
export function CardGrid({ children, columns = 3 }: { children: ReactNode; columns?: keyof typeof COLUMN_CLASSES }) {
    return <div className={cn('grid gap-2 sm:grid-cols-2', COLUMN_CLASSES[columns])}>{children}</div>;
}
