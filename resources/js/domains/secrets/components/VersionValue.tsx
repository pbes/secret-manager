import { useT } from '@/shared/i18n/useT';
import { FieldError } from '@/shared/ui/FieldError';

import { RevealToggle } from './RevealToggle';
import { useReveal } from './useReveal';
import { ValueWell } from './ValueWell';

/** A historical value, masked in place until revealed (logged as a version reveal). */
export function VersionValue({ url }: { url: string }) {
    const t = useT();
    const revealing = useReveal(url);
    return (
        <div className="flex min-w-0 flex-1 basis-64 flex-col gap-1">
            <ValueWell revealing={revealing} actions={<RevealToggle revealing={revealing} />} />
            <FieldError message={revealing.failed ? t('secret.unavailable') : undefined} />
        </div>
    );
}
