import type { LucideIcon } from 'lucide-react';

import { formatDateTime } from '@/shared/format';
import { useLocale, useT } from '@/shared/i18n/useT';
import { ActionLink } from '@/shared/ui/ActionLink';

export interface TrashItemProps {
    icon: LucideIcon;
    name: string;
    deletedAt: string;
    restoreUrl: string;
}

export function TrashItem({ icon: Icon, name, deletedAt, restoreUrl }: TrashItemProps) {
    const t = useT();
    const locale = useLocale();
    const deleted = t('trash.deleted_at', { date: formatDateTime(deletedAt, locale) });
    return (
        <li className="flex items-center gap-3 px-4 py-2.5">
            <Icon aria-hidden className="size-4 text-ink-3" />
            <span className="min-w-0 flex-1 truncate text-ink">{name}</span>
            <span className="text-sm text-ink-3">{deleted}</span>
            <ActionLink href={restoreUrl} method="post" label={t('trash.restore')} variant="link" />
        </li>
    );
}
