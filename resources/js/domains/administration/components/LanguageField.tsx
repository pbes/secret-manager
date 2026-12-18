import { useT } from '@/shared/i18n/useT';
import { SelectField } from '@/shared/ui/SelectField';

/** The language invitation and notification emails are written in. */
export function LanguageField({ locales, error }: { locales: string[]; error?: string }) {
    const t = useT();
    const languages = locales.map((code) => ({ value: code, label: t(`language.${code}`) }));
    return (
        <SelectField
            label={t('user.email_language')}
            name="language"
            options={languages}
            defaultValue="en"
            error={error}
        />
    );
}
