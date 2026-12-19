import { Form } from '@inertiajs/react';

import { NewPasswordFields, SubmitRow } from '@/domains/identity';
import { useT } from '@/shared/i18n/useT';
import { GuestLayout } from '@/shared/layout/GuestLayout';
import { routes } from '@/shared/routes';

export default function AcceptInvitation({ token, name, email }: { token: string; name: string; email: string }) {
    const t = useT();
    return (
        <GuestLayout
            title={t('auth.invitation_title', { name })}
            description={t('auth.invitation_description', { email })}
        >
            <Form action={routes.invitation(token)} method="post" className="flex flex-col gap-4">
                {({ errors, processing }) => (
                    <>
                        <NewPasswordFields errors={errors} />
                        <SubmitRow label={t('auth.invitation_action')} processing={processing} />
                    </>
                )}
            </Form>
        </GuestLayout>
    );
}
