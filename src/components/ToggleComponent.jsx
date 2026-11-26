import { useToggle } from "../hooks/useToggle";
// ex1
export default function ToggleComponent() {
    const { value, toggle, setTrue, setFalse } = useToggle();

    return (<>
        <h4> {value ? "ON" : "OFF"} </h4>
        <button onClick={toggle}> Toggle </button>
        <button onClick={setTrue}> Turn ON </button>
        <button onClick={setFalse}> Turn OFF </button>

    </>)
}