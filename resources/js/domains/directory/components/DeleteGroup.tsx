import { useT } from '@/shared/i18n/useT';
import { ActionLink } from '@/shared/ui/ActionLink';
import { ErrorNotice } from '@/shared/ui/ErrorNotice';

/** Moves an empty group to the trash; the server explains when it isn't empty. */
export function DeleteGroup({ groupId }: { groupId: string }) {
    const t = useT();
    return (
        <div className="flex flex-col items-start gap-2 border-t border-line pt-4">
            <p className="text-sm text-ink-2">{t('group.delete_hint')}</p>
            <ActionLink href={`/groups/${groupId}`} method="delete" label={t('group.delete')} variant="danger" />
            <ErrorNotice fields={['group']} />
        </div>
    );
}
