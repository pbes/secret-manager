import type { HTMLAttributes } from 'react';

import { cn } from '../cn';

/** White surface with a thin border and a soft shadow; the unit that holds one thing. */
export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
    return <div className={cn('rounded-card border border-line bg-card shadow-card', className)} {...props} />;
}
