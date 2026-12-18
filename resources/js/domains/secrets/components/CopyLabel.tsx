import { useT } from '@/shared/i18n/useT';

import type { Copying } from './useCopy';

/** The countdown is visual only; screen readers hear one announcement instead of a tick every second. */
export function CopyLabel({ copying }: { copying: Copying }) {
    const t = useT();
    if (!copying.copied) return t('secret.copy');
    return (
        <>
            {t('secret.copied')}
            <span aria-hidden className="text-ink-3 tabular">
                {t('secret.seconds', { seconds: copying.secondsLeft })}
            </span>
        </>
    );
}
