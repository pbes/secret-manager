import { FolderTree } from 'lucide-react';

import { useT } from '@/shared/i18n/useT';
import { EmptyState } from '@/shared/ui/EmptyState';

import { RootZone } from './RootZone';
import type { RootZoneData } from './types';

/** Each root group as a zone holding its subgroups, so the first level of the tree is walkable from home. */
export function RootGroups({ roots, isAdmin }: { roots: RootZoneData[]; isAdmin: boolean }) {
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
        <div className="flex flex-col gap-3">
            {roots.map((root) => (
                <RootZone key={root.group.id} root={root} />
            ))}
        </div>
    );
}
