import { useT } from '@/shared/i18n/useT';
import { FieldList } from '@/shared/ui/FieldList';
import { SubmitButton } from '@/shared/ui/SubmitButton';

import { ENROLL_FIELDS } from './fields';

export function EnrollFields({ errors, processing }: { errors: Record<string, string>; processing: boolean }) {
    const t = useT();
    return (
        <div className="flex flex-col gap-4">
            <FieldList fields={ENROLL_FIELDS} errors={errors} />
            <SubmitButton label={t('mfa.confirm')} processing={processing} />
        </div>
    );
}
