import { useT } from '@/shared/i18n/useT';
import { TextArea } from '@/shared/ui/TextArea';

/** The encrypted value; when editing, leaving it empty keeps the current one. */
export function SecretValueField({ editing, error }: { editing: boolean; error?: string }) {
    const t = useT();
    const field = {
        label: t(editing ? 'secret.new_value' : 'secret.value'),
        placeholder: editing ? t('secret.keep_value') : undefined,
        required: !editing,
    };
    return (
        <TextArea
            {...field}
            name="value"
            mono
            autoComplete="off"
            spellCheck={false}
            error={error}
            className="sm:col-span-2"
        />
    );
}
