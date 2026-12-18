import { EditSecretForm } from './EditSecretForm';
import { MoveSecretForm } from './MoveSecretForm';
import type { SecretPanelName } from './SecretToolbar';
import type { SecretPageProps } from './types';

export function SecretPanels({
    page,
    panel,
    onClose,
}: {
    page: SecretPageProps;
    panel: SecretPanelName | null;
    onClose: () => void;
}) {
    if (panel === 'edit') return <EditSecretForm secret={page.secret} onClose={onClose} />;
    if (panel === 'move') return <MoveSecretForm secret={page.secret} targets={page.move_targets} onClose={onClose} />;
    return null;
}
