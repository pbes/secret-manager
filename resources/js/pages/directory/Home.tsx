import { FolderPlus } from 'lucide-react';
import { useState } from 'react';

import { type HomeProps, NewGroupForm, RecentSecrets, RootGroups } from '@/domains/directory';
import { useT } from '@/shared/i18n/useT';
import { AppLayout } from '@/shared/layout/AppLayout';
import { IconButton } from '@/shared/ui/IconButton';
import { PageHeader } from '@/shared/ui/PageHeader';

export default function Home({ recent, roots, can_create_root }: HomeProps) {
    const t = useT();
    const [creating, setCreating] = useState(false);
    const create = can_create_root && (
        <IconButton icon={FolderPlus} label={t('group.new_root')} variant="solid" onClick={() => setCreating(true)} />
    );
    return (
        <AppLayout title={t('nav.directory')}>
            <PageHeader title={t('nav.directory')} description={t('home.description')} actions={create} />
            {creating && <NewGroupForm parentId={null} onClose={() => setCreating(false)} />}
            <RecentSecrets recent={recent} />
            <RootGroups roots={roots} isAdmin={can_create_root} />
        </AppLayout>
    );
}
