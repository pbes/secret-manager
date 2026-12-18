import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { AccessBadge } from './AccessBadge';

describe('AccessBadge', () => {
    it('names the effective role', () => {
        render(<AccessBadge access="editor" />);
        expect(screen.getByText('Editor')).toBeInTheDocument();
    });

    it('marks hidden and restricted groups', () => {
        render(<AccessBadge access="crumb" hidden />);
        expect(screen.getByText('Restricted')).toBeInTheDocument();
        expect(screen.getByText('Hidden')).toBeInTheDocument();
    });

    it('shows no role for browse-only access', () => {
        const { container } = render(<AccessBadge access="browse" />);
        expect(container.textContent).toBe('');
    });
});
