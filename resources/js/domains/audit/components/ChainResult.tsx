import { ShieldAlert, ShieldCheck } from 'lucide-react';

import { useT } from '@/shared/i18n/useT';
import { IconText } from '@/shared/ui/IconText';

import type { ChainReport } from './types';

export function ChainResult({ report }: { report: ChainReport }) {
    const t = useT();
    const broken = report.first_broken_id;
    const result =
        broken === null
            ? { icon: ShieldCheck, text: t('audit.chain_intact', { count: report.checked }), className: 'text-success' }
            : { icon: ShieldAlert, text: t('audit.chain_broken', { id: broken }), className: 'text-danger' };
    return (
        <span aria-live="polite">
            <IconText {...result} />
        </span>
    );
}
