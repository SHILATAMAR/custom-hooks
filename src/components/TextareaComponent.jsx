import { useTextarea } from "../hooks/useTextarea";
// ex5
export default function TextareaComponent() {
    const { value, onChange, setValue, reset } = useTextarea("Write your message...");

    return (<>
        <h4> {value} </h4>
        <textarea value={value} onChange={onChange}></textarea>
        <button onClick={() => setValue("")}> Clear </button>
        <button onClick={reset}> Reset </button>
    </>)
}