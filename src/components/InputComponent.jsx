import { useInput } from "../hooks/useInput";
// ex4
export default function InputComponent() {
    const { value, onChange, setValue, reset } = useInput("hello!");

    return (<>
        <h4> {value} </h4>
        <input value={value} onChange={onChange}></input>
        <button onClick={() => setValue("")}> Clear </button>
        <button onClick={reset}> Reset </button>
    </>)
}