import { useT } from '@/shared/i18n/useT';
import { DataTable } from '@/shared/ui/DataTable';

import { GroupRow } from './GroupRow';
import type { GroupCardData } from './types';

const COLUMNS = ['group.name_column', 'group.secrets_column', 'group.subgroups_column', 'group.access_column'];
const MIN_WIDTH = '36rem';

export function GroupTable({ groups }: { groups: GroupCardData[] }) {
    const t = useT();
    return (
        <DataTable columns={COLUMNS.map((key) => t(key))} minWidth={MIN_WIDTH}>
            {groups.map((group) => (
                <GroupRow key={group.id} group={group} />
            ))}
        </DataTable>
    );
}
