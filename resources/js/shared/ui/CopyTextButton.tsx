import { Check, Copy } from 'lucide-react';
import { useState } from 'react';

import { useT } from '../i18n/useT';

const CONFIRMATION_MS = 1500;

const LOOK =
    'flex size-7 shrink-0 items-center justify-center rounded-control text-ink-3 hover:bg-zone hover:text-ink focus-visible:text-ink';

/** Copies a non-secret value (public value, permalink): nothing to log, nothing to clear later. */
export function CopyTextButton({ text, label }: { text: string; label: string }) {
    const t = useT();
    const [copied, setCopied] = useState(false);
    const copy = async () => {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        window.setTimeout(() => setCopied(false), CONFIRMATION_MS);
    };
    const Icon = copied ? Check : Copy;
    return (
        <button
            type="button"
            onClick={() => void copy()}
            aria-label={copied ? t('secret.copied') : label}
            className={LOOK}
        >
            <Icon aria-hidden className="size-3.5" />
        </button>
    );
}
