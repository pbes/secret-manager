import { groupBreadcrumbs } from '@/domains/directory';
import {
    SecretDangerZone,
    SecretDetails,
    type SecretPageProps,
    SecretToolbar,
    VersionHistory,
} from '@/domains/secrets';
import { useT } from '@/shared/i18n/useT';
import { AppLayout } from '@/shared/layout/AppLayout';
import { PageHeader } from '@/shared/ui/PageHeader';

export default function Show(page: SecretPageProps) {
    const t = useT();
    const { secret } = page;
    const crumbs = [...groupBreadcrumbs(t('nav.directory'), page.breadcrumbs), { label: secret.name }];
    const actions = page.can.edit && <SecretToolbar secretId={secret.id} />;
    return (
        <AppLayout title={secret.name} breadcrumbs={crumbs}>
            <PageHeader title={secret.name} description={secret.description} actions={actions} />
            <SecretDetails page={page} />
            {page.can.edit && <VersionHistory secretId={secret.id} versions={page.versions} />}
            {page.can.edit && <SecretDangerZone page={page} />}
        </AppLayout>
    );
}
