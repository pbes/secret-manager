import { LogChanges } from './LogChanges';
import type { LogEntry } from './types';

export function LogTarget({ entry }: { entry: LogEntry }) {
    return (
        <>
            {entry.target_label ?? '—'}
            <LogChanges changes={entry.changes} />
        </>
    );
}
