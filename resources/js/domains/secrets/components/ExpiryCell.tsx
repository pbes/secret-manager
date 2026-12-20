import { formatCalendarDate } from '@/shared/format';
import { useLocale } from '@/shared/i18n/useT';
import { Cell } from '@/shared/ui/Cell';

import { ExpiryChip } from './ExpiryChip';
import type { Secret } from './types';
import { useExpiry } from './useExpiry';

/** A chip once the date is near or past; otherwise the plain date, or a dash when it never expires. */
export function ExpiryCell({ secret }: { secret: Secret }) {
    const locale = useLocale();
    const expiry = useExpiry(secret);
    const date = secret.expires_on ? formatCalendarDate(secret.expires_on, locale) : '—';
    const flagged = expiry?.state === 'expired' || expiry?.state === 'expiring';
    return (
        <Cell className="text-sm whitespace-nowrap text-ink-2 tabular">
            {flagged ? <ExpiryChip expiry={expiry} /> : date}
        </Cell>
    );
}
