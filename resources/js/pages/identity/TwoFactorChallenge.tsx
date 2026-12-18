import { Form } from '@inertiajs/react';

import { ChallengeFields } from '@/domains/identity';
import { useT } from '@/shared/i18n/useT';
import { GuestLayout } from '@/shared/layout/GuestLayout';

export default function TwoFactorChallenge() {
    const t = useT();
    return (
        <GuestLayout title={t('auth.challenge_title')} description={t('auth.challenge_description')}>
            <Form action="/two-factor-challenge" method="post" resetOnError>
                {({ errors, processing }) => <ChallengeFields errors={errors} processing={processing} />}
            </Form>
        </GuestLayout>
    );
}
