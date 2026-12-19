import { LanguageSelect } from '../i18n/LanguageSelect';
import { ThemeSwitch } from '../theme/ThemeSwitch';
import { AppVersion } from './AppVersion';

export function GuestFooter() {
    return (
        <div className="flex items-center gap-4">
            <ThemeSwitch />
            <LanguageSelect />
            <AppVersion />
        </div>
    );
}
