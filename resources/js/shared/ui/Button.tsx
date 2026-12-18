import type { ButtonHTMLAttributes } from 'react';

import { type ButtonVariant, buttonClass } from './buttonClass';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
    size?: 'sm' | 'md';
}

export function Button({ variant = 'secondary', size = 'md', className, type = 'button', ...props }: ButtonProps) {
    return <button type={type} className={buttonClass(variant, size, className)} {...props} />;
}
