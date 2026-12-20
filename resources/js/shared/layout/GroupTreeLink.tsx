import { Link } from '@inertiajs/react';
import { Folder, FolderOpen } from 'lucide-react';

import { routes } from '../routes';
import type { NavGroup } from '../types';
import { CrumbOnlyGroup } from './CrumbOnlyGroup';
import { railRowClass } from './railClasses';

export function GroupTreeLink({ group, active }: { group: NavGroup; active: boolean }) {
    if (group.access === 'crumb') return <CrumbOnlyGroup group={group} />;
    const Icon = active ? FolderOpen : Folder;
    const link = { href: routes.group(group.id), 'aria-current': active ? ('page' as const) : undefined };
    return (
        <Link {...link} className={railRowClass(active, 'flex-1')}>
            <Icon aria-hidden className="size-4 shrink-0 text-rail-ink-3" />
            <span className="flex-1 truncate">{group.name}</span>
            {group.secret_count > 0 && <span className="text-xs text-rail-ink-3 tabular">{group.secret_count}</span>}
        </Link>
    );
}
