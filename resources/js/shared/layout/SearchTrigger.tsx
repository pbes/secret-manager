import { Search } from 'lucide-react';

import { useT } from '../i18n/useT';

const TRIGGER =
    'flex size-8 items-center justify-center gap-2 rounded-control border border-line bg-card text-ink-3 hover:border-line-strong md:w-full md:max-w-sm md:justify-start md:px-2.5';

/** A full field from tablet width up; an icon button on phones. */
export function SearchTrigger({ onOpen }: { onOpen: () => void }) {
    const t = useT();
    return (
        <button type="button" onClick={onOpen} aria-label={t('search.label')} className={TRIGGER}>
            <Search aria-hidden className="size-4" />
            <span className="hidden flex-1 text-left md:inline">{t('search.trigger')}</span>
            <kbd className="hidden rounded-[4px] border border-line px-1.5 font-sans text-xs text-ink-3 md:inline">
                Ctrl K
            </kbd>
        </button>
    );
}
