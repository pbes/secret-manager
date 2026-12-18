import { expect, it } from 'vitest';

import { translate } from './translations';

const sources = import.meta.glob<string>('../../**/*.{ts,tsx}', { eager: true, query: '?raw', import: 'default' });
const english = import.meta.glob<Record<string, string>>('../../../../lang/en.json', {
    eager: true,
    import: 'default',
});

it('translate replaces placeholders', () => {
    expect(translate('en', 'group.secret_count', { count: 3 })).toBe('3 secrets');
});

it('translate replaces whole placeholder names only', () => {
    expect(translate('en', 'pager.position', { page: 1, pages: 2, total: 79 })).toBe('Page 1 of 2 · 79 entries');
});

it('translate picks the plural form by count', () => {
    expect(translate('en', 'group.secret_count', { count: 1 })).toBe('1 secret');
    expect(translate('en', 'group.child_count', { count: 0 })).toBe('0 subgroups');
});

it('translate falls back to English, then to the key', () => {
    expect(translate('xx', 'nav.users')).toBe('Users');
    expect(translate('en', 'missing.key')).toBe('missing.key');
});

it('translate has an English string for every literal key the UI uses', () => {
    const dictionary = Object.values(english)[0];
    const used = Object.values(sources).flatMap((source) =>
        [...source.matchAll(/\bt\(\s*'([a-z_]+\.[a-z_.]+)'/g)].map((match) => match[1]),
    );
    expect(used.filter((key) => !(key in dictionary))).toEqual([]);
});
