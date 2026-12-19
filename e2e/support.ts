import { expect, type Page } from '@playwright/test';

/** Accounts and password from `database/seeders/mod.rs`. */
export const DEMO_PASSWORD = 'correct horse battery';
export const ADMIN = 'admin@example.com';
export const EDITOR = 'editor@example.com';
export const VIEWER = 'viewer@example.com';

export async function signIn(page: Page, email: string, password = DEMO_PASSWORD) {
    await page.goto('/login');
    await page.getByLabel('Email').fill(email);
    await page.getByLabel('Password', { exact: true }).fill(password);
    await page.getByRole('button', { name: 'Sign in' }).click();
}

export async function signInToDirectory(page: Page, email: string) {
    await signIn(page, email);
    await expect(page.getByRole('heading', { name: 'Directory' })).toBeVisible();
}

/** Inertia swaps pages client-side, so wait for the new page's title before looking further. */
export async function open(page: Page, name: string) {
    await page.getByRole('link', { name, exact: true }).first().click();
    await expect(page.getByRole('heading', { level: 1, name })).toBeVisible();
}
