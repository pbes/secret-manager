import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { ChallengeFields } from './ChallengeFields';

describe('ChallengeFields', () => {
    it('switches between an authenticator code and a recovery code', async () => {
        render(<ChallengeFields errors={{}} processing={false} />);
        expect(screen.getByLabelText('Authentication code')).toHaveAttribute('name', 'code');

        await userEvent.click(screen.getByRole('button', { name: /recovery code/ }));

        expect(screen.getByLabelText('Recovery code')).toHaveAttribute('name', 'recovery_code');
    });

    it('shows the server error under the field', () => {
        render(<ChallengeFields errors={{ code: 'The code is invalid or was already used.' }} processing={false} />);
        expect(screen.getByRole('alert')).toHaveTextContent('already used');
    });
});
