import { useT } from '@/shared/i18n/useT';
import { CopyTextButton } from '@/shared/ui/CopyTextButton';

export function PublicValue({ value }: { value: string | null }) {
    const t = useT();
    if (!value) return '—';
    return (
        <span className="-my-1 flex min-w-0 items-center gap-1">
            <span className="truncate">{value}</span>
            <CopyTextButton text={value} label={t('secret.copy_public')} />
        </span>
    );
}
