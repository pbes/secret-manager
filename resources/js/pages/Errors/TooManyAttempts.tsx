import { Link } from '@inertiajs/react';

import { useT } from '@/shared/i18n/useT';
import { GuestLayout } from '@/shared/layout/GuestLayout';
import { routes } from '@/shared/routes';

export default function TooManyAttempts({ seconds }: { seconds: number }) {
    const t = useT();
    return (
        <GuestLayout title={t('error.too_many_title')} description={t('error.too_many_description', { seconds })}>
            <Link href={routes.home} className="text-primary underline">
                {t('error.home')}
            </Link>
        </GuestLayout>
    );
}
