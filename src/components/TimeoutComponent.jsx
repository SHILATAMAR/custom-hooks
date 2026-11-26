import { useState } from "react";
import { useTimeout } from "../hooks/useTimeout";

//ex8
export default function TimeoutComponent() {

    const [value, setValue] = useState(0)
    const { start, cancel, isScheduled } = useTimeout(
        () => setValue(prev => prev + 1),
        3000,
        false
    );

    return (
        <>
            <h4> {value} </h4>

            <h4>{isScheduled ? "Scheduled" : "Stopped"}</h4>

            <button onClick={() => start()}> Start </button>

            <button onClick={() => cancel()}> Cancel </button>
        </>
    );
}