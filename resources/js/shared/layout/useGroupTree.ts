import { useCallback, useMemo, useState } from 'react';

import { useSharedProps } from '../usePageProps';
import { toggled, visibleGroups } from './groupTree';
import type { GroupTreeItemProps } from './GroupTreeItem';
import { useActiveGroup } from './useActiveGroup';

/** The tree's rows as item props: folding state, which groups have children, and the active one. */
export function useGroupTree(): GroupTreeItemProps[] {
    const groups = useSharedProps().nav_groups;
    const activeId = useActiveGroup();
    const [collapsed, setCollapsed] = useState<ReadonlySet<string>>(() => new Set());
    const parents = useMemo(() => new Set(groups.map((group) => group.parent_id)), [groups]);
    const onToggle = useCallback((id: string) => setCollapsed((current) => toggled(current, id)), []);
    return visibleGroups(groups, collapsed).map((group) => ({
        group,
        active: group.id === activeId,
        expandable: parents.has(group.id),
        collapsed: collapsed.has(group.id),
        onToggle,
    }));
}
