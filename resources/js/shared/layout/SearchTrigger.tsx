import { Search } from 'lucide-react';

import { useT } from '../i18n/useT';

const TRIGGER =
    'flex h-8 w-full items-center gap-2 rounded-control border border-rail-line bg-rail-raised/60 px-2.5 text-sm text-rail-ink-3 transition-colors hover:border-rail-ink-3/40 hover:text-rail-ink';

/** The sidebar's search field; Ctrl+K opens the same palette from anywhere. */
export function SearchTrigger({ onOpen }: { onOpen: () => void }) {
    const t = useT();
    return (
        <button type="button" onClick={onOpen} aria-label={t('search.label')} className={TRIGGER}>
            <Search aria-hidden className="size-4 shrink-0" />
            <span className="flex-1 truncate text-left">{t('search.trigger')}</span>
            <kbd className="rounded-tag border border-rail-line px-1.5 font-sans text-xs text-rail-ink-3">Ctrl K</kbd>
        </button>
    );
}
