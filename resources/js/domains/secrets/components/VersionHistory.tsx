import { useT } from '@/shared/i18n/useT';
import { Section } from '@/shared/ui/Section';

import type { VersionRow } from './types';
import { VersionItem } from './VersionItem';

/** Every value the secret has had; editors can view (logged) and restore any of them. */
export function VersionHistory({ secretId, versions }: { secretId: string; versions: VersionRow[] }) {
    const t = useT();
    return (
        <Section title={t('secret.history_title')} description={t('secret.history_description')}>
            <ul className="divide-y divide-line">
                {versions.map((version, index) => (
                    <VersionItem key={version.id} secretId={secretId} version={version} current={index === 0} />
                ))}
            </ul>
        </Section>
    );
}
