const files = import.meta.glob<Record<string, string>>('../../../../lang/*.json', { eager: true, import: 'default' });

export const DEFAULT_LOCALE = 'en';

const dictionaries: Record<string, Record<string, string>> = Object.fromEntries(
    Object.entries(files).map(([path, dictionary]) => [path.replace(/^.*\/(.+)\.json$/, '$1'), dictionary]),
);

/** `"one|other"` strings pick a form by the locale's plural rule for `count`, Laravel style. */
function pluralForm(text: string, locale: string, count: unknown): string {
    if (typeof count !== 'number' || !text.includes('|')) return text;
    const [one, other = one] = text.split('|');
    return new Intl.PluralRules(locale).select(count) === 'one' ? one : other;
}

/** Looks `key` up in the locale, then English, then returns the key itself; `:name` placeholders are replaced. */
export function translate(locale: string, key: string, replacements: Record<string, string | number> = {}): string {
    const found = dictionaries[locale]?.[key] ?? dictionaries[DEFAULT_LOCALE]?.[key] ?? key;
    const text = pluralForm(found, locale, replacements.count);
    return text.replace(/:(\w+)/g, (placeholder, name: string) =>
        name in replacements ? String(replacements[name]) : placeholder,
    );
}

export function hasLocale(locale: string): boolean {
    return locale in dictionaries;
}
