import { formatDate } from '@/shared/format';
import { useLocale } from '@/shared/i18n/useT';
import { Cell } from '@/shared/ui/Cell';

import { ExpiryCell } from './ExpiryCell';
import type { Secret } from './types';

const DATE = 'text-sm whitespace-nowrap text-ink-2 tabular';

export function RowDates({ secret, withUpdated }: { secret: Secret; withUpdated: boolean }) {
    const locale = useLocale();
    return (
        <>
            <ExpiryCell secret={secret} />
            {withUpdated && <Cell className={DATE}>{formatDate(secret.updated_at, locale)}</Cell>}
        </>
    );
}
