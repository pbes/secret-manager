import { expect, it } from 'vitest';

import { expiryOf, localToday } from './expiry';

it('has no expiry without a date', () => {
    expect(expiryOf(null, '2027-01-10', 14)).toBeNull();
});

it('counts a secret as expired from its expiry date on', () => {
    expect(expiryOf('2027-01-10', '2027-01-10', 14)).toEqual({ state: 'expired', days: 0 });
    expect(expiryOf('2027-01-01', '2027-01-10', 14)?.state).toBe('expired');
});

it('warns inside the notice window and stays quiet outside it', () => {
    expect(expiryOf('2027-01-24', '2027-01-10', 14)).toEqual({ state: 'expiring', days: 14 });
    expect(expiryOf('2027-01-25', '2027-01-10', 14)?.state).toBe('scheduled');
});

it('reads today from the local calendar', () => {
    expect(localToday(new Date(2027, 0, 31, 23, 30))).toBe('2027-01-31');
});
