import { useT } from '@/shared/i18n/useT';
import { ActionLink } from '@/shared/ui/ActionLink';
import { useFlash } from '@/shared/usePageProps';

import { ChainResult } from './ChainResult';
import type { ChainReport } from './types';

/** Re-verifies every hash and signature in the chain; the result is logged too. */
export function ChainCheck() {
    const t = useT();
    const report = useFlash<ChainReport>('chainReport');
    return (
        <span className="flex items-center gap-3">
            {report && <ChainResult report={report} />}
            <ActionLink href="/admin/business-log/verification" method="post" label={t('audit.verify')} />
        </span>
    );
}
