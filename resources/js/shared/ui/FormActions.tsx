import { useT } from '../i18n/useT';
import { Button } from './Button';
import { SubmitButton } from './SubmitButton';

export interface FormActionsProps {
    label: string;
    processing: boolean;
    onCancel: () => void;
}

export function FormActions({ label, processing, onCancel }: FormActionsProps) {
    const t = useT();
    return (
        <div className="flex justify-end gap-2 pt-4">
            <Button variant="ghost" onClick={onCancel}>
                {t('action.cancel')}
            </Button>
            <SubmitButton label={label} processing={processing} />
        </div>
    );
}
