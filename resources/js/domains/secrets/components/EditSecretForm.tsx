import { useT } from '@/shared/i18n/useT';
import { FormPanel } from '@/shared/ui/FormPanel';

import { SecretFields } from './SecretFields';
import type { Secret } from './types';

export function EditSecretForm({ secret, onClose }: { secret: Secret; onClose: () => void }) {
    const t = useT();
    const panel = { title: t('secret.edit_title'), submitLabel: t('action.save'), onClose };
    return (
        <FormPanel {...panel} action={`/secrets/${secret.id}`} method="put">
            {(errors) => <SecretFields errors={errors} secret={secret} />}
        </FormPanel>
    );
}
