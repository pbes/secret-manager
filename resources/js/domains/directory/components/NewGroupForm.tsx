import { useT } from '@/shared/i18n/useT';
import { FormPanel } from '@/shared/ui/FormPanel';
import { routes } from '@/shared/routes';

import { GroupFields } from './GroupFields';

/** Creates a root group (admins) or a subgroup of `parentId` (editors). */
export function NewGroupForm({ parentId, onClose }: { parentId: string | null; onClose: () => void }) {
    const t = useT();
    const panel = {
        title: t(parentId ? 'group.new_subgroup' : 'group.new_root'),
        submitLabel: t('group.create'),
        onClose,
    };
    return (
        <FormPanel
            {...panel}
            action={routes.groups}
            method="post"
            transform={(data) => ({ ...data, parent_id: parentId })}
        >
            {(errors) => <GroupFields errors={errors} />}
        </FormPanel>
    );
}
