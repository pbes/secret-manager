import type { MouseEvent } from 'react';

/** Closes the popover menu an action lives in, once the action is chosen. */
export function closeMenu(event: MouseEvent): void {
    event.currentTarget.closest<HTMLElement>('[popover]')?.hidePopover();
}
