import { useT } from '@/shared/i18n/useT';

/** Stands in for the value: the same width every time, so it never hints at the real length. */
export function MaskedValue() {
    const t = useT();
    return (
        <span className="flex min-w-0 items-center gap-[3px] overflow-hidden px-1">
            <span className="sr-only">{t('secret.masked')}</span>
            {Array.from({ length: 6 }, (_, index) => (
                <span key={index} aria-hidden className="size-[5px] shrink-0 rounded-full bg-ink-3/60" />
            ))}
        </span>
    );
}
