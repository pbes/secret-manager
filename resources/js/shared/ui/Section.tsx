import type { ReactNode } from 'react';

import { Card } from './Card';

export interface SectionProps {
    title: string;
    description?: string;
    children: ReactNode;
    footer?: ReactNode;
}

/** A titled card for settings-style pages (profile, admin forms). */
export function Section({ title, description, children, footer }: SectionProps) {
    return (
        <Card>
            <div className="flex flex-col gap-1 border-b border-line px-5 py-4">
                <h2 className="text-lg font-medium text-ink">{title}</h2>
                {description && <p className="text-ink-2">{description}</p>}
            </div>
            <div className="flex flex-col gap-4 px-5 py-4">{children}</div>
            {footer && <div className="flex justify-end gap-2 border-t border-line px-5 py-3">{footer}</div>}
        </Card>
    );
}
