import { Link } from '@inertiajs/react';
import { Folder, KeyRound } from 'lucide-react';

import { moveFocus } from './moveFocus';
import type { SearchEntry } from './useSearch';

const LINK = 'flex items-center gap-3 rounded-control px-2.5 py-2 hover:bg-zone focus:bg-zone focus:outline-none';

export function SearchResult({ entry, onChoose }: { entry: SearchEntry; onChoose: () => void }) {
    const Icon = entry.kind === 'secret' ? KeyRound : Folder;
    return (
        <Link href={entry.href} onClick={onChoose} onKeyDown={moveFocus} className={LINK}>
            <Icon aria-hidden className="size-4 text-ink-3" />
            <span className="flex min-w-0 flex-col">
                <span className="truncate text-ink">{entry.title}</span>
                <span className="truncate text-sm text-ink-3">{entry.subtitle}</span>
            </span>
        </Link>
    );
}
