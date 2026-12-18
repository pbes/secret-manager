import { Form } from '@inertiajs/react';

import { ForgotPasswordFields } from '@/domains/identity';
import { useT } from '@/shared/i18n/useT';
import { GuestLayout } from '@/shared/layout/GuestLayout';

export default function ForgotPassword() {
    const t = useT();
    return (
        <GuestLayout title={t('auth.forgot_title')} description={t('auth.forgot_description')}>
            <Form action="/forgot-password" method="post">
                {({ errors, processing }) => <ForgotPasswordFields errors={errors} processing={processing} />}
            </Form>
        </GuestLayout>
    );
}
