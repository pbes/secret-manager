import type { SharedProps } from '@/shared/types';

/** Shared props for components that read `usePage()`; override what a test cares about. */
export function sharedProps(overrides: Partial<SharedProps> = {}): SharedProps {
    return {
        app_name: 'Secret Manager',
        auth: { user: null, impersonator: null },
        locales: ['en'],
        mfa_required: false,
        expiry_notice_days: 14,
        status: null,
        errors: {},
        ...overrides,
    };
}
