import { Form } from '@inertiajs/react';

import { LoginFields } from '@/domains/identity';
import { useT } from '@/shared/i18n/useT';
import { GuestLayout } from '@/shared/layout/GuestLayout';
import { routes } from '@/shared/routes';

export default function Login() {
    const t = useT();
    return (
        <GuestLayout title={t('auth.sign_in_title')}>
            <Form action={routes.login} method="post" resetOnError={['password']}>
                {({ errors, processing }) => <LoginFields errors={errors} processing={processing} />}
            </Form>
        </GuestLayout>
    );
}
