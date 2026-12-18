import { expect, it } from 'vitest';

import { resolveLocaleSync } from './resolveLocaleSync';

const profile = (language: string, changedAt: string | null) => ({ language, language_changed_at: changedAt });
const EARLY = '2026-12-01T00:00:00Z';
const LATE = '2026-12-18T10:00:00Z';

it('pushes a newer browser choice to the profile', () => {
    const sync = resolveLocaleSync({ locale: 'hu', changedAt: LATE }, profile('en', EARLY));
    expect(sync).toEqual({ kind: 'push', locale: 'hu', chosenAt: LATE });
});

it('pulls a newer profile choice into the browser', () => {
    const sync = resolveLocaleSync({ locale: 'hu', changedAt: EARLY }, profile('de', LATE));
    expect(sync).toEqual({ kind: 'pull', locale: 'de', chosenAt: LATE });
});

it('does nothing when neither side ever chose', () => {
    expect(resolveLocaleSync({ locale: 'en', changedAt: null }, profile('en', null))).toEqual({ kind: 'none' });
});

it('does not push when the newer browser choice already matches', () => {
    expect(resolveLocaleSync({ locale: 'en', changedAt: LATE }, profile('en', null))).toEqual({ kind: 'none' });
});
