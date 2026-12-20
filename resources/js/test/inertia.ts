import type { SharedProps } from '@/shared/types';

/** Shared props for components that read `usePage()`; override what a test cares about. */
export function sharedProps(overrides: Partial<SharedProps> = {}): SharedProps {
    return {
        app_name: 'Secret Manager',
        app_version: '0.1.0',
        auth: { user: null, impersonator: null },
        nav_groups: [],
        locales: ['en'],
        mfa_required: false,
        expiry_notice_days: 14,
        status: null,
        errors: {},
        ...overrides,
    };
}
