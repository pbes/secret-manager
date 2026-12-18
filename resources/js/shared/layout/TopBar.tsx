import { useSharedProps } from '../usePageProps';
import { CommandSearch } from './CommandSearch';
import { HomeLink } from './HomeLink';
import { UserMenu } from './UserMenu';

export function TopBar() {
    const { app_name, auth } = useSharedProps();
    return (
        <div className="flex h-14 items-center gap-4 px-4 sm:px-6">
            <div className="flex min-w-0 flex-1 items-center">
                <HomeLink appName={app_name} />
            </div>
            <div className="flex shrink-0 justify-center md:flex-1">
                <CommandSearch />
            </div>
            <div className="flex justify-end md:flex-1">{auth.user && <UserMenu user={auth.user} />}</div>
        </div>
    );
}
