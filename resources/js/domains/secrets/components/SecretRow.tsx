import { Cell } from '@/shared/ui/Cell';

import { LockedValueCells } from './LockedValueCells';
import { RowDates } from './RowDates';
import { SecretNameCell } from './SecretNameCell';
import type { SecretTableRow } from './secretTable';
import { SecretValueCells } from './SecretValueCells';

export function SecretRow({ row, withPlace }: { row: SecretTableRow; withPlace: boolean }) {
    const { secret } = row;
    const between = <RowDates secret={secret} withUpdated={!withPlace} />;
    const value = row.canReveal ? (
        <SecretValueCells secretId={secret.id} between={between} />
    ) : (
        <LockedValueCells between={between} />
    );
    return (
        <tr className="border-t border-line transition-colors hover:bg-panel">
            <SecretNameCell secret={secret} />
            {withPlace && <Cell className="text-sm text-ink-2">{row.place}</Cell>}
            {value}
        </tr>
    );
}
