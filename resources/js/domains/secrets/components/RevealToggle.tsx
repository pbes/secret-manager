import { Eye } from 'lucide-react';

import { useT } from '@/shared/i18n/useT';
import { Button } from '@/shared/ui/Button';

import { HideButton } from './HideButton';
import { TOGGLE_WIDTH } from './revealWidth';
import type { Revealing } from './useReveal';

/** Reveal, or Hide with its countdown while the value is shown. */
export function RevealToggle({ revealing }: { revealing: Revealing }) {
    const t = useT();
    if (revealing.value !== null) return <HideButton revealing={revealing} />;
    return (
        <Button size="sm" variant="ghost" onClick={() => void revealing.reveal()} className={TOGGLE_WIDTH}>
            <Eye aria-hidden className="size-3.5" />
            {t('secret.reveal')}
        </Button>
    );
}
