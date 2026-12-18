import type { FormDataConvertible } from '@inertiajs/core';
import { Form } from '@inertiajs/react';
import type { ReactNode } from 'react';

import { Button } from './Button';
import type { ButtonVariant } from './buttonClass';

export interface InlineFormProps {
    action: string;
    method: 'post' | 'put';
    submitLabel: string;
    transform?: (data: Record<string, FormDataConvertible>) => Record<string, FormDataConvertible>;
    resetOnSuccess?: boolean;
    submitVariant?: ButtonVariant;
    children: (errors: Record<string, string>) => ReactNode;
}

/** A one-row form: fields from `children` followed by the submit button. */
export function InlineForm({ submitLabel, submitVariant, children, ...form }: InlineFormProps) {
    return (
        <Form {...form}>
            {({ errors, processing }) => (
                <div className="flex flex-wrap items-end gap-2">
                    {children(errors)}
                    <Button type="submit" variant={submitVariant} disabled={processing}>
                        {submitLabel}
                    </Button>
                </div>
            )}
        </Form>
    );
}
