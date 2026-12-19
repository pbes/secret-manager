import { useT } from '@/shared/i18n/useT';
import { InlineForm } from '@/shared/ui/InlineForm';
import { SelectField } from '@/shared/ui/SelectField';
import { routes } from '@/shared/routes';

import { RoleSelect } from './RoleSelect';
import type { UserOption } from './types';

export function AddMemberForm({ groupId, users }: { groupId: string; users: UserOption[] }) {
    const t = useT();
    const options = users.map((user) => ({ value: String(user.id), label: `${user.name} · ${user.email}` }));
    const form = { action: routes.groupMembers(groupId), method: 'post', submitLabel: t('member.add') } as const;
    const field = { label: t('member.user'), name: 'user_id', options, className: 'min-w-56 flex-1' };
    return (
        <InlineForm {...form} resetOnSuccess>
            {(errors) => (
                <>
                    <SelectField {...field} error={errors.user_id} />
                    <RoleSelect name="role" defaultValue="viewer" />
                </>
            )}
        </InlineForm>
    );
}
