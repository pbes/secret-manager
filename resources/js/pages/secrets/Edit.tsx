import { router } from '@inertiajs/react';

import { groupBreadcrumbs } from '@/domains/directory';
import { EditSecretForm, type SecretEditProps, secretKey } from '@/domains/secrets';
import { useT } from '@/shared/i18n/useT';
import { AppLayout } from '@/shared/layout/AppLayout';
import { routes } from '@/shared/routes';

/** Its own URL, so a refresh keeps the form open; saving redirects to the secret. */
export default function Edit({ secret, breadcrumbs }: SecretEditProps) {
    const t = useT();
    const show = routes.permalink(secretKey(secret));
    const crumbs = [
        ...groupBreadcrumbs(t('nav.directory'), breadcrumbs),
        { label: secret.name, href: show },
        { label: t('action.edit') },
    ];
    return (
        <AppLayout title={t('secret.edit_title')} breadcrumbs={crumbs}>
            <EditSecretForm secret={secret} onCancel={() => router.visit(show)} />
        </AppLayout>
    );
}
