import { useT } from '@/shared/i18n/useT';
import { DataTable } from '@/shared/ui/DataTable';

import { LogRow } from './LogRow';
import type { LogEntry } from './types';

export function LogTable({ entries }: { entries: LogEntry[] }) {
    const t = useT();
    const columns = [t('audit.time'), t('audit.actor'), t('audit.action'), t('audit.target'), t('audit.ip')];
    return (
        <DataTable columns={columns} minWidth="48rem">
            {entries.map((entry) => (
                <LogRow key={entry.id} entry={entry} />
            ))}
        </DataTable>
    );
}
