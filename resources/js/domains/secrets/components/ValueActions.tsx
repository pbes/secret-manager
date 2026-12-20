import { CopyButton } from './CopyButton';
import { RevealToggle } from './RevealToggle';
import type { Copying } from './useCopy';
import type { Revealing } from './useReveal';

export function ValueActions({ copying, revealing }: { copying: Copying; revealing: Revealing }) {
    return (
        <div className="flex shrink-0 items-center justify-end gap-1">
            <RevealToggle revealing={revealing} />
            <CopyButton copying={copying} />
        </div>
    );
}
