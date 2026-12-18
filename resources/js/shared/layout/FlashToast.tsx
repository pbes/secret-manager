import { Toast } from './Toast';
import { useToastMessage } from './useToastMessage';

/** Bottom-centre confirmation after an action, politely announced. */
export function FlashToast() {
    const { message, dismiss } = useToastMessage();
    return (
        <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4">
            {message && <Toast message={message} onDismiss={dismiss} />}
        </div>
    );
}
