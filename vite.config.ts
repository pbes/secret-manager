import inertia from '@inertiajs/vite';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import laravel from 'laravel-vite-plugin';
import { defineConfig, lazyPlugins, type UserConfig } from 'vite-plus';

// Inside Docker, Vite listens on all interfaces while the browser keeps loading assets from localhost.
const host = process.env.VITE_HOST ?? 'localhost';

const settings = {
    lint: {
        plugins: ['react', 'typescript', 'unicorn', 'oxc', 'import', 'jsx-a11y', 'vitest'],
        categories: { correctness: 'error', suspicious: 'error' },
        rules: {
            // Project architecture rules (see AGENTS.md): small functions, few parameters, one component per file.
            'max-lines-per-function': ['error', { max: 20, skipBlankLines: true, skipComments: true, IIFEs: true }],
            'max-params': ['error', { max: 4 }],
            'max-lines': ['error', { max: 150, skipBlankLines: false, skipComments: false }],
            'react/no-multi-comp': ['error', { ignoreStateless: false }],
            'react/only-export-components': 'error',
            'react/jsx-key': 'error',
            'react-hooks/rules-of-hooks': 'error',
            'jsx-a11y/alt-text': 'error',
            'jsx-a11y/label-has-associated-control': 'off',
            'import/no-cycle': 'error',
            // Name every number that carries meaning (durations, limits, status codes); see AGENTS.md.
            'no-magic-numbers': [
                'error',
                {
                    ignore: [-1, 0, 1, 2],
                    ignoreArrayIndexes: true,
                    ignoreDefaultValues: true,
                    ignoreTypeIndexes: true,
                    enforceConst: true,
                },
            ],
            'unicorn/no-null': 'off',
            // The automatic JSX runtime needs no React import; JSON and page props are typed by assertion at the edge.
            'react/react-in-jsx-scope': 'off',
            'typescript/no-unsafe-type-assertion': 'off',
            'typescript/no-unnecessary-type-parameters': 'off',
            'import/no-unassigned-import': ['error', { allow: ['**/*.css', '@testing-library/jest-dom/vitest'] }],
        },
        overrides: [
            {
                files: ['resources/js/**/*.test.tsx', 'resources/js/**/*.test.ts'],
                rules: {
                    'max-lines-per-function': ['error', { max: 20, skipBlankLines: true, skipComments: true }],
                    'no-magic-numbers': 'off',
                },
            },
        ],
        ignorePatterns: [
            'public/**',
            'bootstrap/ssr/**',
            'storage/**',
            'target/**',
            'tools/**',
            '.agents/**',
            '.claude/**',
            '.impeccable/**',
        ],
        options: { denyWarnings: true, typeAware: true, typeCheck: true },
    },
    fmt: {
        printWidth: 120,
        tabWidth: 4,
        singleQuote: true,
        ignorePatterns: ['**/*.md', 'resources/views/**', '.claude/**', '.impeccable/**', 'lang/**'],
    },
    test: {
        environment: 'jsdom',
        include: ['resources/js/**/*.test.{ts,tsx}'],
        setupFiles: ['resources/js/test/setup.ts'],
        // Informational only (`make coverage`): no thresholds, so it never fails a build.
        coverage: {
            provider: 'istanbul',
            reporter: ['text-summary'],
            include: ['resources/js/**/*.{ts,tsx}'],
            exclude: ['resources/js/**/*.test.{ts,tsx}', 'resources/js/test/**'],
        },
    },
    resolve: { alias: { '@': '/resources/js' } },
} satisfies UserConfig;

// Vitest boots Vite as a dev server, which laravel-vite-plugin refuses to do when `CI` is set; tests don't need it.
const TEST_MODE = 'test';
const laravelOptions = {
    input: 'resources/js/app.tsx',
    refresh: ['resources/views/**', 'lang/**'],
    detectTls: false,
};

export default defineConfig(({ isSsrBuild, mode }) => ({
    ...settings,
    plugins: lazyPlugins(() => [mode === TEST_MODE ? [] : laravel(laravelOptions), inertia(), react(), tailwindcss()]),
    ssr: isSsrBuild ? { noExternal: true } : undefined,
    server: {
        host,
        hmr: { host: 'localhost' },
        watch: { ignored: ['**/storage/**', '**/target/**'] },
    },
}));
