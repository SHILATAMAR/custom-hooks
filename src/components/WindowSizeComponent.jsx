
import { useWindowSize } from "../hooks/useWindowSize";

//ex10
export default function WindowSizeComponent() {

    const { width, height } = useWindowSize();

    return (
        <>
            <h2>Window Size</h2>

            <h4>Width: {width}px</h4>
            <h4>Height: {height}px</h4>
        </>
    );
}
