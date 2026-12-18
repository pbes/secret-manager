import { Languages } from 'lucide-react';

import { useSharedProps } from '../usePageProps';
import { useChooseLocale } from './useChooseLocale';
import { useLocale, useT } from './useT';

/** Shown only when more than one translation file exists. */
export function LanguageSelect() {
    const { locales } = useSharedProps();
    const locale = useLocale();
    const choose = useChooseLocale();
    const t = useT();
    if (locales.length < 2) return null;
    return (
        <label className="flex items-center gap-2 text-sm text-ink-2">
            <Languages aria-hidden className="size-4" />
            <span className="sr-only">{t('language.label')}</span>
            <select value={locale} onChange={(event) => choose(event.target.value)} className="bg-transparent text-ink">
                {locales.map((code) => (
                    <option key={code} value={code}>
                        {t(`language.${code}`)}
                    </option>
                ))}
            </select>
        </label>
    );
}
