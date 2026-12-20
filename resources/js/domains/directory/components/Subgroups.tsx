import { useT } from '@/shared/i18n/useT';
import { SectionHeading } from '@/shared/ui/SectionHeading';

import { GroupTable } from './GroupTable';
import type { GroupCardData } from './types';

export function Subgroups({ groups }: { groups: GroupCardData[] }) {
    const t = useT();
    const count = (
        <span className="text-sm text-ink-3 tabular">{t('group.child_count', { count: groups.length })}</span>
    );
    return (
        <section className="flex flex-col gap-3">
            <SectionHeading title={t('group.subgroups_title')} aside={count} />
            <GroupTable groups={groups} />
        </section>
    );
}
