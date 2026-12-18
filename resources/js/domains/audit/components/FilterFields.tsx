import { useT } from '@/shared/i18n/useT';
import { FieldList } from '@/shared/ui/FieldList';
import { SelectField } from '@/shared/ui/SelectField';

import { TEXT_FILTERS } from './filterFields';
import type { LogFilterValues } from './types';

export function FilterFields({ filters, actions }: { filters: LogFilterValues; actions: string[] }) {
    const t = useT();
    const options = [
        { value: '', label: t('audit.any_action') },
        ...actions.map((action) => ({ value: action, label: action })),
    ];
    return (
        <>
            <SelectField
                label={t('audit.action')}
                name="action"
                options={options}
                defaultValue={filters.action ?? ''}
            />
            <FieldList fields={TEXT_FILTERS} errors={{}} values={filters} />
        </>
    );
}
