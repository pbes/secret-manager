import { Form } from '@inertiajs/react';

import { useT } from '@/shared/i18n/useT';
import { FieldList } from '@/shared/ui/FieldList';
import { Section } from '@/shared/ui/Section';
import { SubmitButton } from '@/shared/ui/SubmitButton';
import { TextField } from '@/shared/ui/TextField';
import { routes } from '@/shared/routes';

import { PROFILE_FIELDS } from './fields';

export function ProfileSection({ name, email }: { name: string; email: string }) {
    const t = useT();
    return (
        <Form action={routes.profile} method="put">
            {({ errors, processing }) => (
                <Section
                    title={t('profile.title')}
                    footer={<SubmitButton label={t('action.save')} processing={processing} />}
                >
                    <FieldList fields={PROFILE_FIELDS} errors={errors} values={{ name }} />
                    <TextField label={t('auth.email')} value={email} disabled hint={t('profile.email_hint')} />
                </Section>
            )}
        </Form>
    );
}
