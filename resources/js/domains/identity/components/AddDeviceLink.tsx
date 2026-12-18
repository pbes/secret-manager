import { useT } from '@/shared/i18n/useT';
import { ActionLink } from '@/shared/ui/ActionLink';

export function AddDeviceLink() {
    const t = useT();
    return <ActionLink href="/profile/mfa-devices/create" label={t('mfa.add')} variant="solid" />;
}
