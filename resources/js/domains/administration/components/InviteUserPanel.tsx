import { useT } from '@/shared/i18n/useT';
import { FormPanel } from '@/shared/ui/FormPanel';
import { routes } from '@/shared/routes';

import { LanguageField } from './LanguageField';
import { UserFields } from './UserFields';

/** Creates the account and emails an expiring set-password link in the chosen language. */
export function InviteUserPanel({ locales, onClose }: { locales: string[]; onClose: () => void }) {
    const t = useT();
    const panel = { title: t('user.invite_title'), submitLabel: t('user.send_invitation'), onClose };
    return (
        <FormPanel {...panel} action={routes.users} method="post">
            {(errors) => (
                <div className="grid gap-4 sm:grid-cols-2">
                    <UserFields errors={errors} />
                    <LanguageField locales={locales} error={errors.language} />
                </div>
            )}
        </FormPanel>
    );
}
