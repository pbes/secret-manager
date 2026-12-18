import type { ReactNode } from 'react';

export interface DangerRowProps {
    title: string;
    description: string;
    children: ReactNode;
}

/** One danger-zone action: what it does on the left, the control on the right. */
export function DangerRow({ title, description, children }: DangerRowProps) {
    return (
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-3.5">
            <div className="flex min-w-0 flex-1 basis-64 flex-col gap-0.5">
                <p className="font-medium text-ink">{title}</p>
                <p className="text-sm text-ink-2">{description}</p>
            </div>
            <div className="flex flex-col items-end gap-1.5">{children}</div>
        </div>
    );
}
