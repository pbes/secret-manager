import type { LucideIcon } from 'lucide-react';

import { cn } from '../cn';

/** A small icon in front of a short muted text. */
export function IconText({ icon: Icon, text, className }: { icon: LucideIcon; text: string; className?: string }) {
    return (
        <span className={cn('inline-flex items-center gap-1.5', className)}>
            <Icon aria-hidden className="size-3.5 shrink-0" />
            {text}
        </span>
    );
}
