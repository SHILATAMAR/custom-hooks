import { useCounter } from "../hooks/useCounter";
// ex2
export default function CounterComponent() {
    const { value, inc, dec, reset } = useCounter(5);

    return (<>
        <h4> {value} </h4>
        <button onClick={inc}> +1 </button>
        <button onClick={dec}> -1 </button>
        <button onClick={reset}> Reset </button>
    </>)
}