import { useT } from '@/shared/i18n/useT';
import { Card } from '@/shared/ui/Card';

import { DetailRow } from './DetailRow';
import { secretDetailRows } from './secretDetailRows';
import type { SecretPageProps } from './types';

export function SecretDetails({ page }: { page: SecretPageProps }) {
    const t = useT();
    return (
        <Card>
            <dl className="divide-y divide-line">
                {secretDetailRows(page).map(({ label, content }) => (
                    <DetailRow key={label} label={t(label)}>
                        {content}
                    </DetailRow>
                ))}
            </dl>
        </Card>
    );
}
