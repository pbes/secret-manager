import { CircleAlert } from 'lucide-react';

import { useSharedProps } from '../usePageProps';

/** Validation errors that belong to the page rather than to a visible field (e.g. "can't deactivate yourself"). */
export function ErrorNotice({ fields }: { fields: string[] }) {
    const { errors } = useSharedProps();
    const messages = fields.map((field) => errors[field]).filter(Boolean);
    if (messages.length === 0) return null;
    return (
        <div
            role="alert"
            className="flex items-start gap-2 rounded-card border border-danger/30 bg-danger-soft px-3 py-2.5 text-danger"
        >
            <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0" />
            <div className="flex flex-col gap-0.5">
                {messages.map((message) => (
                    <p key={message}>{message}</p>
                ))}
            </div>
        </div>
    );
}
