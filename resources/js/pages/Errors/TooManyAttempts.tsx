import { Link } from '@inertiajs/react';

import { useT } from '@/shared/i18n/useT';
import { GuestLayout } from '@/shared/layout/GuestLayout';

export default function TooManyAttempts({ seconds }: { seconds: number }) {
    const t = useT();
    return (
        <GuestLayout title={t('error.too_many_title')} description={t('error.too_many_description', { seconds })}>
            <Link href="/" className="text-primary underline">
                {t('error.home')}
            </Link>
        </GuestLayout>
    );
}
