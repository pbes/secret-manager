import { useState } from 'react';

import { type Secret, SecretTable } from '@/domains/secrets';
import { useT } from '@/shared/i18n/useT';
import { SectionHeading } from '@/shared/ui/SectionHeading';

import { matchesFilter } from './secretFilter';
import { SecretFilterField } from './SecretFilterField';

/** Enough rows that scanning by eye gets slow; below this the filter would only be noise. */
const FILTER_THRESHOLD = 6;

export function GroupSecrets({ secrets, canReveal }: { secrets: Secret[]; canReveal: boolean }) {
    const t = useT();
    const [filter, setFilter] = useState('');
    const shown = secrets.filter((secret) => matchesFilter(secret, filter));
    const count = (
        <span className="text-sm text-ink-3 tabular">{t('group.secret_count', { count: secrets.length })}</span>
    );
    const field = <SecretFilterField value={filter} onChange={setFilter} />;
    return (
        <section className="flex flex-col gap-3">
            <SectionHeading
                title={t('group.secrets_here')}
                aside={secrets.length >= FILTER_THRESHOLD ? field : count}
            />
            <SecretTable rows={shown.map((secret) => ({ secret, canReveal }))} />
            {shown.length === 0 && <p className="text-sm text-ink-3">{t('group.no_filter_match')}</p>}
        </section>
    );
}
