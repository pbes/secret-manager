import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

export interface EmptyStateProps {
    icon: LucideIcon;
    title: string;
    description: string;
    action?: ReactNode;
}

/** A dashed well with a centred icon, a title and one muted line. */
export function EmptyState({ icon: Icon, title, description, action }: EmptyStateProps) {
    return (
        <div className="flex flex-col items-center gap-3 rounded-zone border border-dashed border-line-strong bg-zone px-6 py-12 text-center">
            <span className="flex size-10 items-center justify-center rounded-card border border-line bg-card text-ink-2 shadow-card">
                <Icon aria-hidden className="size-5" />
            </span>
            <div className="flex max-w-sm flex-col gap-1">
                <p className="text-lg font-medium text-ink">{title}</p>
                <p className="text-ink-2">{description}</p>
            </div>
            {action}
        </div>
    );
}
