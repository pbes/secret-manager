import { expect, test } from '@playwright/test';

import { ADMIN, signIn, signInToDirectory } from './support';

test('a wrong password is rejected', async ({ page }) => {
    await signIn(page, ADMIN, 'not the password');

    await expect(page.getByText('These credentials do not match our records.')).toBeVisible();
});

test('an admin signs in and sees every root group', async ({ page }) => {
    await signInToDirectory(page, ADMIN);

    await expect(page.getByRole('link', { name: 'Infrastructure' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Finance' })).toBeVisible();
});
