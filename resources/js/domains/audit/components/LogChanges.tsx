import { useT } from '@/shared/i18n/useT';

/** The recorded details, collapsed; nothing secret is ever logged here. */
export function LogChanges({ changes }: { changes: string }) {
    const t = useT();
    if (!changes || changes === 'null' || changes === '{}') return null;
    return (
        <details className="mt-1 text-sm">
            <summary className="cursor-pointer text-ink-3 hover:text-ink">{t('audit.details')}</summary>
            <pre className="mt-1 max-w-md overflow-x-auto rounded-control bg-zone p-2 font-mono text-xs text-ink-2">
                {JSON.stringify(JSON.parse(changes), null, 2)}
            </pre>
        </details>
    );
}
