import type { GroupOption } from '@/domains/secrets';
import type { SelectOption } from '@/shared/ui/SelectField';

import type { Group } from './types';

/** Destination choices; the top level ("") is offered only to admins. */
export function moveOptions(targets: GroupOption[], topLevel: string | null): SelectOption[] {
    const choices = targets.map((target) => ({ value: target.id, label: target.label }));
    return topLevel === null ? choices : [{ value: '', label: topLevel }, ...choices];
}

/** True when the group could go somewhere other than where it already is. */
export function hasGroupDestination(group: Group, targets: GroupOption[], canMoveToRoot: boolean): boolean {
    const toRoot = canMoveToRoot && group.parent_id !== null;
    return toRoot || targets.some((target) => target.id !== group.parent_id);
}
