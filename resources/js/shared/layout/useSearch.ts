import { useEffect, useState } from 'react';

import { getJson } from '../http';
import { routes } from '../routes';

export interface GroupHit {
    id: string;
    name: string;
    path: string;
}

export interface SecretHit {
    id: string;
    key: string;
    name: string;
    public_value: string | null;
    group_path: string;
}

export interface SearchResults {
    groups: GroupHit[];
    secrets: SecretHit[];
}

const DEBOUNCE_MS = 150;

const EMPTY: SearchResults = { groups: [], secrets: [] };

/** Debounced, permission-filtered search over groups and secrets. */
export function useSearch(term: string): SearchResults {
    const [results, setResults] = useState<SearchResults>(EMPTY);
    useEffect(() => {
        const controller = new AbortController();
        const timer = window.setTimeout(() => {
            if (!term.trim()) return setResults(EMPTY);
            getJson<SearchResults>(routes.search(term), controller.signal)
                .then(setResults)
                .catch(() => undefined);
        }, DEBOUNCE_MS);
        return () => {
            window.clearTimeout(timer);
            controller.abort();
        };
    }, [term]);
    return results;
}

export interface SearchEntry {
    href: string;
    title: string;
    subtitle: string;
    kind: 'group' | 'secret';
}

/** Flattens results into navigable entries in display order. */
export function searchEntries(results: SearchResults): SearchEntry[] {
    return [
        ...results.secrets.map((hit) => ({
            href: routes.permalink(hit.key),
            title: hit.name,
            subtitle: hit.group_path,
            kind: 'secret' as const,
        })),
        ...results.groups.map((hit) => ({
            href: routes.group(hit.id),
            title: hit.name,
            subtitle: hit.path,
            kind: 'group' as const,
        })),
    ];
}
