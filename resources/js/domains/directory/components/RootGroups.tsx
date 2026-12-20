import { FolderTree } from 'lucide-react';

import { useT } from '@/shared/i18n/useT';
import { EmptyState } from '@/shared/ui/EmptyState';
import { SectionHeading } from '@/shared/ui/SectionHeading';

import { GroupTable } from './GroupTable';
import type { GroupCardData } from './types';

/** The top of the tree as a table; deeper levels are one click away here or in the sidebar. */
export function RootGroups({ roots, isAdmin }: { roots: GroupCardData[]; isAdmin: boolean }) {
    const t = useT();
    if (roots.length === 0) {
        const description = t(isAdmin ? 'home.empty_admin' : 'home.empty_user');
        return <EmptyState icon={FolderTree} title={t('home.empty_title')} description={description} />;
    }
    return (
        <section className="flex flex-col gap-3">
            <SectionHeading title={t('home.groups_title')} />
            <GroupTable groups={roots} />
        </section>
    );
}
