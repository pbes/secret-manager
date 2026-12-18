import { Check, Link2 } from 'lucide-react';
import { useState } from 'react';

import { useT } from '@/shared/i18n/useT';

const LOOK = 'inline-flex max-w-full items-center gap-1.5 font-mono text-sm text-ink-2 hover:text-ink';

/** The stable link to this secret, copyable (a link is not secret material). */
export function PermalinkValue({ path }: { path: string }) {
    const t = useT();
    const [copied, setCopied] = useState(false);
    const url = `${window.location.origin}${path}`;
    const Icon = copied ? Check : Link2;
    return (
        <button
            type="button"
            onClick={() => void navigator.clipboard.writeText(url).then(() => setCopied(true))}
            className={LOOK}
        >
            <Icon aria-hidden className="size-3.5" />
            <span className="truncate">{url}</span>
            <span className="sr-only">{t(copied ? 'secret.link_copied' : 'secret.copy_link')}</span>
        </button>
    );
}
