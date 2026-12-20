import type { NavGroup } from '../types';

/** The depth-first rows to show, skipping everything below a collapsed group. */
export function visibleGroups(groups: NavGroup[], collapsed: ReadonlySet<string>): NavGroup[] {
    let hiddenBelow: number | null = null;
    return groups.filter((group) => {
        if (hiddenBelow !== null && group.depth > hiddenBelow) return false;
        hiddenBelow = collapsed.has(group.id) ? group.depth : null;
        return true;
    });
}

export function toggled(set: ReadonlySet<string>, id: string): ReadonlySet<string> {
    const next = new Set(set);
    if (!next.delete(id)) next.add(id);
    return next;
}
