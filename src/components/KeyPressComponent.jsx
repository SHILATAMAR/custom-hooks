
import { useKeyPress } from "../hooks/useKeyPress";

//ex11
export default function KeyPressComponent() {

    const isPressed = useKeyPress("Enter");

    return (
        <>
            <h2>Press the Enter key</h2>

            <h3>
                {isPressed ? "Enter is pressed!" : "Enter is not pressed"}
            </h3>
        </>
    );
}
