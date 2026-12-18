import { formatCalendarDate } from '@/shared/format';
import { useLocale, useT } from '@/shared/i18n/useT';

import { ExpiryChip } from './ExpiryChip';
import type { Secret } from './types';
import { useExpiry } from './useExpiry';

export function ExpiryValue({ secret }: { secret: Secret }) {
    const t = useT();
    const locale = useLocale();
    const expiry = useExpiry(secret);
    if (!secret.expires_on) return <span className="text-ink-3">{t('secret.never_expires')}</span>;
    return (
        <span className="flex flex-wrap items-center gap-2">
            {formatCalendarDate(secret.expires_on, locale)}
            <ExpiryChip expiry={expiry} />
        </span>
    );
}
