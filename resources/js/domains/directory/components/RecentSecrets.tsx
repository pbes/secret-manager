import { History } from 'lucide-react';

import { SecretCard } from '@/domains/secrets';
import { useT } from '@/shared/i18n/useT';
import { IconText } from '@/shared/ui/IconText';
import { Zone } from '@/shared/ui/Zone';

import { CardGrid } from './CardGrid';
import type { RecentSecret } from './types';

/** The hot path from home: secrets this person last copied or revealed, ready to copy again. */
export function RecentSecrets({ recent }: { recent: RecentSecret[] }) {
    const t = useT();
    if (recent.length === 0) return null;
    const label = <IconText icon={History} text={t('home.recent_title')} className="font-medium text-ink" />;
    const aside = <span className="hidden text-xs text-ink-3 sm:block">{t('home.recent_note')}</span>;
    return (
        <Zone label={label} aside={aside}>
            <CardGrid columns={2}>
                {recent.map(({ secret, group_path }) => (
                    <SecretCard key={secret.id} secret={secret} canReveal place={group_path} />
                ))}
            </CardGrid>
        </Zone>
    );
}
