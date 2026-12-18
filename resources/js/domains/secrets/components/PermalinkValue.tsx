import { useT } from '@/shared/i18n/useT';
import { CopyTextButton } from '@/shared/ui/CopyTextButton';

/** The stable link to this secret with a copy button, like the public value (a link is not secret material). */
export function PermalinkValue({ path }: { path: string }) {
    const t = useT();
    const url = `${window.location.origin}${path}`;
    return (
        <span className="-my-1 flex min-w-0 items-center gap-1">
            <span className="truncate font-mono text-sm text-ink-2">{url}</span>
            <CopyTextButton text={url} label={t('secret.copy_link')} />
        </span>
    );
}
