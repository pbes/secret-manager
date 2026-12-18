import { useState } from 'react';

import { useT } from '@/shared/i18n/useT';
import { FieldList } from '@/shared/ui/FieldList';
import { LINK } from '@/shared/ui/linkClass';

import { CODE_FIELDS, RECOVERY_FIELDS } from './fields';
import { SubmitRow } from './SubmitRow';

/** An authenticator code, or a recovery code for when the device is lost (errors arrive under `code`). */
export function ChallengeFields({ errors, processing }: { errors: Record<string, string>; processing: boolean }) {
    const t = useT();
    const [recovery, setRecovery] = useState(false);
    const fieldErrors = recovery ? { recovery_code: errors.code } : errors;
    return (
        <div className="flex flex-col gap-4">
            <FieldList key={String(recovery)} fields={recovery ? RECOVERY_FIELDS : CODE_FIELDS} errors={fieldErrors} />
            <SubmitRow label={t('auth.verify')} processing={processing}>
                <button type="button" onClick={() => setRecovery(!recovery)} className={LINK}>
                    {recovery ? t('auth.use_code') : t('auth.use_recovery_code')}
                </button>
            </SubmitRow>
        </div>
    );
}
