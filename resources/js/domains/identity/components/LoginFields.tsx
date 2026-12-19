import { Link } from '@inertiajs/react';

import { useT } from '@/shared/i18n/useT';
import { FieldList } from '@/shared/ui/FieldList';
import { LINK } from '@/shared/ui/linkClass';
import { routes } from '@/shared/routes';

import { LOGIN_FIELDS } from './fields';
import { SubmitRow } from './SubmitRow';

export function LoginFields({ errors, processing }: { errors: Record<string, string>; processing: boolean }) {
    const t = useT();
    return (
        <div className="flex flex-col gap-4">
            <FieldList fields={LOGIN_FIELDS} errors={errors} />
            <SubmitRow label={t('auth.sign_in')} processing={processing}>
                <Link href={routes.forgotPassword} className={LINK}>
                    {t('auth.forgot_password')}
                </Link>
            </SubmitRow>
        </div>
    );
}
