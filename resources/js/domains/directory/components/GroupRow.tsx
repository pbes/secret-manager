import { Cell } from '@/shared/ui/Cell';

import { AccessBadge } from './AccessBadge';
import { GroupNameCell } from './GroupNameCell';
import type { GroupCardData } from './types';

const COUNT = 'text-sm text-ink-2 tabular';

export function GroupRow({ group }: { group: GroupCardData }) {
    return (
        <tr className="border-t border-line transition-colors hover:bg-panel">
            <GroupNameCell group={group} />
            <Cell className={COUNT}>{group.secret_count}</Cell>
            <Cell className={COUNT}>{group.child_count}</Cell>
            <Cell>
                <AccessBadge access={group.access} hidden={group.hidden} />
            </Cell>
        </tr>
    );
}
