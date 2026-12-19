import { Link } from '@inertiajs/react';

import { useT } from '@/shared/i18n/useT';
import { GuestLayout } from '@/shared/layout/GuestLayout';
import { routes } from '@/shared/routes';
import { HttpStatus } from '@/shared/http';

/** Statuses with their own translated title. */
const TRANSLATED: number[] = [
    HttpStatus.Forbidden,
    HttpStatus.NotFound,
    HttpStatus.PageExpired,
    HttpStatus.ServerError,
    HttpStatus.ServiceUnavailable,
];

export default function Error({ error }: { error: { status: number; message: string } }) {
    const t = useT();
    const known = TRANSLATED.includes(error.status);
    return (
        <GuestLayout title={known ? t(`error.${error.status}`) : String(error.status)} description={error.message}>
            <Link href={routes.home} className="text-primary underline">
                {t('error.home')}
            </Link>
        </GuestLayout>
    );
}
