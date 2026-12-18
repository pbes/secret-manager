import { FolderInput, Pencil, Trash2 } from 'lucide-react';

import { useT } from '@/shared/i18n/useT';
import { ActionLink } from '@/shared/ui/ActionLink';
import { IconButton } from '@/shared/ui/IconButton';

export type SecretPanelName = 'edit' | 'move';

export function SecretToolbar({ secretId, onOpen }: { secretId: string; onOpen: (panel: SecretPanelName) => void }) {
    const t = useT();
    return (
        <>
            <ActionLink
                href={`/secrets/${secretId}`}
                method="delete"
                label={t('action.delete')}
                icon={Trash2}
                variant="danger"
            />
            <IconButton icon={FolderInput} label={t('secret.move')} onClick={() => onOpen('move')} />
            <IconButton icon={Pencil} label={t('action.edit')} variant="solid" onClick={() => onOpen('edit')} />
        </>
    );
}
