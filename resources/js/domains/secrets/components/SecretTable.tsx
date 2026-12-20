import { useT } from '@/shared/i18n/useT';
import { DataTable } from '@/shared/ui/DataTable';

import { SecretRow } from './SecretRow';
import { secretColumns, type SecretTableRow } from './secretTable';

const MIN_WIDTH = '48rem';

/** Secrets as rows: name, value (masked until revealed in place), expiry, last change and the value actions. */
export function SecretTable({ rows, withPlace = false }: { rows: SecretTableRow[]; withPlace?: boolean }) {
    const t = useT();
    const columns = secretColumns(withPlace).map((key) => (key ? t(key) : ''));
    return (
        <DataTable columns={columns} minWidth={MIN_WIDTH}>
            {rows.map((row) => (
                <SecretRow key={row.secret.id} row={row} withPlace={withPlace} />
            ))}
        </DataTable>
    );
}
