import { Link } from '@inertiajs/react';
import { Lock } from 'lucide-react';

import { cn } from '../cn';
import { useT } from '../i18n/useT';
import type { BreadcrumbItem } from './breadcrumb';

const LINK = 'truncate rounded-control px-1.5 py-0.5 text-ink-2 first:-ml-1.5 hover:bg-zone hover:text-ink';

/** A crumb links to its page unless it is the current page or a group the visitor can't open. */
export function BreadcrumbEntry({ item, current }: { item: BreadcrumbItem; current: boolean }) {
    const t = useT();
    const ariaCurrent = current ? 'page' : undefined;
    if (item.href && !item.locked) {
        return (
            <Link href={item.href} aria-current={ariaCurrent} className={LINK}>
                {item.label}
            </Link>
        );
    }
    return (
        <span
            aria-current={ariaCurrent}
            className={cn('flex items-center gap-1 truncate px-1.5', current ? 'text-ink' : 'text-ink-2')}
        >
            {item.locked && <Lock aria-label={t('access.crumb')} className="size-3" />}
            {item.label}
        </span>
    );
}
