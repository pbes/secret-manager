import type { NavGroup } from '../types';
import { GroupTreeLink } from './GroupTreeLink';
import { TreeToggle } from './TreeToggle';

/** Each level indents by one toggle's width, so names line up under their parent's name. */
const INDENT_REM = 1.25;

export interface GroupTreeItemProps {
    group: NavGroup;
    active: boolean;
    expandable: boolean;
    collapsed: boolean;
    onToggle: (id: string) => void;
}

export function GroupTreeItem({ group, active, expandable, collapsed, onToggle }: GroupTreeItemProps) {
    const indent = { paddingLeft: `${group.depth * INDENT_REM}rem` };
    const toggle = { name: group.name, expandable, collapsed, onToggle: () => onToggle(group.id) };
    return (
        <li style={indent} className="flex min-w-0 items-center gap-0.5">
            <TreeToggle {...toggle} />
            <GroupTreeLink group={group} active={active} />
        </li>
    );
}
