import { useEffect } from "react";

//ex9
export function useDocumentTitle(title) {
    useEffect(() => { document.title = title }, [title])
}