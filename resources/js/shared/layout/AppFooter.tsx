import { AppVersion } from './AppVersion';

/** Signed-in footer: build details, kept quiet below the page column. */
export function AppFooter() {
    return (
        <footer className="flex justify-center px-4 pb-6">
            <AppVersion />
        </footer>
    );
}
