import type { ReactNode } from 'react';

export interface SectionHeadingProps {
    title: string;
    aside?: ReactNode;
}

/** A small heading above a table or list on a working page; the aside holds a count, note or action. */
export function SectionHeading({ title, aside }: SectionHeadingProps) {
    return (
        <div className="flex min-h-8 flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-semibold text-ink">{title}</h2>
            {aside}
        </div>
    );
}
