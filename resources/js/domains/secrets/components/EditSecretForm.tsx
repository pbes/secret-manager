import { useT } from '@/shared/i18n/useT';
import { FormPanel } from '@/shared/ui/FormPanel';
import { routes } from '@/shared/routes';

import { SecretFields } from './SecretFields';
import type { Secret } from './types';

export function EditSecretForm({ secret, onCancel }: { secret: Secret; onCancel: () => void }) {
    const t = useT();
    const panel = {
        title: t('secret.edit_title'),
        submitLabel: t('action.save'),
        onClose: onCancel,
        onSuccess: () => undefined,
    };
    return (
        <FormPanel {...panel} action={routes.secret(secret.id)} method="put">
            {(errors) => <SecretFields errors={errors} secret={secret} />}
        </FormPanel>
    );
}
