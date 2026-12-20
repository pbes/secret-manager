import { ShieldCheck } from 'lucide-react';

import { useT } from '@/shared/i18n/useT';
import { DataTable } from '@/shared/ui/DataTable';
import { EmptyState } from '@/shared/ui/EmptyState';

import { RoleTableRow } from './RoleTableRow';
import type { UserRolesProps } from './types';

const MIN_WIDTH = '32rem';

/** The user's direct memberships; each role applies to that group and everything below it. */
export function RolesTable({ page }: { page: UserRolesProps }) {
    const t = useT();
    if (page.memberships.length === 0) {
        const description = t(page.can_manage ? 'roles.empty_admin' : 'roles.empty_user');
        return <EmptyState icon={ShieldCheck} title={t('roles.empty_title')} description={description} />;
    }
    const columns = [t('roles.group_column'), t('roles.role_column'), ...(page.can_manage ? [''] : [])];
    return (
        <DataTable columns={columns} minWidth={MIN_WIDTH}>
            {page.memberships.map((row) => (
                <RoleTableRow key={row.membership_id} row={row} userId={page.member.id} canManage={page.can_manage} />
            ))}
        </DataTable>
    );
}
