import type { FormDataConvertible } from '@inertiajs/core';
import { Form } from '@inertiajs/react';
import type { ReactNode } from 'react';

import { FormActions } from './FormActions';
import { Panel } from './Panel';

type Errors = Record<string, string>;

export interface FormPanelProps {
    title: string;
    action: string;
    method: 'post' | 'put';
    submitLabel: string;
    onClose: () => void;
    /** Defaults to closing the panel; edit pages leave navigation to the server's redirect. */
    onSuccess?: () => void;
    transform?: (data: Record<string, FormDataConvertible>) => Record<string, FormDataConvertible>;
    children: (errors: Errors) => ReactNode;
}

/** A working panel holding one form: fields from `children`, then Cancel + submit; closes on success. */
export function FormPanel({ title, submitLabel, onClose, onSuccess = onClose, children, ...form }: FormPanelProps) {
    return (
        <Panel title={title} onClose={onClose}>
            <Form {...form} onSuccess={onSuccess}>
                {({ errors, processing }) => (
                    <>
                        {children(errors)}
                        <FormActions label={submitLabel} processing={processing} onCancel={onClose} />
                    </>
                )}
            </Form>
        </Panel>
    );
}
