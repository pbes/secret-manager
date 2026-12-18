import type { Secret } from '@/domains/secrets';
import { useT } from '@/shared/i18n/useT';
import { Zone } from '@/shared/ui/Zone';

import { ChildZoneLabel } from './ChildZoneLabel';
import { SecretGrid } from './SecretGrid';
import { canReveal, type GroupCardData } from './types';

/** A child group drawn as a zone holding its secrets; crumb-only groups show just their name. */
export function ChildZone({ group, secrets }: { group: GroupCardData; secrets: Secret[] }) {
    const t = useT();
    const count = group.child_count > 0 && (
        <span className="text-xs text-ink-3 tabular">{t('group.child_count', { count: group.child_count })}</span>
    );
    const note = t(group.access === 'crumb' ? 'group.crumb_note' : 'group.no_secrets');
    return (
        <Zone label={<ChildZoneLabel group={group} />} aside={count}>
            {secrets.length === 0 && <p className="px-1.5 pb-1 text-sm text-ink-3">{note}</p>}
            <SecretGrid secrets={secrets} canReveal={canReveal(group.access)} />
        </Zone>
    );
}
