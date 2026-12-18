import { type RefObject, useEffect } from 'react';

import { placeBelow } from './placeBelow';

/** Keeps an open popover anchored under its trigger (React has no `onToggle` for popovers). */
export function usePlaceBelow(panel: RefObject<HTMLElement | null>, trigger: RefObject<HTMLElement | null>): void {
    useEffect(() => {
        const element = panel.current;
        if (!element) return undefined;
        const place = () => placeBelow(element, trigger.current);
        element.addEventListener('toggle', place);
        window.addEventListener('resize', place);
        return () => {
            element.removeEventListener('toggle', place);
            window.removeEventListener('resize', place);
        };
    }, [panel, trigger]);
}
