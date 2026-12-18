import type { InputHTMLAttributes } from 'react';

export interface CheckboxProps extends InputHTMLAttributes<HTMLInputElement> {
    label: string;
    hint?: string;
}

export function Checkbox({ label, hint, ...input }: CheckboxProps) {
    return (
        <label className="flex items-start gap-2.5 text-base text-ink">
            <input type="checkbox" value="1" className="mt-0.5 size-4 accent-[var(--primary)]" {...input} />
            <span className="flex flex-col gap-0.5">
                <span className="font-medium">{label}</span>
                {hint && <span className="text-sm text-ink-3">{hint}</span>}
            </span>
        </label>
    );
}
