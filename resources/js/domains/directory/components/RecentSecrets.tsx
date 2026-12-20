import { SecretTable } from '@/domains/secrets';
import { useT } from '@/shared/i18n/useT';
import { SectionHeading } from '@/shared/ui/SectionHeading';

import type { RecentSecret } from './types';

/** The hot path from home: secrets this person last copied or revealed, ready to copy again. */
export function RecentSecrets({ recent }: { recent: RecentSecret[] }) {
    const t = useT();
    if (recent.length === 0) return null;
    const rows = recent.map(({ secret, group_path }) => ({ secret, canReveal: true, place: group_path }));
    const note = <span className="text-sm text-ink-3">{t('home.recent_note')}</span>;
    return (
        <section className="flex flex-col gap-3">
            <SectionHeading title={t('home.recent_title')} aside={note} />
            <SecretTable rows={rows} withPlace />
        </section>
    );
}
