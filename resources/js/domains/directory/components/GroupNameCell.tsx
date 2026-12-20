import { Link } from '@inertiajs/react';

import { routes } from '@/shared/routes';
import { Avatar } from '@/shared/ui/Avatar';
import { Cell } from '@/shared/ui/Cell';
import { TitleStack } from '@/shared/ui/TitleStack';

import type { GroupCardData } from './types';

const NAME = 'truncate font-medium';

/** The group's name links to it unless the visitor may only see it exists. */
export function GroupNameCell({ group }: { group: GroupCardData }) {
    const title =
        group.access === 'crumb' ? (
            <span className={`${NAME} text-ink-2`}>{group.name}</span>
        ) : (
            <Link href={routes.group(group.id)} className={`${NAME} text-ink hover:underline`}>
                {group.name}
            </Link>
        );
    return (
        <Cell className="max-w-96">
            <TitleStack leading={<Avatar name={group.name} />} title={title} detail={group.description} />
        </Cell>
    );
}
