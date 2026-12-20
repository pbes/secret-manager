import type { ReactNode } from 'react';

import { cn } from '../cn';

export function Cell({ children, className }: { children?: ReactNode; className?: string }) {
    return <td className={cn('px-4 py-2.5', className)}>{children}</td>;
}
