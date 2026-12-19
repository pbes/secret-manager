import { Form } from '@inertiajs/react';

import { routes } from '@/shared/routes';

import { EnrollFields } from './EnrollFields';

export function EnrollForm() {
    return (
        <Form action={routes.mfaDevices} method="post">
            {({ errors, processing }) => <EnrollFields errors={errors} processing={processing} />}
        </Form>
    );
}
