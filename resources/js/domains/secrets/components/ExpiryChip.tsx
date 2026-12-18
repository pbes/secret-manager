import { useT } from '@/shared/i18n/useT';
import { StatusChip } from '@/shared/ui/StatusChip';

import type { Expiry } from './expiry';

/** Only expired and soon-expiring secrets earn a chip; a distant date stays out of the way. */
export function ExpiryChip({ expiry }: { expiry: Expiry | null }) {
    const t = useT();
    if (expiry?.state === 'expired') return <StatusChip tone="danger" label={t('secret.expired')} />;
    if (expiry?.state === 'expiring') {
        return <StatusChip tone="warning" label={t('secret.expires_in', { count: expiry.days })} />;
    }
    return null;
}
