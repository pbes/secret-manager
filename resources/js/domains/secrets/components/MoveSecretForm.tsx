import { useT } from '@/shared/i18n/useT';
import { FormPanel } from '@/shared/ui/FormPanel';
import { SelectField } from '@/shared/ui/SelectField';

import type { GroupOption } from './groupOption';
import type { Secret } from './types';

export interface MoveSecretFormProps {
    secret: Secret;
    targets: GroupOption[];
    onClose: () => void;
}

export function MoveSecretForm({ secret, targets, onClose }: MoveSecretFormProps) {
    const t = useT();
    const options = targets.map((target) => ({ value: target.id, label: target.label }));
    const panel = { title: t('secret.move_title'), submitLabel: t('secret.move'), onClose };
    return (
        <FormPanel {...panel} action={`/secrets/${secret.id}/group`} method="put">
            {(errors) => (
                <SelectField
                    label={t('secret.target_group')}
                    name="group_id"
                    options={options}
                    defaultValue={secret.group_id}
                    error={errors.group_id}
                />
            )}
        </FormPanel>
    );
}
