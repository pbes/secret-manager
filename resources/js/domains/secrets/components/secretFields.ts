import type { FieldSpec } from '@/shared/ui/FieldList';

export const SECRET_FIELDS: FieldSpec[] = [
    { name: 'name', label: 'secret.name', required: true },
    { name: 'slug', label: 'secret.slug', hint: 'secret.slug_hint' },
    { name: 'public_value', label: 'secret.public_value', hint: 'secret.public_value_hint' },
    { name: 'description', label: 'secret.description' },
    { name: 'expires_on', label: 'secret.expires_on', hint: 'secret.expires_on_hint', type: 'date' },
];
