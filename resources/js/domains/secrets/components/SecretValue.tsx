import { useT } from '@/shared/i18n/useT';
import { FieldError } from '@/shared/ui/FieldError';
import { routes } from '@/shared/routes';

import { useCopy } from './useCopy';
import { useReveal } from './useReveal';
import { ValueActions } from './ValueActions';
import { ValueWell } from './ValueWell';

/** Masked by default; Reveal shows the value in place (auto-hides, Esc hides), Copy never shows it. */
export function SecretValue({ secretId }: { secretId: string }) {
    const t = useT();
    const revealing = useReveal(routes.secretReveals(secretId));
    const copying = useCopy(routes.secretCopies(secretId));
    return (
        <div className="mt-auto flex flex-col gap-2">
            <ValueWell revealing={revealing} actions={<ValueActions copying={copying} revealing={revealing} />} />
            <FieldError message={revealing.failed || copying.failed ? t('secret.unavailable') : undefined} />
        </div>
    );
}
