import { formatDateTime } from '@/shared/format';
import { useLocale } from '@/shared/i18n/useT';
import { Cell } from '@/shared/ui/Cell';

import { ActionCode } from './ActionCode';
import { LogActor } from './LogActor';
import { LogTarget } from './LogTarget';
import type { LogEntry } from './types';

export function LogRow({ entry }: { entry: LogEntry }) {
    const occurredAt = formatDateTime(entry.occurred_at, useLocale());
    return (
        <tr className="border-t border-line align-top">
            <Cell className="text-sm whitespace-nowrap text-ink-2 tabular">{occurredAt}</Cell>
            <Cell>
                <LogActor entry={entry} />
            </Cell>
            <Cell>
                <ActionCode action={entry.action} />
            </Cell>
            <Cell className="text-ink">
                <LogTarget entry={entry} />
            </Cell>
            <Cell className="font-mono text-xs text-ink-3">{entry.ip_address ?? '—'}</Cell>
        </tr>
    );
}
