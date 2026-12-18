import { Search } from 'lucide-react';
import type { KeyboardEvent } from 'react';

import { useT } from '../i18n/useT';
import { useAutoFocus } from '../useAutoFocus';

export interface SearchInputProps {
    value: string;
    onChange: (value: string) => void;
}

function focusFirstResult(event: KeyboardEvent<HTMLInputElement>): void {
    if (event.key !== 'ArrowDown') return;
    event.preventDefault();
    document.querySelector<HTMLAnchorElement>('#search-results a')?.focus();
}

export function SearchInput({ value, onChange }: SearchInputProps) {
    const t = useT();
    const input = useAutoFocus<HTMLInputElement>();
    return (
        <label className="flex items-center gap-2.5 border-b border-line px-3.5">
            <Search aria-hidden className="size-4 text-ink-3" />
            <span className="sr-only">{t('search.label')}</span>
            <input
                ref={input}
                type="search"
                value={value}
                onChange={(event) => onChange(event.target.value)}
                onKeyDown={focusFirstResult}
                aria-controls="search-results"
                placeholder={t('search.placeholder')}
                className="h-12 w-full bg-transparent text-lg text-ink outline-none placeholder:text-ink-3"
            />
        </label>
    );
}
