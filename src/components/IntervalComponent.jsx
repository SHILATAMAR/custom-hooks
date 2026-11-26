import { useState } from "react";
import { useInterval } from "../hooks/useInterval";

//ex7
export default function IntervalComponent() {

    const [value, setValue] = useState(0)
    const { start, stop, isRunning } = useInterval(
        () => setValue(prev => prev + 1),
        1000,
        false
    );

    return (
        <>
            <h4> {value} </h4>

            <h4>{isRunning ? "Running" : "Stopped"}</h4>

            <button onClick={() => start()}> Start </button>

            <button onClick={() => stop()}> Stop </button>
        </>
    );
}