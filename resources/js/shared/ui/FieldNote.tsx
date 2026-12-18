export function FieldNote({ id, text }: { id: string; text?: string }) {
    if (!text) return null;
    return (
        <p id={id} className="text-sm text-ink-3">
            {text}
        </p>
    );
}
