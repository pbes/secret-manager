import '../css/app.css';
import { createInertiaApp, router } from '@inertiajs/react';

/** The theme's primary colour, so the bar follows light and dark mode. */
const PROGRESS_COLOR = 'var(--primary)';
/** Quick visits finish before the bar would flash on screen. */
const PROGRESS_DELAY_MS = 150;

void createInertiaApp({
    serverHead: true,
    progress: { color: PROGRESS_COLOR, delay: PROGRESS_DELAY_MS },
});

if (import.meta.env.DEV && typeof document !== 'undefined') {
    document.addEventListener('laravel:restarted', (event) => {
        event.preventDefault();
        router.reload();
    });
}
