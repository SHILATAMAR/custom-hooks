import { useState, useRef, useEffect } from "react";

// ex7
export function useInterval(callback, intervalMs, enabled) {

    const [isRunning, setIsRunning] = useState(enabled);
    const timerRef = useRef(null);

    function start() {
        if (timerRef.current !== null) return;
        setIsRunning(true);
        timerRef.current = setInterval(callback, intervalMs);
    }
    function stop() {
        clearInterval(timerRef.current);
        timerRef.current = null;
        setIsRunning(false);
    }
    useEffect(() => {
        if (enabled) {
            start();
        } else {
            stop();
        }

        return () => {
            clearInterval(timerRef.current);
            timerRef.current = null;
        };
    }, [enabled]);

    return { start, stop, isRunning }
}