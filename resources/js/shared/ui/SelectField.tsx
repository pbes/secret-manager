import { type SelectHTMLAttributes, useId } from 'react';

import { cn } from '../cn';
import { FieldError } from './FieldError';
import { FieldLabel } from './FieldLabel';
import { inputClass } from './inputClass';

export interface SelectOption {
    value: string;
    label: string;
}

export interface SelectFieldProps extends SelectHTMLAttributes<HTMLSelectElement> {
    label: string;
    options: SelectOption[];
    error?: string;
}

export function SelectField({ label, options, error, className, ...select }: SelectFieldProps) {
    const id = useId();
    return (
        <div className={cn('flex flex-col gap-1.5', className)}>
            <FieldLabel htmlFor={id}>{label}</FieldLabel>
            <select id={id} aria-invalid={Boolean(error)} className={inputClass(error)} {...select}>
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
            <FieldError message={error} />
        </div>
    );
}
