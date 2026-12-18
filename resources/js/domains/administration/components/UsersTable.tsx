import { useT } from '@/shared/i18n/useT';
import { DataTable } from '@/shared/ui/DataTable';

import type { UserRow } from './types';
import { UserTableRow } from './UserTableRow';

export function UsersTable({ users, onEdit }: { users: UserRow[]; onEdit: (user: UserRow) => void }) {
    const t = useT();
    const columns = [t('user.column_user'), t('user.role'), t('user.column_status'), t('user.column_mfa'), ''];
    return (
        <DataTable columns={columns} minWidth="40rem">
            {users.map((user) => (
                <UserTableRow key={user.id} user={user} onEdit={onEdit} />
            ))}
        </DataTable>
    );
}
