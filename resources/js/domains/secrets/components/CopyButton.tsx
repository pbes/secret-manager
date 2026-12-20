import { Check, Copy } from 'lucide-react';

import { useT } from '@/shared/i18n/useT';
import { Button } from '@/shared/ui/Button';

import { CopyLabel } from './CopyLabel';
import type { Copying } from './useCopy';

/** Fixed width so the copied state never shifts the row or well around it. */
export function CopyButton({ copying }: { copying: Copying }) {
    const t = useT();
    const Icon = copying.copied ? Check : Copy;
    const variant = copying.copied ? 'secondary' : 'primary';
    return (
        <Button size="sm" variant={variant} onClick={() => void copying.copy()} className="min-w-[8.25rem]">
            <Icon aria-hidden className="size-3.5" />
            <CopyLabel copying={copying} />
            <span className="sr-only" aria-live="polite">
                {copying.copied ? t('secret.copied_announcement') : ''}
            </span>
        </Button>
    );
}
