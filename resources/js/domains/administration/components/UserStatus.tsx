import { useT } from '@/shared/i18n/useT';
import { StatusChip } from '@/shared/ui/StatusChip';

import type { UserRow } from './types';

export function UserStatus({ user }: { user: UserRow }) {
    const t = useT();
    if (user.deactivated_at) return <StatusChip tone="muted" label={t('user.status_deactivated')} />;
    if (user.invitation_pending) return <StatusChip tone="warning" label={t('user.status_invited')} />;
    return <StatusChip tone="success" label={t('user.status_active')} />;
}
