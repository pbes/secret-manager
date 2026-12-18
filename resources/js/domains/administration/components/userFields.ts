import type { FieldSpec } from '@/shared/ui/FieldList';

export const USER_FIELDS: FieldSpec[] = [
    { name: 'name', label: 'profile.name', required: true },
    { name: 'email', label: 'auth.email', type: 'email', required: true },
];
