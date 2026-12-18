import { FieldList } from '@/shared/ui/FieldList';

import { SECRET_FIELDS } from './secretFields';
import { SecretValueField } from './SecretValueField';
import type { Secret } from './types';

export interface SecretFieldsProps {
    errors: Record<string, string>;
    secret?: Secret;
}

export function SecretFields({ errors, secret }: SecretFieldsProps) {
    return (
        <div className="grid gap-4 sm:grid-cols-2">
            <FieldList fields={SECRET_FIELDS} errors={errors} values={secret} />
            <SecretValueField editing={Boolean(secret)} error={errors.value} />
        </div>
    );
}
