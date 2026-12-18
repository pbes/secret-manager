import { Folder, KeyRound } from 'lucide-react';

import { useT } from '@/shared/i18n/useT';

export function GroupCounts({ secrets, groups }: { secrets: number; groups: number }) {
    const t = useT();
    return (
        <span className="flex flex-wrap items-center gap-x-3 gap-y-1 tabular">
            <span className="flex items-center gap-1 whitespace-nowrap">
                <KeyRound aria-hidden className="size-3.5 text-ink-3" />
                {t('group.secret_count', { count: secrets })}
            </span>
            <span className="flex items-center gap-1 whitespace-nowrap">
                <Folder aria-hidden className="size-3.5 text-ink-3" />
                {t('group.child_count', { count: groups })}
            </span>
        </span>
    );
}
