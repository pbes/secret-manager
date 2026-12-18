import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';

import { SecretValue } from './SecretValue';

type Fetch = (url: string, init?: RequestInit) => Promise<Response>;

function serve(value: string) {
    const fetch = vi.fn<Fetch>(async () => new Response(JSON.stringify({ value }), { status: 200 }));
    vi.stubGlobal('fetch', fetch);
    return fetch;
}

function stubClipboard() {
    const writeText = vi.fn<(text: string) => Promise<void>>(async () => undefined);
    vi.stubGlobal('ClipboardItem', undefined);
    Object.defineProperty(navigator, 'clipboard', {
        value: { writeText, readText: async () => 's3cret' },
        configurable: true,
    });
    return writeText;
}

beforeEach(() => vi.useFakeTimers({ shouldAdvanceTime: true }));
afterEach(() => vi.useRealTimers());

it('reveals the value through the reveal endpoint', async () => {
    const fetch = serve('  hunter2\n');
    render(<SecretValue secretId="abc" />);
    await userEvent.click(screen.getByRole('button', { name: 'Reveal' }));
    expect(await screen.findByText('hunter2', { exact: false })).toBeInTheDocument();
    expect(fetch).toHaveBeenCalledWith('/secrets/abc/reveals', expect.objectContaining({ method: 'POST' }));
});

it('hides a revealed value after 30 seconds', async () => {
    serve('hunter2');
    render(<SecretValue secretId="abc" />);
    await userEvent.click(screen.getByRole('button', { name: 'Reveal' }));
    await screen.findByText('hunter2');
    await act(() => vi.advanceTimersByTimeAsync(30_000));
    expect(screen.queryByText('hunter2')).not.toBeInTheDocument();
});

it('copies without showing the value and clears the clipboard after 30 seconds', async () => {
    serve('s3cret');
    const writeText = stubClipboard();
    render(<SecretValue secretId="abc" />);
    await userEvent.click(screen.getByRole('button', { name: 'Copy' }));
    expect(writeText).toHaveBeenCalledWith('s3cret');
    expect(screen.queryByText('s3cret')).not.toBeInTheDocument();
    await act(() => vi.advanceTimersByTimeAsync(30_000));
    expect(writeText).toHaveBeenLastCalledWith('');
});

it('shows the value in place of the mask and hides it on Escape', async () => {
    serve('hunter2');
    render(<SecretValue secretId="abc" />);
    expect(screen.getByText('Hidden value')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Reveal' }));
    await screen.findByText('hunter2');
    expect(screen.queryByText('Hidden value')).not.toBeInTheDocument();
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByText('hunter2')).not.toBeInTheDocument();
});
