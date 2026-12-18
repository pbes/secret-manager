import { Form } from '@inertiajs/react';

import { useT } from '@/shared/i18n/useT';
import { FieldList } from '@/shared/ui/FieldList';
import { Section } from '@/shared/ui/Section';
import { SubmitButton } from '@/shared/ui/SubmitButton';

import { CURRENT_PASSWORD_FIELDS } from './fields';

export function PasswordSection() {
    const t = useT();
    return (
        <Form action="/profile/password" method="put" resetOnSuccess resetOnError>
            {({ errors, processing }) => (
                <Section
                    title={t('password.title')}
                    description={t('password.description')}
                    footer={<SubmitButton label={t('password.action')} processing={processing} />}
                >
                    <FieldList fields={CURRENT_PASSWORD_FIELDS} errors={errors} />
                </Section>
            )}
        </Form>
    );
}
