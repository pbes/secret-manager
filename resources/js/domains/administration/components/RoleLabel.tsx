import { useT } from '@/shared/i18n/useT';
import { Badge } from '@/shared/ui/Badge';

import type { Role } from './types';

export function RoleLabel({ role }: { role: Role }) {
    const t = useT();
    return role === 'admin' ? (
        <Badge tone="primary">{t('role.admin')}</Badge>
    ) : (
        <span className="text-ink-2">{t('role.user')}</span>
    );
}
