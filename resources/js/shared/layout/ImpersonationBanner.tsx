import { Link } from '@inertiajs/react';
import { VenetianMask } from 'lucide-react';

import { useT } from '../i18n/useT';
import { useSharedProps } from '../usePageProps';
import { routes } from '../routes';

/** Persistent while an admin acts as someone else; one click switches back. */
export function ImpersonationBanner() {
    const { auth } = useSharedProps();
    const t = useT();
    if (!auth.impersonator || !auth.user) {
        return null;
    }
    return (
        <div
            aria-live="polite"
            className="flex items-center justify-center gap-3 bg-warning px-4 py-1.5 text-sm font-medium text-black"
        >
            <VenetianMask aria-hidden className="size-4" />
            <span>{t('impersonation.banner', { admin: auth.impersonator.name, user: auth.user.name })}</span>
            <Link href={routes.impersonation} method="delete" as="button" className="underline">
                {t('impersonation.stop')}
            </Link>
        </div>
    );
}
