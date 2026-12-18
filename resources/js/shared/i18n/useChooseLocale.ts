import { useSharedProps } from '../usePageProps';
import { storeLocaleChoice } from './localeStore';
import { saveLocaleToProfile } from './useLocaleSync';

/** A manual language choice: always stored in the browser, and in the profile when signed in. */
export function useChooseLocale(): (locale: string) => void {
    const { auth } = useSharedProps();
    return (locale) => {
        const chosenAt = new Date().toISOString();
        storeLocaleChoice(locale, chosenAt);
        if (auth.user) saveLocaleToProfile(locale, chosenAt);
    };
}
