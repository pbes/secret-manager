import { Menu, X } from 'lucide-react';

import { useT } from '../i18n/useT';

/** Opens the sidebar drawer below lg; the drawer covers the page, so the same button closes it. */
export function MenuButton({ open, onToggle }: { open: boolean; onToggle: () => void }) {
    const t = useT();
    const Icon = open ? X : Menu;
    return (
        <button
            type="button"
            onClick={onToggle}
            aria-expanded={open}
            aria-label={t(open ? 'nav.close_menu' : 'nav.open_menu')}
            className="-ml-1.5 flex size-8 shrink-0 items-center justify-center rounded-control text-ink-2 hover:bg-zone hover:text-ink lg:hidden"
        >
            <Icon aria-hidden className="size-5" />
        </button>
    );
}
