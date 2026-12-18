export function ActionCode({ action }: { action: string }) {
    return <code className="rounded-tag bg-zone px-1.5 py-0.5 font-mono text-xs text-ink">{action}</code>;
}
