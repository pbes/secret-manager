import { Form } from '@inertiajs/react';

import { NewPasswordFields, SubmitRow } from '@/domains/identity';
import { useT } from '@/shared/i18n/useT';
import { GuestLayout } from '@/shared/layout/GuestLayout';
import { routes } from '@/shared/routes';

export default function ResetPassword({ token, email }: { token: string; email: string }) {
    const t = useT();
    return (
        <GuestLayout title={t('auth.reset_title')} description={email}>
            <Form
                action={routes.resetPassword}
                method="post"
                transform={(data) => ({ ...data, token, email })}
                className="flex flex-col gap-4"
            >
                {({ errors, processing }) => (
                    <>
                        <NewPasswordFields errors={errors} />
                        <SubmitRow label={t('auth.reset_action')} processing={processing} />
                    </>
                )}
            </Form>
        </GuestLayout>
    );
}
