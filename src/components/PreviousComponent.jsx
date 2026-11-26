import { useState } from "react";
import { usePrevious } from "../hooks/usePrevious";
// ex6
export default function PreviousComponent() {
    const [value, setValue] = useState(0)
    const previous = usePrevious(value);

    return (<>
        <h4> {value} </h4>
        <h4> Previous: {previous} </h4>

        <button onClick={() => setValue(prev => prev + 1)}> +1 </button>
        <button onClick={() => setValue(0)}> Reset </button>
    </>)
}