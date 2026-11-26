import { useState, useRef, useEffect } from "react";

// ex8
export function useTimeout(callback, delayMs, enabled) {

    const [isScheduled, setIsScheduled] = useState(enabled);
    const timerRef = useRef(null);

    function start() {
        if (timerRef.current !== null) return;
        setIsScheduled(true);

        timerRef.current = setTimeout(() => {
            callback()
            setIsScheduled(false);
            timerRef.current = null;
        }, delayMs);
    }

    function cancel() {
        clearTimeout(timerRef.current);
        timerRef.current = null;
        setIsScheduled(false);
    }

    useEffect(() => {
        if (enabled) {
            start();
        } else {
            cancel();
        }

        return () => {
            clearTimeout(timerRef.current);
            timerRef.current = null;
        };
    }, [enabled]);

    return { start, cancel, isScheduled }
}