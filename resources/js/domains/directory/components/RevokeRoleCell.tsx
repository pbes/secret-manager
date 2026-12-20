import { Link } from '@inertiajs/react';

import { useT } from '@/shared/i18n/useT';
import { routes } from '@/shared/routes';
import { Cell } from '@/shared/ui/Cell';

export function RevokeRoleCell({ userId, membershipId }: { userId: number; membershipId: string }) {
    const t = useT();
    const link = { href: routes.userRoleAssignment(userId, membershipId), method: 'delete', as: 'button' } as const;
    return (
        <Cell className="w-px text-right">
            <Link {...link} preserveScroll className="text-sm whitespace-nowrap text-danger hover:underline">
                {t('roles.revoke')}
            </Link>
        </Cell>
    );
}
