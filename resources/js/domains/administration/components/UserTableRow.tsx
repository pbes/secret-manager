import { useT } from '@/shared/i18n/useT';
import { Cell } from '@/shared/ui/Cell';

import { RoleLabel } from './RoleLabel';
import type { UserRow } from './types';
import { UserActions } from './UserActions';
import { UserIdentity } from './UserIdentity';
import { UserStatus } from './UserStatus';

export function UserTableRow({ user, onEdit }: { user: UserRow; onEdit: (user: UserRow) => void }) {
    const t = useT();
    return (
        <tr className="border-t border-line">
            <Cell>
                <UserIdentity user={user} />
            </Cell>
            <Cell>
                <RoleLabel role={user.role} />
            </Cell>
            <Cell>
                <UserStatus user={user} />
            </Cell>
            <Cell className="text-sm text-ink-2">{t(user.has_mfa ? 'user.mfa_on' : 'user.mfa_off')}</Cell>
            <Cell className="text-right">
                <UserActions user={user} onEdit={() => onEdit(user)} />
            </Cell>
        </tr>
    );
}
