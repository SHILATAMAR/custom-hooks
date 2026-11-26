import { useState } from "react";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

//ex9
export default function DocumentTitleComponent() {

    const [value, setValue] = useState("My React App")
    useDocumentTitle(value);

    return (
        <>
            <h4> {value} </h4>

            <input value={value}
                onChange={(e) => setValue(e.target.value)} />
        </>
    );
}