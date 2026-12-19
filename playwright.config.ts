import { defineConfig, devices } from '@playwright/test';

const isCI = Boolean(process.env.CI);
const DEFAULT_PORT = 8000;
const BASE_URL = process.env.APP_URL ?? `http://127.0.0.1:${DEFAULT_PORT}`;
/** A cold debug binary runs the migrations before it answers `/up`. */
const SERVER_START_TIMEOUT_MS = 120_000;

/** End-to-end tests in `e2e/` against the built, migrated and seeded app (`make e2e`, or the CI `e2e` job). */
export default defineConfig({
    testDir: 'e2e',
    forbidOnly: isCI,
    retries: isCI ? 1 : 0,
    reporter: isCI ? [['github'], ['html', { open: 'never' }]] : 'list',
    use: { baseURL: BASE_URL, trace: 'retain-on-failure' },
    projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
    webServer: {
        command: './target/debug/secret-manager',
        url: `${BASE_URL}/up`,
        reuseExistingServer: !isCI,
        timeout: SERVER_START_TIMEOUT_MS,
    },
});
