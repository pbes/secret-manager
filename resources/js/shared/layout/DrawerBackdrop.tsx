/** Dims the page behind the sidebar drawer; a click outside the drawer closes it. */
export function DrawerBackdrop({ onClose }: { onClose: () => void }) {
    return <div aria-hidden onClick={onClose} className="fixed inset-0 z-30 bg-slate-950/40 lg:hidden" />;
}
