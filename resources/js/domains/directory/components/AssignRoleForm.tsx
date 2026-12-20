import type { GroupOption } from '@/domains/secrets';
import { useT } from '@/shared/i18n/useT';
import { routes } from '@/shared/routes';
import { InlineForm } from '@/shared/ui/InlineForm';
import { SelectField } from '@/shared/ui/SelectField';

import { RoleSelect } from './RoleSelect';

/** Adds one row: a group the user isn't a direct member of yet, and the role to give there. */
export function AssignRoleForm({ userId, groups }: { userId: number; groups: GroupOption[] }) {
    const t = useT();
    const options = groups.map((group) => ({ value: group.id, label: group.label }));
    const form = {
        action: routes.userRoleAssignments(userId),
        method: 'post',
        submitLabel: t('roles.assign'),
    } as const;
    const field = { label: t('roles.group_column'), name: 'group_id', options, className: 'min-w-64 flex-1' };
    return (
        <InlineForm {...form} resetOnSuccess>
            {(errors) => (
                <>
                    <SelectField {...field} error={errors.group_id} />
                    <RoleSelect name="role" defaultValue="viewer" />
                </>
            )}
        </InlineForm>
    );
}
