import { expect, it } from 'vitest';

import { hasGroupDestination } from './moveOptions';

const group = { id: 'g', parent_id: 'p', name: 'Payroll', description: null, hidden: false };

it('offers no move when the only editable group is the current parent', () => {
    expect(hasGroupDestination(group, [{ id: 'p', label: 'Finance' }], false)).toBe(false);
    expect(hasGroupDestination(group, [], false)).toBe(false);
});

it('offers a move to another group, or to the top level for admins', () => {
    expect(hasGroupDestination(group, [{ id: 'other', label: 'Infrastructure' }], false)).toBe(true);
    expect(hasGroupDestination(group, [], true)).toBe(true);
    expect(hasGroupDestination({ ...group, parent_id: null }, [], true)).toBe(false);
});
