import { Link } from '@inertiajs/react';

import { useT } from '@/shared/i18n/useT';
import { GuestLayout } from '@/shared/layout/GuestLayout';
import { routes } from '@/shared/routes';

export default function LinkExpired() {
    const t = useT();
    return (
        <GuestLayout title={t('auth.link_expired_title')} description={t('auth.link_expired_description')}>
            <div className="flex flex-col gap-2 text-sm">
                <Link href={routes.forgotPassword} className="text-primary underline">
                    {t('auth.request_new_link')}
                </Link>
                <Link href={routes.login} className="text-ink-2 underline">
                    {t('auth.back_to_sign_in')}
                </Link>
            </div>
        </GuestLayout>
    );
}
