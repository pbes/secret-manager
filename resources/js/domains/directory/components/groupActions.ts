import { FolderPlus, type LucideIcon, Pencil, Users } from 'lucide-react';

import { routes } from '@/shared/routes';

import type { GroupPanelName } from './GroupToolbar';
import type { GroupPageProps } from './types';

export interface GroupAction {
    icon: LucideIcon;
    labelKey: string;
    /** A panel to open above the canvas, or a page to go to. */
    panel?: GroupPanelName;
    href?: string;
}

/** The toolbar's secondary actions; "New secret" stays apart as the one primary action. */
export function groupActions(can: GroupPageProps['can'], groupId: string): GroupAction[] {
    const actions: (GroupAction | false)[] = [
        can.manage_members && { icon: Users, labelKey: 'member.title', panel: 'members' },
        can.edit && { icon: Pencil, labelKey: 'action.edit', href: routes.groupEdit(groupId) },
        can.edit && { icon: FolderPlus, labelKey: 'group.new_subgroup', panel: 'group' },
    ];
    return actions.filter((action) => action !== false);
}
