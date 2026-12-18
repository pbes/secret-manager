import { type ReactNode, useId, useRef } from 'react';

import { usePlaceBelow } from './usePlaceBelow';

export interface PopoverMenuProps {
    label: string;
    trigger: ReactNode;
    triggerClassName?: string;
    children: ReactNode;
}

// No display utility here: it would override the browser's `display: none` for a closed popover.
const PANEL = 'm-0 rounded-card border border-line bg-card p-1.5 text-base text-ink shadow-raised';

/**
 * A native popover in the top layer: never clipped by a scrolling table, and it closes on Escape
 * or a click anywhere outside. It opens below the trigger, aligned to its right edge.
 */
export function PopoverMenu({ label, trigger, triggerClassName, children }: PopoverMenuProps) {
    const id = useId();
    const button = useRef<HTMLButtonElement>(null);
    const panel = useRef<HTMLDivElement>(null);
    usePlaceBelow(panel, button);
    return (
        <>
            <button ref={button} type="button" popoverTarget={id} aria-label={label} className={triggerClassName}>
                {trigger}
            </button>
            <div ref={panel} id={id} popover="auto" className={PANEL}>
                <div className="flex flex-col">{children}</div>
            </div>
        </>
    );
}
