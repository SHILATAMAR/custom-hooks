import { useCounterWithStep } from "../hooks/useCounterWithStep";
// ex3
export default function CounterWithStepComponent() {
    const { value, inc, dec, reset } = useCounterWithStep(10,2);

    return (<>
        <h4> {value} </h4>
        <button onClick={inc}> + </button>
        <button onClick={dec}> - </button>
        <button onClick={reset}> Reset </button>
    </>)
}