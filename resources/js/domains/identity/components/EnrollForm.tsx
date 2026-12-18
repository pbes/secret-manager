import { Form } from '@inertiajs/react';

import { EnrollFields } from './EnrollFields';

export function EnrollForm() {
    return (
        <Form action="/profile/mfa-devices" method="post">
            {({ errors, processing }) => <EnrollFields errors={errors} processing={processing} />}
        </Form>
    );
}
