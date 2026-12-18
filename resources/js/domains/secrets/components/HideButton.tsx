import { EyeOff } from 'lucide-react';

import { useT } from '@/shared/i18n/useT';
import { Button } from '@/shared/ui/Button';

import type { Revealing } from './useReveal';

/** Replaces Reveal while the value is shown; the countdown says when it hides by itself. */
export function HideButton({ revealing }: { revealing: Revealing }) {
    const t = useT();
    return (
        <Button size="sm" variant="ghost" onClick={revealing.hide}>
            <EyeOff aria-hidden className="size-3.5" />
            {t('secret.hide')}
            <span aria-hidden className="text-ink-3 tabular">
                {t('secret.seconds', { seconds: revealing.secondsLeft })}
            </span>
        </Button>
    );
}
