import { type InputHTMLAttributes, useId } from 'react';

import { cn } from '../cn';
import { FieldError } from './FieldError';
import { FieldLabel } from './FieldLabel';
import { FieldNote } from './FieldNote';
import { inputClass } from './inputClass';

export interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
    label: string;
    error?: string;
    hint?: string;
}

export function TextField({ label, error, hint, className, ...input }: TextFieldProps) {
    const id = useId();
    const note = `${id}-note`;
    return (
        <div className={cn('flex flex-col gap-1.5', className)}>
            <FieldLabel htmlFor={id}>{label}</FieldLabel>
            <input
                id={id}
                aria-invalid={Boolean(error)}
                aria-describedby={note}
                className={inputClass(error)}
                {...input}
            />
            {error ? <FieldError id={note} message={error} /> : <FieldNote id={note} text={hint} />}
        </div>
    );
}
