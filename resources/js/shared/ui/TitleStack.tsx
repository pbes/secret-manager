import type { ReactNode } from 'react';

export interface TitleStackProps {
    leading: ReactNode;
    title: ReactNode;
    detail?: string | null;
}

/** A table row's lead: an icon or avatar, the name, and one muted line beneath it. */
export function TitleStack({ leading, title, detail }: TitleStackProps) {
    return (
        <div className="flex items-center gap-2.5">
            {leading}
            <div className="flex min-w-0 flex-col">
                {title}
                {detail && <span className="truncate text-sm text-ink-3">{detail}</span>}
            </div>
        </div>
    );
}
