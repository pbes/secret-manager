import { FolderPlus, type LucideIcon, Pencil, Users } from 'lucide-react';

import type { GroupPanelName } from './GroupToolbar';
import type { GroupPageProps } from './types';

export interface GroupAction {
    icon: LucideIcon;
    labelKey: string;
    panel: GroupPanelName;
}

/** The toolbar's secondary actions; "New secret" stays apart as the one primary action. */
export function groupActions(can: GroupPageProps['can']): GroupAction[] {
    const actions: (GroupAction | false)[] = [
        can.manage_members && { icon: Users, labelKey: 'member.title', panel: 'members' },
        can.edit && { icon: Pencil, labelKey: 'action.edit', panel: 'edit' },
        can.edit && { icon: FolderPlus, labelKey: 'group.new_subgroup', panel: 'group' },
    ];
    return actions.filter((action) => action !== false);
}
