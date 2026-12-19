import { Link } from '@inertiajs/react';
import { Folder, Lock } from 'lucide-react';

import { routes } from '@/shared/routes';

import { AccessBadge } from './AccessBadge';
import type { GroupCardData } from './types';

export function ChildZoneLabel({ group }: { group: GroupCardData }) {
    const Icon = group.access === 'crumb' ? Lock : Folder;
    return (
        <>
            <Icon aria-hidden className="size-3.5" />
            <Link href={routes.group(group.id)} className="truncate font-medium text-ink hover:underline">
                {group.name}
            </Link>
            <AccessBadge access={group.access} hidden={group.hidden} />
        </>
    );
}
