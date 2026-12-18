import { useCallback, useRef, useState } from 'react';

import { SearchDialog } from './SearchDialog';
import { SearchTrigger } from './SearchTrigger';
import { useHotkey } from './useHotkey';

/** The top-bar search field; Ctrl+K opens the palette from anywhere. Escape closes it. */
export function CommandSearch() {
    const dialog = useRef<HTMLDialogElement>(null);
    const [open, setOpen] = useState(false);
    const show = useCallback(() => (setOpen(true), dialog.current?.showModal()), []);
    const close = useCallback(() => dialog.current?.close(), []);
    useHotkey('k', show);
    return (
        <>
            <SearchTrigger onOpen={show} />
            <dialog
                ref={dialog}
                onClose={() => setOpen(false)}
                className="m-auto mt-[12vh] w-[min(36rem,calc(100vw-2rem))] rounded-zone border border-line bg-card p-0 text-ink shadow-[0_24px_64px_-16px_rgb(0_0_0/0.35)] backdrop:bg-black/30"
            >
                {open && <SearchDialog onClose={close} />}
            </dialog>
        </>
    );
}
