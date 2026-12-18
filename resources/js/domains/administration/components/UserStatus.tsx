import { useT } from '@/shared/i18n/useT';
import { StatusDot } from '@/shared/ui/StatusDot';

import type { UserRow } from './types';

export function UserStatus({ user }: { user: UserRow }) {
    const t = useT();
    if (user.deactivated_at) return <StatusDot tone="muted" label={t('user.status_deactivated')} />;
    if (user.invitation_pending) return <StatusDot tone="warning" label={t('user.status_invited')} />;
    return <StatusDot tone="success" label={t('user.status_active')} />;
}
