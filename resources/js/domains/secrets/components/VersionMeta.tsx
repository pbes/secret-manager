import { formatDateTime } from '@/shared/format';
import { useLocale, useT } from '@/shared/i18n/useT';

import type { VersionRow } from './types';

export function VersionMeta({ version }: { version: VersionRow }) {
    const t = useT();
    const locale = useLocale();
    const date = formatDateTime(version.created_at, locale);
    const author = version.created_by ?? t('secret.unknown_author');
    return <span className="shrink-0 text-sm text-ink-2">{t('secret.version_meta', { date, author })}</span>;
}
