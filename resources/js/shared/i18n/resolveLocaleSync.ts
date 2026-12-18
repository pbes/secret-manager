import type { LocaleChoice } from './localeStore';

export type LocaleSync =
    | { kind: 'push'; locale: string; chosenAt: string }
    | { kind: 'pull'; locale: string; chosenAt: string }
    | { kind: 'none' };

const time = (value: string | null): number => (value ? Date.parse(value) : 0);

/** Decides which side wins after sign-in: the newer of the browser's and the profile's choice. */
export function resolveLocaleSync(
    local: LocaleChoice,
    profile: { language: string; language_changed_at: string | null },
): LocaleSync {
    const browserIsNewer = time(local.changedAt) > time(profile.language_changed_at);
    if (browserIsNewer && local.changedAt && local.locale !== profile.language) {
        return { kind: 'push', locale: local.locale, chosenAt: local.changedAt };
    }
    if (!browserIsNewer && profile.language_changed_at) {
        return { kind: 'pull', locale: profile.language, chosenAt: profile.language_changed_at };
    }
    return { kind: 'none' };
}
