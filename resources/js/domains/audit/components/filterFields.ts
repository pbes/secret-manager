import type { FieldSpec } from '@/shared/ui/FieldList';

export const TEXT_FILTERS: FieldSpec[] = [
    { name: 'actor', label: 'audit.actor' },
    { name: 'target', label: 'audit.target' },
    { name: 'from', label: 'audit.from', type: 'date' },
    { name: 'to', label: 'audit.to', type: 'date' },
];
