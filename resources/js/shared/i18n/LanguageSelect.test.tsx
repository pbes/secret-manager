import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { sharedProps } from '@/test/inertia';

import { LanguageSelect } from './LanguageSelect';

const page = vi.hoisted(() => ({ props: {} as Record<string, unknown> }));
vi.mock('@inertiajs/react', () => ({
    usePage: () => ({ props: page.props, flash: {} }),
    router: { put: vi.fn<() => void>() },
}));

describe('LanguageSelect', () => {
    it('is hidden while only one translation exists', () => {
        page.props = sharedProps({ locales: ['en'] });
        const { container } = render(<LanguageSelect />);
        expect(container).toBeEmptyDOMElement();
    });

    it('offers every available language', () => {
        page.props = sharedProps({ locales: ['de', 'en'] });
        render(<LanguageSelect />);
        expect(screen.getAllByRole('option')).toHaveLength(2);
    });
});
