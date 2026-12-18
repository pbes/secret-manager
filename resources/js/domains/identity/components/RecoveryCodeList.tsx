import { useT } from '@/shared/i18n/useT';

/** Freshly generated codes, shown once; the user stores them somewhere safe. */
export function RecoveryCodeList({ codes }: { codes: string[] }) {
    const t = useT();
    return (
        <div className="flex flex-col gap-2 rounded-card border border-warning/40 bg-warning/5 p-3">
            <p className="text-sm font-medium text-ink">{t('recovery.store_now')}</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-1 font-mono text-sm text-ink tabular">
                {codes.map((code) => (
                    <li key={code}>{code}</li>
                ))}
            </ul>
            <button
                type="button"
                onClick={() => void navigator.clipboard.writeText(codes.join('\n'))}
                className="self-start text-sm text-primary hover:underline"
            >
                {t('recovery.copy_all')}
            </button>
        </div>
    );
}
