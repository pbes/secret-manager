import { useT } from '@/shared/i18n/useT';
import { FormPanel } from '@/shared/ui/FormPanel';
import { routes } from '@/shared/routes';

import { SecretFields } from './SecretFields';

export function NewSecretForm({ groupId, onClose }: { groupId: string; onClose: () => void }) {
    const t = useT();
    const panel = { title: t('secret.new_title'), submitLabel: t('secret.create'), onClose };
    return (
        <FormPanel {...panel} action={routes.groupSecrets(groupId)} method="post">
            {(errors) => <SecretFields errors={errors} />}
        </FormPanel>
    );
}
