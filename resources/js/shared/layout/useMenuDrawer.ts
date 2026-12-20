import { useCallback, useState } from 'react';

import { useEscape } from '../useEscape';

/** Open state of the sidebar drawer below lg; Escape closes it. */
export function useMenuDrawer() {
    const [open, setOpen] = useState(false);
    const close = useCallback(() => setOpen(false), []);
    const toggle = useCallback(() => setOpen((current) => !current), []);
    useEscape(open, close);
    return { open, close, toggle };
}
