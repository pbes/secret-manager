import { useT } from '@/shared/i18n/useT';
import { InlineForm } from '@/shared/ui/InlineForm';
import { SelectField } from '@/shared/ui/SelectField';
import { routes } from '@/shared/routes';

import type { GroupOption } from './groupOption';
import type { Secret } from './types';

/** The danger-zone move: pick another group you can edit and move the secret there. */
export function MoveSecretForm({ secret, targets }: { secret: Secret; targets: GroupOption[] }) {
    const t = useT();
    const options = targets.map((target) => ({ value: target.id, label: target.label }));
    const field = { label: t('secret.target_group'), hideLabel: true, name: 'group_id', options };
    const form = { action: routes.secretGroup(secret.id), method: 'put', submitLabel: t('secret.move') } as const;
    return (
        <InlineForm {...form} submitVariant="danger">
            {(errors) => <SelectField {...field} defaultValue={secret.group_id} error={errors.group_id} />}
        </InlineForm>
    );
}
