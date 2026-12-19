import { useT } from '@/shared/i18n/useT';
import { FormPanel } from '@/shared/ui/FormPanel';
import { routes } from '@/shared/routes';

import { GroupFields } from './GroupFields';
import type { Group } from './types';

export function EditGroupForm({ group, onCancel }: { group: Group; onCancel: () => void }) {
    const t = useT();
    const panel = {
        title: t('group.edit_title'),
        submitLabel: t('action.save'),
        onClose: onCancel,
        onSuccess: () => undefined,
    };
    return (
        <FormPanel
            {...panel}
            action={routes.group(group.id)}
            method="put"
            transform={(data) => ({ ...data, parent_id: group.parent_id })}
        >
            {(errors) => <GroupFields errors={errors} group={group} />}
        </FormPanel>
    );
}
