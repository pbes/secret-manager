import { FieldList } from '@/shared/ui/FieldList';

import { NEW_PASSWORD_FIELDS } from './fields';

/** New password plus confirmation; at least 12 characters, no composition rules. */
export function NewPasswordFields({ errors }: { errors: Record<string, string> }) {
    return <FieldList fields={NEW_PASSWORD_FIELDS} errors={errors} />;
}
