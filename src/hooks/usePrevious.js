import { useRef, useEffect } from "react"

// ex6
export function usePrevious(value) {

    const previousRef = useRef()
    useEffect(() => { previousRef.current = value }, [value])
    return previousRef.current
}