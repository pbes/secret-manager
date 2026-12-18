import { useT } from '@/shared/i18n/useT';
import { Checkbox } from '@/shared/ui/Checkbox';
import { FieldList } from '@/shared/ui/FieldList';

import { GROUP_FIELDS } from './groupFields';
import type { Group } from './types';

export function GroupFields({ errors, group }: { errors: Record<string, string>; group?: Group }) {
    const t = useT();
    return (
        <div className="flex flex-col gap-4">
            <FieldList fields={GROUP_FIELDS} errors={errors} values={group} />
            <Checkbox
                label={t('group.hidden_label')}
                hint={t('group.hidden_hint')}
                name="hidden"
                defaultChecked={group?.hidden}
            />
        </div>
    );
}
