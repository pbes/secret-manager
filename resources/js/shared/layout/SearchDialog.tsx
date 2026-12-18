import { useState } from 'react';

import { useT } from '../i18n/useT';
import { SearchInput } from './SearchInput';
import { SearchResultList } from './SearchResultList';
import { searchEntries, useSearch } from './useSearch';

/** The Ctrl+K palette body: type, arrow down into the results, Enter to open. */
export function SearchDialog({ onClose }: { onClose: () => void }) {
    const t = useT();
    const [term, setTerm] = useState('');
    const entries = searchEntries(useSearch(term));
    return (
        <div className="flex flex-col">
            <SearchInput value={term} onChange={setTerm} />
            {term.trim() && entries.length === 0 && (
                <p className="px-4 py-6 text-center text-ink-2">{t('search.empty')}</p>
            )}
            <SearchResultList entries={entries} onChoose={onClose} />
        </div>
    );
}
