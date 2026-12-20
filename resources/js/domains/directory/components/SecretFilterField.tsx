import { Search } from 'lucide-react';

import { useT } from '@/shared/i18n/useT';
import { inputClass } from '@/shared/ui/inputClass';

export function SecretFilterField({ value, onChange }: { value: string; onChange: (value: string) => void }) {
    const t = useT();
    return (
        <label className="relative w-full sm:w-72">
            <span className="sr-only">{t('group.filter_label')}</span>
            <Search
                aria-hidden
                className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-ink-3"
            />
            <input
                type="search"
                value={value}
                onChange={(event) => onChange(event.target.value)}
                placeholder={t('group.filter_placeholder')}
                className={inputClass(undefined, 'h-8 pl-8')}
            />
        </label>
    );
}
