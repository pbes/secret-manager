import { Link } from '@inertiajs/react';

import { Avatar } from '@/shared/ui/Avatar';
import { routes } from '@/shared/routes';

import type { GroupCardData } from './types';

/** The whole card is clickable through the link's stretched `::after`. */
export function GroupCardTitle({ group }: { group: GroupCardData }) {
    return (
        <div className="flex items-start gap-2.5">
            <Avatar name={group.name} />
            <div className="flex min-w-0 flex-1 flex-col">
                <Link
                    href={routes.group(group.id)}
                    className="truncate font-medium text-ink after:absolute after:inset-0 hover:underline"
                >
                    {group.name}
                </Link>
                <span className="truncate text-sm text-ink-3">{group.description ?? '\u00a0'}</span>
            </div>
        </div>
    );
}
