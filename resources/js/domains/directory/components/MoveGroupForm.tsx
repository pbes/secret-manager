import type { GroupOption } from '@/domains/secrets';
import { useT } from '@/shared/i18n/useT';
import { InlineForm } from '@/shared/ui/InlineForm';
import { SelectField } from '@/shared/ui/SelectField';
import { routes } from '@/shared/routes';

import { moveOptions } from './moveOptions';
import type { Group } from './types';

export interface MoveGroupFormProps {
    group: Group;
    targets: GroupOption[];
    canMoveToRoot: boolean;
}

export function MoveGroupForm({ group, targets, canMoveToRoot }: MoveGroupFormProps) {
    const t = useT();
    const options = moveOptions(targets, canMoveToRoot ? t('group.top_level') : null);
    const field = {
        label: t('group.move_to'),
        name: 'parent_id',
        options,
        defaultValue: group.parent_id ?? '',
        hideLabel: true,
    };
    const form = { action: routes.groupParent(group.id), method: 'put', submitLabel: t('group.move') } as const;
    return (
        <InlineForm {...form} submitVariant="danger" transform={(data) => ({ parent_id: data.parent_id || null })}>
            {(errors) => <SelectField {...field} error={errors.parent_id} />}
        </InlineForm>
    );
}
