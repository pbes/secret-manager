import { useT } from '@/shared/i18n/useT';
import { ActionLink } from '@/shared/ui/ActionLink';
import { routes } from '@/shared/routes';

export function AddDeviceLink() {
    const t = useT();
    return <ActionLink href={routes.mfaDeviceCreate} label={t('mfa.add')} variant="solid" />;
}
