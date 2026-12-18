import { SearchResult } from './SearchResult';
import type { SearchEntry } from './useSearch';

export function SearchResultList({ entries, onChoose }: { entries: SearchEntry[]; onChoose: () => void }) {
    return (
        <ul id="search-results" className="max-h-80 overflow-y-auto p-1.5 empty:hidden">
            {entries.map((entry) => (
                <li key={entry.href}>
                    <SearchResult entry={entry} onChoose={onChoose} />
                </li>
            ))}
        </ul>
    );
}
