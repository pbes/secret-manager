import { Pencil } from 'lucide-react';

import { useT } from '@/shared/i18n/useT';
import { ActionLink } from '@/shared/ui/ActionLink';
import { routes } from '@/shared/routes';

/** Editing opens its own page; move and delete live in the danger zone at the bottom. */
export function SecretToolbar({ secretId }: { secretId: string }) {
    const t = useT();
    return <ActionLink href={routes.secretEdit(secretId)} label={t('action.edit')} icon={Pencil} variant="solid" />;
}
