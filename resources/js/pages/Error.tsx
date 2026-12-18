import { Link } from '@inertiajs/react';

import { useT } from '@/shared/i18n/useT';
import { GuestLayout } from '@/shared/layout/GuestLayout';

export default function Error({ error }: { error: { status: number; message: string } }) {
    const t = useT();
    const known = [403, 404, 419, 500, 503].includes(error.status);
    return (
        <GuestLayout title={known ? t(`error.${error.status}`) : String(error.status)} description={error.message}>
            <Link href="/" className="text-primary underline">
                {t('error.home')}
            </Link>
        </GuestLayout>
    );
}
