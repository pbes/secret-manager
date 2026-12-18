import { Card } from '@/shared/ui/Card';

import { DeleteGroup } from './DeleteGroup';
import { EditGroupForm } from './EditGroupForm';
import { MoveGroupForm } from './MoveGroupForm';
import type { GroupPageProps } from './types';

/** Name and visibility, then the structural changes: move elsewhere or delete when empty. */
export function EditGroupPanel({ page, onClose }: { page: GroupPageProps; onClose: () => void }) {
    return (
        <>
            <EditGroupForm group={page.group} onClose={onClose} />
            <Card className="flex flex-col gap-4 p-4">
                <MoveGroupForm group={page.group} targets={page.move_targets} canMoveToRoot={page.can.create_root} />
                <DeleteGroup groupId={page.group.id} />
            </Card>
        </>
    );
}
