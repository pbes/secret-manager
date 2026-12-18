import type { ReactNode } from 'react';

import { Button } from '@/shared/ui/Button';

/** Full-width primary submit with an optional secondary line under it. */
export function SubmitRow({
    label,
    processing,
    children,
}: {
    label: string;
    processing: boolean;
    children?: ReactNode;
}) {
    return (
        <div className="flex flex-col gap-3 pt-1">
            <Button type="submit" variant="solid" disabled={processing} className="w-full">
                {label}
            </Button>
            {children && <div className="text-center text-sm text-ink-2">{children}</div>}
        </div>
    );
}
