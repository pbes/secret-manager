import { ChevronRight } from 'lucide-react';

import type { BreadcrumbItem } from './breadcrumb';
import { BreadcrumbEntry } from './BreadcrumbEntry';

/** The trail in the top bar: each ancestor links up, the last entry is the current page. */
export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
    return (
        <nav aria-label="Breadcrumb" className="min-w-0 flex-1">
            <ol className="flex min-w-0 items-center gap-0.5 overflow-hidden text-sm">
                {items.map((item, index) => (
                    <li key={`${item.label}-${index}`} className="flex min-w-0 items-center gap-0.5">
                        {index > 0 && <ChevronRight aria-hidden className="size-3.5 shrink-0 text-ink-3" />}
                        <BreadcrumbEntry item={item} current={index === items.length - 1} />
                    </li>
                ))}
            </ol>
        </nav>
    );
}
