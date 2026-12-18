import type { LucideIcon } from 'lucide-react';

import { Button, type ButtonProps } from './Button';

export interface IconButtonProps extends ButtonProps {
    icon: LucideIcon;
    label: string;
}

/** A button with a leading icon and a visible label. */
export function IconButton({ icon: Icon, label, ...button }: IconButtonProps) {
    return (
        <Button {...button}>
            <Icon aria-hidden className="size-4" />
            {label}
        </Button>
    );
}
