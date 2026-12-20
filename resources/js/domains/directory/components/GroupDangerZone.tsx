import { useT } from '@/shared/i18n/useT';
import { ConfirmDelete } from '@/shared/ui/ConfirmDelete';
import { DangerRow } from '@/shared/ui/DangerRow';
import { DangerZone } from '@/shared/ui/DangerZone';
import { ErrorNotice } from '@/shared/ui/ErrorNotice';
import { routes } from '@/shared/routes';

import { MoveGroupForm } from './MoveGroupForm';
import { hasGroupDestination } from './moveOptions';
import type { GroupPageProps } from './types';

export function GroupDangerZone({ page }: { page: GroupPageProps }) {
    const t = useT();
    const move = { group: page.group, targets: page.move_targets, canMoveToRoot: page.can.create_root };
    const remove = { name: page.group.name, action: routes.group(page.group.id), label: t('group.delete') };
    return (
        <DangerZone>
            {hasGroupDestination(move.group, move.targets, move.canMoveToRoot) && (
                <DangerRow title={t('group.move_title')} description={t('group.move_hint')}>
                    <MoveGroupForm {...move} />
                </DangerRow>
            )}
            <DangerRow title={t('group.delete_title')} description={t('group.delete_hint')}>
                <ConfirmDelete {...remove} />
                <ErrorNotice fields={['group']} />
            </DangerRow>
        </DangerZone>
    );
}
