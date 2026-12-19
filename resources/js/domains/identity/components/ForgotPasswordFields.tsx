import { Link } from '@inertiajs/react';

import { useT } from '@/shared/i18n/useT';
import { FieldList } from '@/shared/ui/FieldList';
import { LINK } from '@/shared/ui/linkClass';
import { routes } from '@/shared/routes';

import { EMAIL_FIELDS } from './fields';
import { SubmitRow } from './SubmitRow';

export function ForgotPasswordFields({ errors, processing }: { errors: Record<string, string>; processing: boolean }) {
    const t = useT();
    return (
        <div className="flex flex-col gap-4">
            <FieldList fields={EMAIL_FIELDS} errors={errors} />
            <SubmitRow label={t('auth.send_link')} processing={processing}>
                <Link href={routes.login} className={LINK}>
                    {t('auth.back_to_sign_in')}
                </Link>
            </SubmitRow>
        </div>
    );
}
