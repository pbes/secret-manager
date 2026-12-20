import { useT } from '@/shared/i18n/useT';
import { routes } from '@/shared/routes';
import { ActionLink } from '@/shared/ui/ActionLink';

import type { GroupCardData } from './types';

const ROW = 'flex min-h-7 flex-wrap items-center justify-between gap-2 px-1.5 text-sm text-ink-3';

/** Stands in for subgroup cards when a root has none: why it is empty, and the way in. */
export function RootZoneNote({ group }: { group: GroupCardData }) {
    const t = useT();
    if (group.access === 'crumb') return <p className={ROW}>{t('group.crumb_note')}</p>;
    return (
        <p className={ROW}>
            {t('home.no_subgroups')}
            <ActionLink href={routes.group(group.id)} label={t('home.open_group')} variant="link" />
        </p>
    );
}
