import { Form } from '@inertiajs/react';
import { useState } from 'react';

import { useT } from '../i18n/useT';
import { Button } from './Button';
import { TextField } from './TextField';

export interface ConfirmDeleteProps {
    name: string;
    action: string;
    label: string;
}

/** GitHub-style guard: the delete button wakes up only once the exact name is typed. */
export function ConfirmDelete({ name, action, label }: ConfirmDeleteProps) {
    const t = useT();
    const [typed, setTyped] = useState('');
    const field = { label: t('danger.type_name', { name }), value: typed, autoComplete: 'off', spellCheck: false };
    const form = { action, method: 'delete', options: { preserveScroll: true } } as const;
    return (
        <Form {...form} className="flex flex-wrap items-end gap-2">
            {({ processing }) => (
                <>
                    <TextField {...field} onChange={(event) => setTyped(event.target.value)} className="w-64" />
                    <Button type="submit" variant="danger" disabled={processing || typed !== name}>
                        {label}
                    </Button>
                </>
            )}
        </Form>
    );
}
