import { useState } from 'react';

import {
    SecretDetails,
    type SecretPageProps,
    type SecretPanelName,
    SecretPanels,
    SecretToolbar,
    VersionHistory,
} from '@/domains/secrets';
import { groupBreadcrumbs } from '@/domains/directory';
import { useT } from '@/shared/i18n/useT';
import { AppLayout } from '@/shared/layout/AppLayout';
import { PageHeader } from '@/shared/ui/PageHeader';

export default function Show(page: SecretPageProps) {
    const [panel, setPanel] = useState<SecretPanelName | null>(null);
    const { secret } = page;
    const t = useT();
    const crumbs = [...groupBreadcrumbs(t('nav.directory'), page.breadcrumbs), { label: secret.name }];
    return (
        <AppLayout title={secret.name} breadcrumbs={crumbs}>
            <PageHeader
                title={secret.name}
                description={secret.description}
                actions={page.can.edit && <SecretToolbar secretId={secret.id} onOpen={setPanel} />}
            />
            <SecretPanels key={secret.updated_at} page={page} panel={panel} onClose={() => setPanel(null)} />
            <SecretDetails page={page} />
            {page.can.edit && <VersionHistory secretId={secret.id} versions={page.versions} />}
        </AppLayout>
    );
}
