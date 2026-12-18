export function FieldLabel({ htmlFor, children }: { htmlFor: string; children: string }) {
    return (
        <label htmlFor={htmlFor} className="text-sm font-medium text-ink">
            {children}
        </label>
    );
}
