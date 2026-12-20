import { Cell } from '@/shared/ui/Cell';

import { AccessBadge } from './AccessBadge';
import { RevokeRoleCell } from './RevokeRoleCell';
import { RoleGroupCell } from './RoleGroupCell';
import type { RoleRow } from './types';

export interface RoleTableRowProps {
    row: RoleRow;
    userId: number;
    canManage: boolean;
}

export function RoleTableRow({ row, userId, canManage }: RoleTableRowProps) {
    return (
        <tr className="border-t border-line transition-colors hover:bg-panel">
            <RoleGroupCell groupId={row.group_id} path={row.group_path} />
            <Cell>
                <AccessBadge access={row.role} hidden={row.hidden} />
            </Cell>
            {canManage && <RevokeRoleCell userId={userId} membershipId={row.membership_id} />}
        </tr>
    );
}
