import { useEffect, useRef } from 'react';

/** Focuses the element once it mounts (lint forbids the `autoFocus` attribute). */
export function useAutoFocus<T extends HTMLElement>() {
    const element = useRef<T>(null);
    useEffect(() => element.current?.focus(), []);
    return element;
}
