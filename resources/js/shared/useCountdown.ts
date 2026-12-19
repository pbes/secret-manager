import { useCallback, useEffect, useRef, useState } from 'react';

import { MS_PER_SECOND } from './time';

/** A seconds countdown that calls `onDone` when it reaches zero. */
export function useCountdown(onDone: () => void): { secondsLeft: number; start: (seconds: number) => void } {
    const [secondsLeft, setSecondsLeft] = useState(0);
    const timer = useRef<number | undefined>(undefined);
    const done = useRef(onDone);
    useEffect(() => {
        done.current = onDone;
    }, [onDone]);
    const start = useCallback((seconds: number) => {
        window.clearInterval(timer.current);
        setSecondsLeft(seconds);
        timer.current = window.setInterval(() => {
            setSecondsLeft((left) => (left <= 1 ? (window.clearInterval(timer.current), done.current(), 0) : left - 1));
        }, MS_PER_SECOND);
    }, []);
    useEffect(() => () => window.clearInterval(timer.current), []);
    return { secondsLeft, start };
}
