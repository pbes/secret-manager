import type { ReactNode } from 'react';

import { cn } from '../cn';
import type { BreadcrumbItem } from './breadcrumb';
import { Breadcrumbs } from './Breadcrumbs';

export interface PageColumnProps {
    breadcrumbs?: BreadcrumbItem[];
    wide?: boolean;
    children: ReactNode;
}

/** The centred content column; the breadcrumb trail leads it once there is a parent to link back to. */
export function PageColumn({ breadcrumbs = [], wide, children }: PageColumnProps) {
    return (
        <main className="flex-1 px-4 pt-8 pb-16 sm:px-6 sm:pt-10">
            <div className={cn('mx-auto flex w-full flex-col gap-6', wide ? 'max-w-7xl' : 'max-w-6xl')}>
                {breadcrumbs.length > 1 && <Breadcrumbs items={breadcrumbs} />}
                {children}
            </div>
        </main>
    );
}
