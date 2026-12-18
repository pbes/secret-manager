import type { GroupOption } from '@/domains/secrets';
import type { SelectOption } from '@/shared/ui/SelectField';

/** Destination choices; the top level ("") is offered only to admins. */
export function moveOptions(targets: GroupOption[], topLevel: string | null): SelectOption[] {
    const choices = targets.map((target) => ({ value: target.id, label: target.label }));
    return topLevel === null ? choices : [{ value: '', label: topLevel }, ...choices];
}
