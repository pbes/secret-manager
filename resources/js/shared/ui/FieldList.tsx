import type { InputHTMLAttributes } from 'react';

import { useT } from '../i18n/useT';
import { TextField } from './TextField';

/** A text field described as data; `label` and `hint` are translation keys. */
export interface FieldSpec extends Omit<InputHTMLAttributes<HTMLInputElement>, 'name'> {
    name: string;
    label: string;
    hint?: string;
}

export interface FieldListProps {
    fields: FieldSpec[];
    errors: Record<string, string>;
    values?: object;
}

const valueOf = (values: object, name: string): string | undefined => {
    const value: unknown = (values as Record<string, unknown>)[name];
    return typeof value === 'string' || typeof value === 'number' ? String(value) : undefined;
};

export function FieldList({ fields, errors, values = {} }: FieldListProps) {
    const t = useT();
    return fields.map(({ label, hint, ...field }) => (
        <TextField
            key={field.name}
            {...field}
            label={t(label)}
            hint={hint && t(hint)}
            defaultValue={valueOf(values, field.name)}
            error={errors[field.name]}
        />
    ));
}
