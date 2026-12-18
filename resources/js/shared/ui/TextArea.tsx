import { type TextareaHTMLAttributes, useId } from 'react';

import { cn } from '../cn';
import { FieldError } from './FieldError';
import { FieldLabel } from './FieldLabel';
import { inputClass } from './inputClass';

export interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    label: string;
    error?: string;
    mono?: boolean;
}

export function TextArea({ label, error, mono, className, ...textarea }: TextAreaProps) {
    const id = useId();
    const look = cn('min-h-20 py-1.5', mono && 'font-mono text-sm');
    return (
        <div className={cn('flex flex-col gap-1.5', className)}>
            <FieldLabel htmlFor={id}>{label}</FieldLabel>
            <textarea
                id={id}
                aria-invalid={Boolean(error)}
                aria-describedby={`${id}-error`}
                className={inputClass(error, look)}
                {...textarea}
            />
            <FieldError id={`${id}-error`} message={error} />
        </div>
    );
}
