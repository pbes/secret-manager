import { useT } from '@/shared/i18n/useT';
import { ActionLink } from '@/shared/ui/ActionLink';
import { Badge } from '@/shared/ui/Badge';
import { routes } from '@/shared/routes';

import type { VersionRow } from './types';
import { VersionMeta } from './VersionMeta';
import { VersionValue } from './VersionValue';

export interface VersionItemProps {
    secretId: string;
    version: VersionRow;
    current: boolean;
}

export function VersionItem({ secretId, version, current }: VersionItemProps) {
    const t = useT();
    const versionId = version.id;
    const restoreUrl = routes.versionRestorations(secretId, versionId);
    const restore = <ActionLink href={restoreUrl} method="post" label={t('secret.restore')} variant="link" />;
    return (
        <li className="flex flex-wrap items-center gap-3 py-2.5">
            <span className="w-10 font-medium text-ink tabular">v{version.version}</span>
            <VersionMeta version={version} />
            <VersionValue url={routes.versionReveals(secretId, versionId)} />
            <span className="flex w-20 justify-end">
                {current ? <Badge tone="primary">{t('secret.current')}</Badge> : restore}
            </span>
        </li>
    );
}
