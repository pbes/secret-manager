import { FolderTree } from 'lucide-react';

import { useT } from '@/shared/i18n/useT';
import { EmptyState } from '@/shared/ui/EmptyState';

import { CardGrid } from './CardGrid';
import { GroupCard } from './GroupCard';
import type { GroupCardData } from './types';

export function RootGroups({ roots, isAdmin }: { roots: GroupCardData[]; isAdmin: boolean }) {
    const t = useT();
    if (roots.length === 0) {
        return (
            <EmptyState
                icon={FolderTree}
                title={t('home.empty_title')}
                description={t(isAdmin ? 'home.empty_admin' : 'home.empty_user')}
            />
        );
    }
    return (
        <CardGrid>
            {roots.map((group) => (
                <GroupCard key={group.id} group={group} />
            ))}
        </CardGrid>
    );
}
