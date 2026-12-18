import { LanguageSelect } from '../i18n/LanguageSelect';
import { ThemeSwitch } from '../theme/ThemeSwitch';

export function GuestFooter() {
    return (
        <div className="flex items-center gap-4">
            <ThemeSwitch />
            <LanguageSelect />
        </div>
    );
}
