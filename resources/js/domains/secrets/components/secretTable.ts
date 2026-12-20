import type { Secret } from './types';

/** One row of a secrets table; `place` is the group path, shown when the table mixes groups. */
export interface SecretTableRow {
    secret: Secret;
    canReveal: boolean;
    place?: string;
}

/** A table that mixes groups trades the "Updated" column for the group path, so it still fits beside the sidebar. */
export function secretColumns(withPlace: boolean): string[] {
    const middle = withPlace
        ? ['secret.group', 'secret.value_column', 'secret.expires_column']
        : ['secret.value_column', 'secret.expires_column', 'secret.updated_column'];
    return ['secret.name', ...middle, ''];
}
