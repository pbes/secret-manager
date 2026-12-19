import { Link, router } from '@inertiajs/react';

import { useT } from '@/shared/i18n/useT';
import { Avatar } from '@/shared/ui/Avatar';
import { routes } from '@/shared/routes';

import { RoleSelect } from './RoleSelect';
import type { MemberRow } from './types';

export function MemberItem({ groupId, member }: { groupId: string; member: MemberRow }) {
    const t = useT();
    const url = routes.groupMember(groupId, member.membership_id);
    return (
        <li className="flex items-center gap-3 py-2">
            <Avatar name={member.name} size="sm" />
            <span className="flex min-w-0 flex-1 flex-col">
                <span className="truncate text-ink">{member.name}</span>
                <span className="truncate text-sm text-ink-3">{member.email}</span>
            </span>
            <RoleSelect value={member.role} onChange={(role) => router.put(url, { role }, { preserveScroll: true })} />
            <Link href={url} method="delete" as="button" preserveScroll className="text-sm text-danger hover:underline">
                {t('action.remove')}
            </Link>
        </li>
    );
}
