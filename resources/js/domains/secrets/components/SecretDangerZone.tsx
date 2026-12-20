import { useT } from '@/shared/i18n/useT';
import { ConfirmDelete } from '@/shared/ui/ConfirmDelete';
import { DangerRow } from '@/shared/ui/DangerRow';
import { DangerZone } from '@/shared/ui/DangerZone';
import { routes } from '@/shared/routes';

import { MoveSecretForm } from './MoveSecretForm';
import type { SecretPageProps } from './types';

export function SecretDangerZone({ page }: { page: SecretPageProps }) {
    const t = useT();
    const { secret } = page;
    const canMove = page.move_targets.some((target) => target.id !== secret.group_id);
    const remove = { name: secret.name, action: routes.secret(secret.id), label: t('secret.delete') };
    return (
        <DangerZone>
            {canMove && (
                <DangerRow title={t('secret.move_title')} description={t('secret.move_hint')}>
                    <MoveSecretForm secret={secret} targets={page.move_targets} />
                </DangerRow>
            )}
            <DangerRow title={t('secret.delete_title')} description={t('secret.delete_hint')}>
                <ConfirmDelete {...remove} />
            </DangerRow>
        </DangerZone>
    );
}
