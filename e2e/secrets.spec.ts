import { expect, test } from '@playwright/test';

import { EDITOR, VIEWER, open, signInToDirectory } from './support';

test('a member browses to a secret and reveals its value', async ({ page }) => {
    await signInToDirectory(page, EDITOR);
    await open(page, 'Infrastructure');
    await open(page, 'Staging');
    await open(page, 'Database');

    await expect(page.getByText('staging-password')).toBeHidden();
    // The version history below has its own Reveal buttons; the current value sits in the details list.
    await page.locator('dl').getByRole('button', { name: 'Reveal' }).click();
    await expect(page.getByText('staging-password')).toBeVisible();
});

test('hidden groups stay out of sight for non-members', async ({ page }) => {
    await signInToDirectory(page, VIEWER);

    await expect(page.getByRole('main').getByRole('link', { name: 'Infrastructure' })).toBeVisible();
    // Neither the directory table nor the sidebar tree may mention it.
    await expect(page.getByRole('link', { name: 'Finance' })).toHaveCount(0);
});
