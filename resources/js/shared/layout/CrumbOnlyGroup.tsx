import { Lock } from 'lucide-react';

import { useT } from '../i18n/useT';
import type { NavGroup } from '../types';
import { railRowClass } from './railClasses';

/** An ancestor the visitor may see but not open: a lock and no link. */
export function CrumbOnlyGroup({ group }: { group: NavGroup }) {
    const t = useT();
    return (
        <span className={railRowClass(false, 'flex-1 text-rail-ink-3 hover:bg-transparent hover:text-rail-ink-3')}>
            <Lock aria-label={t('access.crumb')} className="size-4 shrink-0" />
            <span className="truncate">{group.name}</span>
        </span>
    );
}
