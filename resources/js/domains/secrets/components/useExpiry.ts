import { useSharedProps } from '@/shared/usePageProps';

import { type Expiry, expiryOf, localToday } from './expiry';
import type { Secret } from './types';

export function useExpiry(secret: Secret): Expiry | null {
    const { expiry_notice_days } = useSharedProps();
    return expiryOf(secret.expires_on, localToday(), expiry_notice_days);
}
